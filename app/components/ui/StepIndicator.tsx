import CheckIcon from '../icons/CheckIcon';

interface StepIndicatorProps {
  stepNumber: number;
  status: 'completed' | 'current' | 'upcoming';
  className?: string;
}

export default function StepIndicator({ 
  stepNumber, 
  status, 
  className = '' 
}: StepIndicatorProps) {
  const baseClasses = 'flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium';
  
  const statusClasses = {
    completed: 'bg-green-500 text-white',
    current: 'bg-blue-600 text-white',
    upcoming: 'bg-gray-200 text-gray-500'
  };
  
  return (
    <div className={`${baseClasses} ${statusClasses[status]} ${className}`}>
      {status === 'completed' ? (
        <CheckIcon className="w-4 h-4" />
      ) : (
        stepNumber
      )}
    </div>
  );
}