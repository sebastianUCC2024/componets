import Card from '../ui/Card';
import Badge from '../ui/Badge';
import CheckIcon from '../icons/CheckIcon';
import PlayIcon from '../icons/PlayIcon';

interface CombinedProcessCardProps {
  className?: string;
}

export default function CombinedProcessCard({ className = '' }: CombinedProcessCardProps) {
  return (
    <div className={`bg-blue-600 rounded-lg p-6 text-white ${className}`}>
      {/* Card Details Row */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
            <CheckIcon className="w-4 h-4 text-white" />
          </div>
          <span className="text-white font-medium">Card Details</span>
        </div>
        <div className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-medium">
          Completed
        </div>
      </div>

      {/* Vertical line */}
      <div className="ml-4 mb-4">
        <div className="w-0.5 h-6 bg-white opacity-50"></div>
      </div>

      {/* Form Review Row */}
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3 flex-1">
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
            <PlayIcon className="w-4 h-4 text-blue-600" />
          </div>
          <div className="flex-1">
            <div className="text-white font-medium mb-2">Form Review</div>
            <div className="text-white text-sm opacity-90">
              Application and forms will go through<br />a step by step review process
            </div>
          </div>
        </div>
        <div className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-medium ml-3">
          In Progress
        </div>
      </div>
    </div>
  );
}