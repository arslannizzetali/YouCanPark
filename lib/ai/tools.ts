import type Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";

import { prisma } from "@/lib/db";
import { estimateParkingFee } from "@/lib/parking";
import { getOccupancyRate, getOccupancyStatus } from "@/lib/pricing";

/**
 * The only way the assistant can read parking data. The model never touches
 * the database: it can call these three read-only tools, and every input is
 * validated before it reaches Prisma.
 */

export const assistantTools: Anthropic.Tool[] = [
  {
    name: "searchParkingLots",
    description:
      "Search ParkEt parking lots in Istanbul by district or lot name. Returns id, name, district, hourly price (TRY), capacity, free spaces and occupancy for each match. Call with no query to list every lot. Use onlyAvailable=true when the user needs a free space right now.",
    input_schema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description: 'District or lot name, e.g. "Kadıköy" or "Metro". Omit to list all lots.'
        },
        onlyAvailable: {
          type: "boolean",
          description: "If true, return only lots with at least one free space."
        }
      },
      additionalProperties: false
    }
  },
  {
    name: "estimatePrice",
    description:
      "Estimate the parking fee in TRY for one lot and a planned duration. Billing rule: every started hour is a full hour, minimum one hour. Get lotId from searchParkingLots first.",
    input_schema: {
      type: "object",
      properties: {
        lotId: { type: "string", description: "Lot id from searchParkingLots." },
        durationMinutes: {
          type: "integer",
          description: "Planned parking duration in minutes (1-10080)."
        }
      },
      required: ["lotId", "durationMinutes"],
      additionalProperties: false
    }
  },
  {
    name: "getOccupancy",
    description:
      "Get the live occupancy of one lot: capacity, occupied and free spaces, occupancy percent and status (available / busy / full). Get lotId from searchParkingLots first.",
    input_schema: {
      type: "object",
      properties: {
        lotId: { type: "string", description: "Lot id from searchParkingLots." }
      },
      required: ["lotId"],
      additionalProperties: false
    }
  }
];

const searchInput = z.object({
  query: z.string().max(100).optional(),
  onlyAvailable: z.boolean().optional()
});
const estimateInput = z.object({
  lotId: z.string().min(1).max(100),
  durationMinutes: z.number().int().min(1).max(10_080)
});
const occupancyInput = z.object({
  lotId: z.string().min(1).max(100)
});

export interface ToolOutcome {
  /** JSON-serialisable payload returned to the model. */
  result: unknown;
  isError: boolean;
  /** Lots this call returned data about (used to highlight suggestions on the map). */
  lotIds: string[];
}

/** Lowercases and strips Turkish/other diacritics so "Kadıköy" matches "Kadikoy". */
export function normalizeText(value: string): string {
  return value
    .toLocaleLowerCase("tr-TR")
    .replace(/ı/g, "i")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .trim();
}

function toSummary(lot: {
  id: string;
  name: string;
  district: string;
  capacity: number;
  occupiedSpaces: number;
  hourlyPrice: number;
}) {
  const occupancyPercent = getOccupancyRate(lot);
  return {
    id: lot.id,
    name: lot.name,
    district: lot.district,
    hourlyPriceTry: lot.hourlyPrice,
    capacity: lot.capacity,
    freeSpaces: lot.capacity - lot.occupiedSpaces,
    occupancyPercent,
    status: getOccupancyStatus(occupancyPercent)
  };
}

function fail(message: string): ToolOutcome {
  return { result: { error: message }, isError: true, lotIds: [] };
}

async function searchParkingLots(input: z.infer<typeof searchInput>): Promise<ToolOutcome> {
  const lots = await prisma.parkingLot.findMany({ orderBy: { name: "asc" } });
  const query = input.query ? normalizeText(input.query) : "";

  const matches = lots
    .filter(
      (lot) =>
        !query ||
        normalizeText(lot.district).includes(query) ||
        normalizeText(lot.name).includes(query)
    )
    .filter((lot) => !input.onlyAvailable || lot.occupiedSpaces < lot.capacity)
    .map(toSummary);

  return {
    result: { count: matches.length, lots: matches },
    isError: false,
    lotIds: matches.map((lot) => lot.id)
  };
}

async function estimatePrice(input: z.infer<typeof estimateInput>): Promise<ToolOutcome> {
  const lot = await prisma.parkingLot.findUnique({ where: { id: input.lotId } });
  if (!lot) {
    return fail(
      `No parking lot with id "${input.lotId}". Use searchParkingLots to find valid ids.`
    );
  }

  const estimate = estimateParkingFee(lot.hourlyPrice, input.durationMinutes);
  return {
    result: {
      lotId: lot.id,
      lotName: lot.name,
      durationMinutes: estimate.durationMinutes,
      billableHours: estimate.billableHours,
      hourlyPriceTry: estimate.hourlyPrice,
      estimatedFeeTry: estimate.fee,
      note: "Final fee is calculated at the exit QR scan with the price in effect then."
    },
    isError: false,
    lotIds: [lot.id]
  };
}

async function getOccupancy(input: z.infer<typeof occupancyInput>): Promise<ToolOutcome> {
  const lot = await prisma.parkingLot.findUnique({ where: { id: input.lotId } });
  if (!lot) {
    return fail(
      `No parking lot with id "${input.lotId}". Use searchParkingLots to find valid ids.`
    );
  }

  const { id, name, capacity, freeSpaces, occupancyPercent, status } = toSummary(lot);
  return {
    result: {
      lotId: id,
      lotName: name,
      capacity,
      occupiedSpaces: lot.occupiedSpaces,
      freeSpaces,
      occupancyPercent,
      status
    },
    isError: false,
    lotIds: [lot.id]
  };
}

/** Validates the model's input and runs the named tool. Never throws for bad input. */
export async function runAssistantTool(name: string, rawInput: unknown): Promise<ToolOutcome> {
  try {
    switch (name) {
      case "searchParkingLots": {
        const parsed = searchInput.safeParse(rawInput ?? {});
        return parsed.success
          ? await searchParkingLots(parsed.data)
          : fail("Invalid input for searchParkingLots.");
      }
      case "estimatePrice": {
        const parsed = estimateInput.safeParse(rawInput);
        return parsed.success
          ? await estimatePrice(parsed.data)
          : fail(
              "Invalid input: lotId (string) and durationMinutes (integer 1-10080) are required."
            );
      }
      case "getOccupancy": {
        const parsed = occupancyInput.safeParse(rawInput);
        return parsed.success
          ? await getOccupancy(parsed.data)
          : fail("Invalid input: lotId (string) is required.");
      }
      default:
        return fail(`Unknown tool "${name}".`);
    }
  } catch (error) {
    console.error(`[assistant] tool ${name} failed`, error);
    return fail("The parking data service is temporarily unavailable.");
  }
}
