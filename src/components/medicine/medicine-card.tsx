import { Button } from '@/components/ui/button';
import { Clock, Pill, Trash2, Edit } from 'lucide-react';
import { MedicineReminder } from '../../data/medicines';
import { cn } from '@/lib/utils';

interface MedicineCardProps {
  reminder: MedicineReminder;
  onEdit: (reminder: MedicineReminder) => void;
  onDelete: (id: string) => void;
  onMarkTaken: (id: string) => void;
  isNext?: boolean;
}

export function MedicineCard({ reminder, onEdit, onDelete, onMarkTaken, isNext }: MedicineCardProps) {
  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const period = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
    return `${displayHour}:${minutes} ${period}`;
  };

  const getNextReminderTime = () => {
    const now = new Date();
    const today = now.getDay();
    
    if (reminder.frequency === 'weekly' && reminder.days) {
      const nextDay = reminder.days.find(day => {
        const dayIndex = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].indexOf(day);
        return dayIndex >= today;
      }) || reminder.days[0];
      
      return `${nextDay} at ${formatTime(reminder.times[0])}`;
    }
    
    return reminder.times.map(formatTime).join(' & ');
  };

  return (
    <div className={cn(
      "bg-white rounded-2xl p-6 shadow-lg border-2 transition-all duration-300",
      isNext ? "border-blue-400 bg-blue-50 shadow-blue-100" : "border-gray-200 hover:border-blue-300",
      "hover:shadow-xl"
    )}>
      {isNext && (
        <div className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-bold mb-4 inline-block">
          Next Reminder
        </div>
      )}
      
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-4">
          <div className="bg-blue-100 p-3 rounded-full">
            <Pill className="w-8 h-8 text-blue-600" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-800">{reminder.name}</h3>
            <p className="text-lg text-gray-600">{reminder.dosage}</p>
          </div>
        </div>
        
        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="lg"
            onClick={() => onEdit(reminder)}
            className="p-3"
          >
            <Edit className="w-5 h-5" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => onDelete(reminder.id)}
            className="p-3 text-red-600 hover:text-red-700"
          >
            <Trash2 className="w-5 h-5" />
          </Button>
        </div>
      </div>
      
      <div className="flex items-center space-x-2 mb-4">
        <Clock className="w-6 h-6 text-blue-600" />
        <span className="text-xl font-semibold text-blue-700">
          {getNextReminderTime()}
        </span>
      </div>
      
      <div className="flex space-x-3">
        <Button
          size="lg"
          className="flex-1 text-lg py-6 bg-green-600 hover:bg-green-700"
          onClick={() => onMarkTaken(reminder.id)}
        >
          ✓ Mark as Taken
        </Button>
      </div>
      
      {reminder.frequency === 'weekly' && reminder.days && (
        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
          <p className="text-sm font-medium text-gray-700">
            Days: {reminder.days.join(', ')}
          </p>
        </div>
      )}
    </div>
  );
}