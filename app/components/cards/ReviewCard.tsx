import Card from '../ui/Card';
import ProgressBar from '../ui/ProgressBar';

interface ReviewCardProps {
  title: string;
  description: string;
  timeRemaining: string;
  progress: number;
  className?: string;
}

export default function ReviewCard({ 
  title, 
  description, 
  timeRemaining, 
  progress,
  className = '' 
}: ReviewCardProps) {
  return (
    <Card className={className}>
      <div className="flex flex-col gap-4">
        {/* Icon */}
        <div className="flex items-center justify-center w-8 h-8 bg-blue-600 rounded-full text-white">
          <div className="w-2 h-2 bg-white rounded-full" />
        </div>
        
        {/* Step and Title */}
        <div>
          <p className="text-xs font-medium text-gray-500 mb-1">STEP 3</p>
          <h3 className="font-medium text-base text-gray-900">{title}</h3>
        </div>
        
        {/* Description */}
        <p className="text-sm text-gray-500">{description}</p>
        
        {/* Time Remaining Box */}
        <div className="bg-blue-600 rounded-lg p-4 text-white">
          <div className="mb-2">
            <span className="text-xs font-medium opacity-80">TIME REMAINING</span>
          </div>
          <div className="text-xl font-semibold mb-3">{timeRemaining}</div>
          <ProgressBar 
            progress={progress} 
            color="blue"
            className="mt-2"
          />
        </div>
      </div>
    </Card>
  );
}