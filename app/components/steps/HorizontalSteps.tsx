import StepIndicator from '../ui/StepIndicator';

interface Step {
  id: number;
  title: string;
  subtitle?: string;
  status: 'completed' | 'current' | 'upcoming';
}

interface HorizontalStepsProps {
  steps: Step[];
  className?: string;
}

export default function HorizontalSteps({ steps, className = '' }: HorizontalStepsProps) {
  return (
    <div className={`flex items-center justify-between w-full ${className}`}>
      {steps.map((step, index) => (
        <div key={step.id} className="flex items-center flex-1">
          <div className="flex flex-col items-center gap-3 flex-1">
            <StepIndicator 
              stepNumber={step.id} 
              status={step.status} 
            />
            <div className="text-center">
              <p className="text-xs font-medium text-gray-500 mb-1">
                STEP {step.id}
              </p>
              <p className={`text-sm font-medium ${
                step.status === 'upcoming' ? 'text-gray-400' : 'text-gray-900'
              }`}>
                {step.title}
              </p>
              {step.subtitle && (
                <p className={`text-xs mt-1 ${
                  step.status === 'upcoming' ? 'text-gray-300' : 'text-gray-500'
                }`}>
                  {step.subtitle}
                </p>
              )}
            </div>
          </div>
          {index < steps.length - 1 && (
            <div className={`h-0.5 flex-1 mx-4 ${
              step.status === 'completed' ? 'bg-green-500' : 'bg-gray-200'
            }`} />
          )}
        </div>
      ))}
    </div>
  );
}