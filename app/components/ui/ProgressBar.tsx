interface ProgressBarProps {
  progress: number;
  className?: string;
  showPercentage?: boolean;
  color?: 'blue' | 'green' | 'yellow';
}

export default function ProgressBar({ 
  progress, 
  className = '',
  showPercentage = false,
  color = 'blue'
}: ProgressBarProps) {
  const colorClasses = {
    blue: 'bg-blue-600',
    green: 'bg-green-500',
    yellow: 'bg-yellow-500'
  };

  return (
    <div className={`w-full ${className}`}>
      <div className="flex items-center justify-between mb-1">
        {showPercentage && (
          <span className={`text-sm font-medium ${
            color === 'blue' ? 'text-blue-700' : 
            color === 'green' ? 'text-green-700' : 
            'text-yellow-700'
          }`}>
            {progress}%
          </span>
        )}
      </div>
      <div className="w-full bg-white/20 rounded-full h-1.5">
        <div 
          className={`${colorClasses[color]} h-1.5 rounded-full transition-all duration-300 ease-out`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}