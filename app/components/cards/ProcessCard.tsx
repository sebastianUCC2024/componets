import Card from '../ui/Card';
import Badge from '../ui/Badge';
import CheckIcon from '../icons/CheckIcon';
import PlayIcon from '../icons/PlayIcon';

interface ProcessCardProps {
  title: string;
  description?: string;
  status: 'completed' | 'in-progress' | 'pending';
  badgeText?: string;
  icon?: 'check' | 'play';
  className?: string;
  isBlue?: boolean;
}

export default function ProcessCard({ 
  title, 
  description, 
  status, 
  badgeText,
  icon,
  className = '',
  isBlue = false
}: ProcessCardProps) {
  const getStatusColor = () => {
    switch (status) {
      case 'completed': return 'bg-green-500';
      case 'in-progress': return 'bg-blue-600';
      case 'pending': return 'bg-gray-400';
      default: return 'bg-gray-400';
    }
  };

  const getBadgeVariant = () => {
    switch (status) {
      case 'completed': return 'success';
      case 'in-progress': return 'info';
      case 'pending': return 'default';
      default: return 'default';
    }
  };

  const cardBg = isBlue ? 'bg-blue-600 text-white' : 'bg-white';

  return (
    <Card className={`${className} ${cardBg} border-0`} padding="md">
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`flex items-center justify-center w-8 h-8 rounded-full ${getStatusColor()} text-white`}>
              {icon === 'check' && <CheckIcon className="w-4 h-4" />}
              {icon === 'play' && <PlayIcon className="w-4 h-4" />}
              {!icon && (
                <div className="w-2 h-2 bg-white rounded-full" />
              )}
            </div>
            <h3 className={`font-medium text-base ${
              isBlue ? 'text-white' : 'text-gray-900'
            }`}>
              {title}
            </h3>
          </div>
          {badgeText && (
            <Badge 
              variant={getBadgeVariant()} 
              className={isBlue ? 'bg-green-500 text-white border-0' : ''}
            >
              {badgeText}
            </Badge>
          )}
        </div>
        
        {description && (
          <p className={`text-sm ${
            isBlue ? 'text-white/90' : 'text-gray-500'
          } ml-11`}>
            {description}
          </p>
        )}
      </div>
    </Card>
  );
}