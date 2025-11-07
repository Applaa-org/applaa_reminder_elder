import { useEffect, useState } from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Pill, Clock, Volume2 } from 'lucide-react';
import { MedicineReminder } from '../../data/medicines';

interface NotificationPopupProps {
  reminder: MedicineReminder;
  onClose: () => void;
  onSnooze: () => void;
  onTaken: () => void;
}

export function NotificationPopup({ reminder, onClose, onSnooze, onTaken }: NotificationPopupProps) {
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    // Play notification sound
    const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIG2m98OScTgwOUarm7blmFgU7k9n1unEiBC13yO/eizEIHWq+8+OWT');
    
    if (isPlaying) {
      audio.play().catch(() => {});
      const interval = setInterval(() => audio.play().catch(() => {}), 3000);
      return () => clearInterval(interval);
    }
  }, [isPlaying]);

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg bg-gradient-to-br from-blue-50 to-white border-4 border-blue-400">
        <div className="text-center space-y-6 py-8">
          <div className="flex justify-center">
            <div className="bg-blue-500 p-6 rounded-full animate-pulse">
              <Pill className="w-16 h-16 text-white" />
            </div>
          </div>
          
          <div className="space-y-2">
            <h2 className="text-3xl font-bold text-blue-700">Time for your medicine!</h2>
            <p className="text-2xl font-semibold text-gray-800">{reminder.name}</p>
            <p className="text-xl text-gray-600">{reminder.dosage}</p>
          </div>
          
          <div className="flex items-center justify-center space-x-2 text-lg text-blue-600">
            <Clock className="w-6 h-6" />
            <span>It's time to take your medicine</span>
          </div>
          
          <div className="grid grid-cols-1 gap-4 pt-6">
            <Button
              size="lg"
              className="py-8 text-xl bg-green-600 hover:bg-green-700"
              onClick={onTaken}
            >
              ✓ I took it
            </Button>
            
            <div className="grid grid-cols-2 gap-4">
              <Button
                variant="outline"
                size="lg"
                className="py-6 text-lg"
                onClick={onSnooze}
              >
                ⏰ Snooze 10 min
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                className="py-6 text-lg"
                onClick={onClose}
              >
                ✕ Dismiss
              </Button>
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsPlaying(!isPlaying)}
            className="text-blue-600"
          >
            <Volume2 className="w-4 h-4 mr-2" />
            {isPlaying ? 'Mute sound' : 'Play sound'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}