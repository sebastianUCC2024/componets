import StepIndicator from '../ui/StepIndicator';
import DollarIcon from '../icons/DollarIcon';

interface StepItemProps {
  stepNumber: number;
  title: string;
  subtitle?: string;
  status: 'completed' | 'current' | 'upcoming';
  isLast?: boolean;
}

export default function StepItem({ 
  stepNumber, 
  title, 
  subtitle, 
  status, 
  isLast = false 
}: StepItemProps) {
  return (
    <div className="flex items-start gap-4">
      <div className="flex flex-col items-center">
        {stepNumber === 4 ? (
          <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
            status === 'upcoming' ? 'bg-gray-200 text-gray-500' : 'bg-blue-600 text-white'
          }`}>
            <DollarIcon className="w-4 h-4" />
          </div>
        ) : (
          <StepIndicator stepNumber={stepNumber} status={status} />
        )}
        {!isLast && (
          <div className={`w-0.5 h-12 mt-2 ${
            status === 'completed' ? 'bg-green-500' : 'bg-gray-200'
          }`} />
        )}
      </div>
      <div className="flex flex-col gap-1 pt-1">
        <h3 className={`text-sm font-medium ${
          status === 'upcoming' ? 'text-gray-400' : 'text-gray-900'
        }`}>
          {title}
        </h3>
        {subtitle && (
          <p className={`text-xs ${
            status === 'upcoming' ? 'text-gray-300' : 'text-gray-500'
          }`}>
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}