import Card from '../ui/Card';
import StepItem from '../steps/StepItem';
import QuestionIcon from '../icons/QuestionIcon';

interface Step {
  id: number;
  title: string;
  subtitle?: string;
  status: 'completed' | 'current' | 'upcoming';
}

interface StepsSidebarProps {
  steps: Step[];
  className?: string;
}

export default function StepsSidebar({ steps, className = '' }: StepsSidebarProps) {
  return (
    <div className={`${className}`}>
      <Card className="h-full relative overflow-hidden" padding="lg">
        {/* Blue icon at top */}
        <div className="flex items-center justify-center w-8 h-8 bg-blue-600 rounded mb-8">
          <div className="w-2 h-2 bg-white rounded-full" />
        </div>
        
        {/* Steps list */}
        <div className="flex flex-col gap-6 mb-16">
          {steps.map((step, index) => (
            <StepItem
              key={step.id}
              stepNumber={step.id}
              title={step.title}
              subtitle={step.subtitle}
              status={step.status}
              isLast={index === steps.length - 1}
            />
          ))}
        </div>
        
        {/* Help section at bottom */}
        <div className="absolute bottom-6 left-6 right-6">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <QuestionIcon className="w-5 h-5 text-blue-600" />
              <span className="text-sm text-gray-500">Having troubles?</span>
            </div>
            <h3 className="font-medium text-gray-900">Contact us</h3>
          </div>
          
          {/* Decorative geometric shapes - positioned in bottom right */}
          <div className="absolute bottom-0 right-0 w-20 h-20">
            <div className="absolute bottom-2 right-2 w-12 h-12 bg-blue-100 transform rotate-45 opacity-60" />
            <div className="absolute bottom-4 right-4 w-8 h-8 bg-blue-200 transform rotate-45 opacity-80" />
            <div className="absolute bottom-6 right-6 w-4 h-4 bg-blue-300 transform rotate-45" />
          </div>
        </div>
      </Card>
    </div>
  );
}