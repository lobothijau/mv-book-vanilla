import { format, addDays } from 'date-fns';
import type { TimeSlot } from '@/types/booking';

const times = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '13:00', '13:30', '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30',
];

// Seeded PRNG (ported from Flutter approach) for deterministic slots
function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
}

function hashCode(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash + char) | 0;
  }
  return hash;
}

export function getTimeSlotsForVet(vetId: string, date: Date): TimeSlot[] {
  const dateStr = format(date, 'yyyy-MM-dd');
  const seed = hashCode(vetId) ^ hashCode(dateStr);
  const rng = seededRandom(seed);

  return times.map((time, index) => {
    const [hours, minutes] = time.split(':').map(Number);
    const endMinutes = minutes + 30;
    const endTime =
      endMinutes >= 60
        ? `${String(hours + 1).padStart(2, '0')}:${String(endMinutes - 60).padStart(2, '0')}`
        : `${String(hours).padStart(2, '0')}:${String(endMinutes).padStart(2, '0')}`;

    return {
      id: `${vetId}-${dateStr}-${index}`,
      vetId,
      date: dateStr,
      startTime: time,
      endTime,
      isAvailable: rng() > 0.3,
    };
  });
}

export function getAvailableDates(): Date[] {
  const today = new Date();
  return Array.from({ length: 14 }, (_, i) => addDays(today, i));
}
