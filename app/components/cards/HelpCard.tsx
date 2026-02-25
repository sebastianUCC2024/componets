import Card from '../ui/Card';
import QuestionIcon from '../icons/QuestionIcon';

interface HelpCardProps {
  className?: string;
}

export default function HelpCard({ className = '' }: HelpCardProps) {
  return (
    <Card className={`${className} relative overflow-hidden`}>
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <QuestionIcon className="w-5 h-5 text-blue-600" />
          <span className="text-sm text-gray-500">Having troubles?</span>
        </div>
        <h3 className="font-medium text-gray-900">Contact us</h3>
        
        {/* Decorative geometric shapes - positioned in bottom right */}
        <div className="absolute bottom-0 right-0 w-20 h-20">
          <div className="absolute bottom-2 right-2 w-12 h-12 bg-blue-100 transform rotate-45 opacity-60" />
          <div className="absolute bottom-4 right-4 w-8 h-8 bg-blue-200 transform rotate-45 opacity-80" />
          <div className="absolute bottom-6 right-6 w-4 h-4 bg-blue-300 transform rotate-45" />
        </div>
      </div>
    </Card>
  );
}