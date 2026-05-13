import React from 'react';
import { Check } from 'lucide-react';

interface Step {
  id: string;
  label: string;
  step: number;
}

interface StepIndicatorProps {
  steps: Step[];
  currentStep: number;
}

export default function StepIndicator({ steps, currentStep }: StepIndicatorProps) {
  return (
    <div className="flex items-center justify-center gap-0 max-w-sm mx-auto">
      {steps.map((step, index) => {
        const isCompleted = currentStep > step.step;
        const isActive = currentStep === step.step;

        return (
          <React.Fragment key={step.id}>
            <div className="flex flex-col items-center gap-1.5">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-700 transition-all duration-300 ${
                  isCompleted
                    ? 'bg-primary text-white shadow-lg shadow-primary/30'
                    : isActive
                    ? 'bg-primary/20 border-2 border-primary text-primary pulse-glow' :'bg-muted border border-border text-muted-foreground'
                }`}
              >
                {isCompleted ? <Check className="w-4 h-4" /> : step.step}
              </div>
              <span
                className={`text-xs font-500 transition-colors ${
                  isActive ? 'text-primary' : isCompleted ? 'text-foreground' : 'text-muted-foreground'
                }`}
              >
                {step.label}
              </span>
            </div>

            {index < steps.length - 1 && (
              <div
                className={`h-0.5 w-16 sm:w-24 mb-4 mx-2 transition-all duration-500 ${
                  currentStep > step.step
                    ? 'step-connector' :'bg-border'
                }`}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}