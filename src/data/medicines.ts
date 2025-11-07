export interface MedicineReminder {
  id: string;
  name: string;
  dosage: string;
  times: string[];
  frequency: 'daily' | 'weekly' | 'custom';
  days?: string[]; // for weekly/custom frequency
  isActive: boolean;
  createdAt: Date;
  nextReminder?: Date;
}

export const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export const sampleReminders: MedicineReminder[] = [
  {
    id: '1',
    name: 'Heart Tablet',
    dosage: '1 tablet',
    times: ['07:00'],
    frequency: 'daily',
    isActive: true,
    createdAt: new Date(),
  },
  {
    id: '2',
    name: 'Calcium Supplement',
    dosage: '2 tablets',
    times: ['10:00'],
    frequency: 'weekly',
    days: ['Monday', 'Thursday'],
    isActive: true,
    createdAt: new Date(),
  },
  {
    id: '3',
    name: 'Blood Pressure Medicine',
    dosage: '1 tablet',
    times: ['08:00', '20:00'],
    frequency: 'daily',
    isActive: true,
    createdAt: new Date(),
  },
];