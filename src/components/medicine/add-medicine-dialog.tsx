import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Mic, MicOff } from 'lucide-react';
import { MedicineReminder, daysOfWeek } from '../../data/medicines';

interface AddMedicineDialogProps {
  open: boolean;
  onClose: () => void;
  onSave: (reminder: Omit<MedicineReminder, 'id' | 'createdAt'>) => void;
}

export function AddMedicineDialog({ open, onClose, onSave }: AddMedicineDialogProps) {
  const [name, setName] = useState('');
  const [dosage, setDosage] = useState('1 tablet');
  const [time, setTime] = useState('08:00');
  const [frequency, setFrequency] = useState<'daily' | 'weekly' | 'custom'>('daily');
  const [selectedDays, setSelectedDays] = useState<string[]>([]);
  const [isListening, setIsListening] = useState(false);

  const handleSave = () => {
    if (!name.trim()) return;
    
    onSave({
      name: name.trim(),
      dosage: dosage.trim(),
      times: [time],
      frequency,
      days: frequency === 'weekly' ? selectedDays : undefined,
      isActive: true,
    });
    
    // Reset form
    setName('');
    setDosage('1 tablet');
    setTime('08:00');
    setFrequency('daily');
    setSelectedDays([]);
  };

  const toggleDay = (day: string) => {
    setSelectedDays(prev => 
      prev.includes(day) 
        ? prev.filter(d => d !== day)
        : [...prev, day]
    );
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Add Medicine Reminder</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          <div className="space-y-2">
            <Label className="text-lg font-semibold">Medicine Name</Label>
            <div className="flex space-x-2">
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Heart Tablet"
                className="text-lg py-6"
              />
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={() => setIsListening(!isListening)}
                className="px-4"
              >
                {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
              </Button>
            </div>
          </div>
          
          <div className="space-y-2">
            <Label className="text-lg font-semibold">Dosage</Label>
            <Input
              value={dosage}
              onChange={(e) => setDosage(e.target.value)}
              placeholder="e.g., 1 tablet"
              className="text-lg py-6"
            />
          </div>
          
          <div className="space-y-2">
            <Label className="text-lg font-semibold">Time</Label>
            <Input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="text-lg py-6"
            />
          </div>
          
          <div className="space-y-2">
            <Label className="text-lg font-semibold">Frequency</Label>
            <Select value={frequency} onValueChange={(value: any) => setFrequency(value)}>
              <SelectTrigger className="text-lg py-6">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="daily">Daily</SelectItem>
                <SelectItem value="weekly">Weekly (specific days)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          {frequency === 'weekly' && (
            <div className="space-y-2">
              <Label className="text-lg font-semibold">Select Days</Label>
              <div className="grid grid-cols-2 gap-2">
                {daysOfWeek.map(day => (
                  <Button
                    key={day}
                    type="button"
                    variant={selectedDays.includes(day) ? "default" : "outline"}
                    size="lg"
                    onClick={() => toggleDay(day)}
                    className="py-3"
                  >
                    {day}
                  </Button>
                ))}
              </div>
            </div>
          )}
          
          <div className="flex space-x-3 pt-4">
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={onClose}
              className="flex-1 py-6 text-lg"
            >
              Cancel
            </Button>
            <Button
              type="button"
              size="lg"
              onClick={handleSave}
              className="flex-1 py-6 text-lg"
              disabled={!name.trim() || (frequency === 'weekly' && selectedDays.length === 0)}
            >
              Add Reminder
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}