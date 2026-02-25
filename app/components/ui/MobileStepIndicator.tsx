interface MobileStepIndicatorProps {
  currentStep: number;
  totalSteps: number;
  className?: string;
}

export default function MobileStepIndicator({ 
  currentStep, 
  totalSteps, 
  className = '' 
}: MobileStepIndicatorProps) {
  return (
    <div className={`flex items-center justify-center gap-2 ${className}`}>
      <span className="text-sm font-medium text-gray-600">
        Step {currentStep} of {totalSteps}
      </span>
      <div className="flex gap-1">
        {Array.from({ length: totalSteps }, (_, index) => (
          <div
            key={index}
            className={`w-2 h-2 rounded-full ${
              index < currentStep ? 'bg-blue-600' : 'bg-gray-200'
            }`}
          />
        ))}
      </div>
    </div>
  );
}