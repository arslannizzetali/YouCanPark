import type { FlowStep } from "@/lib/types";

interface StepperProps {
  currentStep: FlowStep;
}

const steps: Array<{ id: FlowStep; label: string }> = [
  { id: "map", label: "Map" },
  { id: "entry", label: "Entry QR" },
  { id: "parked", label: "Parked" },
  { id: "exit", label: "Exit QR" },
  { id: "payment", label: "Payment" },
  { id: "done", label: "Done" }
];

export default function Stepper({ currentStep }: StepperProps) {
  const currentIndex = steps.findIndex((step) => step.id === currentStep);

  return (
    <nav aria-label="Parking session progress" className="stepper">
      {steps.map((step, index) => {
        const isComplete = index < currentIndex;
        const isCurrent = index === currentIndex;

        return (
          <div className="stepper-item" key={step.id}>
            <div
              className={`stepper-dot ${
                isComplete ? "stepper-dot-complete" : ""
              } ${isCurrent ? "stepper-dot-current" : ""}`}
            >
              {isComplete ? (
                <svg
                  aria-hidden="true"
                  fill="none"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="m6 12 4 4 8-9"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                  />
                </svg>
              ) : (
                index + 1
              )}
            </div>
            <span className={isCurrent ? "text-white" : ""}>{step.label}</span>
          </div>
        );
      })}
    </nav>
  );
}
