import Card from '../ui/Card';
import Badge from '../ui/Badge';
import CheckIcon from '../icons/CheckIcon';
import PlayIcon from '../icons/PlayIcon';

interface SimpleProcessCardProps {
  title: string;
  status: 'completed' | 'in-progress' | 'pending';
  badgeText?: string;
  icon?: 'check' | 'play';
  className?: string;
}

export default function SimpleProcessCard({ 
  title, 
  status, 
  badgeText,
  icon,
  className = ''
}: SimpleProcessCardProps) {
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
      case 'in-progress': return 'success';
      case 'pending': return 'default';
      default: return 'default';
    }
  };

  return (
    <Card className={`${className} bg-white border border-gray-100`} padding="md">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`flex items-center justify-center w-10 h-10 rounded-full ${getStatusColor()} text-white`}>
            {icon === 'check' && <CheckIcon className="w-5 h-5" />}
            {icon === 'play' && <PlayIcon className="w-5 h-5" />}
            {!icon && (
              <div className="w-2 h-2 bg-white rounded-full" />
            )}
          </div>
          <h3 className="font-medium text-base text-gray-900">
            {title}
          </h3>
        </div>
        {badgeText && (
          <Badge 
            variant={getBadgeVariant()} 
            className={status === 'in-progress' ? 'bg-green-500 text-white border-0' : ''}
          >
            {badgeText}
          </Badge>
        )}
      </div>
    </Card>
  );
}