import { useState, useEffect } from 'react';
import { MadeWithApplaa } from '@/components/made-with-applaa';
import { MedicineCard } from '@/components/medicine/medicine-card';
import { AddMedicineDialog } from '@/components/medicine/add-medicine-dialog';
import { NotificationPopup } from '@/components/medicine/notification-popup';
import { AIChatHelper } from '@/components/medicine/ai-chat-helper';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Plus, Pill, Clock, Calendar } from 'lucide-react';
import { MedicineReminder, sampleReminders } from '@/data/medicines';
import { showSuccess, showError } from '@/utils/toast';

const Index = () => {
  const [reminders, setReminders] = useState<MedicineReminder[]>(sampleReminders);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [activeNotification, setActiveNotification] = useState<MedicineReminder | null>(null);
  const [nextReminder, setNextReminder] = useState<MedicineReminder | null>(null);

  // Check for upcoming reminders every minute
  useEffect(() => {
    const checkReminders = () => {
      const now = new Date();
      const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
      
      // Find reminders that match current time
      const dueReminders = reminders.filter(reminder => {
        if (!reminder.isActive) return false;
        
        const today = now.getDay();
        const todayName = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][today];
        
        if (reminder.frequency === 'weekly' && reminder.days) {
          return reminder.days.includes(todayName) && reminder.times.includes(currentTime);
        }
        
        return reminder.times.includes(currentTime);
      });
      
      if (dueReminders.length > 0 && !activeNotification) {
        setActiveNotification(dueReminders[0]);
      }
      
      // Find next upcoming reminder
      const upcoming = reminders.find(reminder => {
        if (!reminder.isActive) return false;
        
        const today = now.getDay();
        const todayName = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][today];
        
        if (reminder.frequency === 'weekly' && reminder.days) {
          return reminder.days.includes(todayName);
        }
        
        return true; // Daily reminders are always considered upcoming
      });
      
      setNextReminder(upcoming || null);
    };
    
    checkReminders();
    const interval = setInterval(checkReminders, 60000); // Check every minute
    
    return () => clearInterval(interval);
  }, [reminders, activeNotification]);

  const handleAddReminder = (reminderData: Omit<MedicineReminder, 'id' | 'createdAt'>) => {
    const newReminder: MedicineReminder = {
      ...reminderData,
      id: Date.now().toString(),
      createdAt: new Date(),
    };
    
    setReminders(prev => [...prev, newReminder]);
    setIsAddDialogOpen(false);
    showSuccess(`Added reminder for ${reminderData.name}`);
  };

  const handleDeleteReminder = (id: string) => {
    setReminders(prev => prev.filter(r => r.id !== id));
    showSuccess('Reminder deleted');
  };

  const handleEditReminder = (updatedReminder: MedicineReminder) => {
    setReminders(prev => prev.map(r => r.id === updatedReminder.id ? updatedReminder : r));
    showSuccess('Reminder updated');
  };

  const handleMarkAsTaken = (id: string) => {
    showSuccess('Great! Medicine marked as taken. Keep up the good work! 🎉');
  };

  const handleNotificationTaken = () => {
    if (activeNotification) {
      handleMarkAsTaken(activeNotification.id);
      setActiveNotification(null);
    }
  };

  const handleNotificationSnooze = () => {
    setTimeout(() => {
      if (activeNotification) {
        setActiveNotification(activeNotification);
      }
    }, 10 * 60 * 1000); // 10 minutes
    setActiveNotification(null);
  };

  const handleAIHelperParsed = (data: any) => {
    handleAddReminder({
      name: data.name,
      dosage: data.dosage,
      times: [data.time],
      frequency: data.frequency,
      days: data.days,
      isActive: true,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl shadow-lg border-b border-blue-200/50">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-3 rounded-full">
                <Pill className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  AI Medicine Reminder
                </h1>
                <p className="text-gray-600">Your friendly health companion</p>
              </div>
            </div>
            <Button
              size="lg"
              onClick={() => setIsAddDialogOpen(true)}
              className="bg-blue-600 hover:bg-blue-700 text-lg py-6 px-6"
            >
              <Plus className="w-6 h-6 mr-2" />
              Add Reminder
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8 space-y-8">
        {/* AI Helper Section */}
        <AIChatHelper onParsed={handleAIHelperParsed} />

        {/* Today's Schedule */}
        <Card className="p-8 bg-white/80 backdrop-blur-sm">
          <div className="flex items-center space-x-3 mb-6">
            <Calendar className="w-8 h-8 text-blue-600" />
            <h2 className="text-3xl font-bold text-gray-800">Today's Schedule</h2>
          </div>
          
          {reminders.length === 0 ? (
            <div className="text-center py-12">
              <Pill className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-xl text-gray-500">No medicine reminders yet</p>
              <p className="text-gray-400 mt-2">Add your first reminder to get started!</p>
            </div>
          ) : (
            <div className="space-y-6">
              {reminders.map(reminder => (
                <MedicineCard
                  key={reminder.id}
                  reminder={reminder}
                  onEdit={handleEditReminder}
                  onDelete={handleDeleteReminder}
                  onMarkTaken={handleMarkAsTaken}
                  isNext={nextReminder?.id === reminder.id}
                />
              ))}
            </div>
          )}
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 text-center bg-gradient-to-r from-green-50 to-emerald-50">
            <Clock className="w-12 h-12 text-green-600 mx-auto mb-3" />
            <h3 className="text-2xl font-bold text-gray-800">{reminders.length}</h3>
            <p className="text-gray-600">Active Reminders</p>
          </Card>
          
          <Card className="p-6 text-center bg-gradient-to-r from-blue-50 to-cyan-50">
            <Pill className="w-12 h-12 text-blue-600 mx-auto mb-3" />
            <h3 className="text-2xl font-bold text-gray-800">
              {reminders.reduce((acc, r) => acc + r.times.length, 0)}
            </h3>
            <p className="text-gray-600">Daily Doses</p>
          </Card>
          
          <Card className="p-6 text-center bg-gradient-to-r from-purple-50 to-pink-50">
            <Calendar className="w-12 h-12 text-purple-600 mx-auto mb-3" />
            <h3 className="text-2xl font-bold text-gray-800">
              {reminders.filter(r => r.frequency === 'weekly').length}
            </h3>
            <p className="text-gray-600">Weekly Reminders</p>
          </Card>
        </div>
      </div>

      {/* Notification Popup */}
      {activeNotification && (
        <NotificationPopup
          reminder={activeNotification}
          onClose={() => setActiveNotification(null)}
          onSnooze={handleNotificationSnooze}
          onTaken={handleNotificationTaken}
        />
      )}

      {/* Add Medicine Dialog */}
      <AddMedicineDialog
        open={isAddDialogOpen}
        onClose={() => setIsAddDialogOpen(false)}
        onSave={handleAddReminder}
      />

      <MadeWithApplaa />
    </div>
  );
};

export default Index;