import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Mic, MicOff, Send } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';

interface AIChatHelperProps {
  onParsed: (data: {
    name: string;
    dosage: string;
    time: string;
    frequency: 'daily' | 'weekly';
    days?: string[];
  }) => void;
}

export function AIChatHelper({ onParsed }: AIChatHelperProps) {
  const [message, setMessage] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [aiResponse, setAiResponse] = useState('');

  const parseNaturalLanguage = (text: string) => {
    // Simple NLP parsing for medicine reminders
    const lowerText = text.toLowerCase();
    
    // Extract medicine name
    const medicineMatch = text.match(/(?:take|remind me to take|add|remember)\s+(.+?)\s+(?:tablet|pill|medicine|medication|capsule)/i);
    const name = medicineMatch ? medicineMatch[1].trim() : text.split(' ')[0];
    
    // Extract dosage
    const dosageMatch = text.match(/(\d+\s*(?:tablet|pill|medicine|medication|capsule))/i);
    const dosage = dosageMatch ? dosageMatch[1] : '1 tablet';
    
    // Extract time
    const timeMatch = text.match(/(?:at|@)\s*(\d{1,2}):?(\d{0,2})\s*(am|pm)?/i);
    let time = '08:00';
    if (timeMatch) {
      let hours = parseInt(timeMatch[1]);
      const minutes = timeMatch[2] || '00';
      const period = timeMatch[3];
      
      if (period && period.toLowerCase() === 'pm' && hours !== 12) {
        hours += 12;
      } else if (period && period.toLowerCase() === 'am' && hours === 12) {
        hours = 0;
      }
      
      time = `${hours.toString().padStart(2, '0')}:${minutes}`;
    }
    
    // Extract frequency
    let frequency: 'daily' | 'weekly' = 'daily';
    let days: string[] = [];
    
    if (lowerText.includes('every day') || lowerText.includes('daily')) {
      frequency = 'daily';
    } else if (lowerText.includes('monday')) {
      frequency = 'weekly';
      days = ['Monday'];
    } else if (lowerText.includes('tuesday')) {
      frequency = 'weekly';
      days = ['Tuesday'];
    } else if (lowerText.includes('monday and thursday') || lowerText.includes('thursday and monday')) {
      frequency = 'weekly';
      days = ['Monday', 'Thursday'];
    }
    
    return { name, dosage, time, frequency, days };
  };

  const handleSubmit = () => {
    if (!message.trim()) return;
    
    const parsed = parseNaturalLanguage(message);
    
    // Generate AI response
    let response = `Got it! I'll remind you to take ${parsed.name} (${parsed.dosage}) `;
    if (parsed.frequency === 'daily') {
      response += `every day at ${parsed.time}.`;
    } else if (parsed.frequency === 'weekly' && parsed.days?.length) {
      response += `on ${parsed.days.join(' and ')} at ${parsed.time}.`;
    }
    
    setAiResponse(response);
    onParsed(parsed);
    setMessage('');
  };

  return (
    <Card className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50">
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-gray-800">💬 AI Helper</h3>
        <p className="text-gray-600">Type or speak naturally: "Remind me to take my heart tablet at 7 AM every day"</p>
        
        <div className="space-y-3">
          <div className="flex space-x-2">
            <Textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your reminder here..."
              className="min-h-[80px] text-lg"
              onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && handleSubmit()}
            />
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => setIsListening(!isListening)}
              className={cn(
                "h-full px-3",
                isListening && "bg-red-100 border-red-300"
              )}
            >
              {isListening ? (
                <MicOff className="w-5 h-5 text-red-600" />
              ) : (
                <Mic className="w-5 h-5" />
              )}
            </Button>
          </div>
          
          <Button
            onClick={handleSubmit}
            disabled={!message.trim()}
            className="w-full py-6 text-lg"
          >
            <Send className="w-5 h-5 mr-2" />
            Add Reminder
          </Button>
        </div>
        
        {aiResponse && (
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-green-800 font-medium">{aiResponse}</p>
          </div>
        )}
      </div>
    </Card>
  );
}