import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Parse CrimeNo: 1 digit category + 4 digit district + 4 digit station + 4 digit year + 5 digit serial
export function parseCrimeNo(crimeNo: string | number) {
  const crimeNoStr = String(crimeNo).padStart(18, '0');
  
  return {
    category: crimeNoStr.substring(0, 1),
    district: crimeNoStr.substring(1, 5),
    station: crimeNoStr.substring(5, 9),
    year: crimeNoStr.substring(9, 13),
    serial: crimeNoStr.substring(13, 18),
  };
}

// Format date to readable string
export function formatDate(date: Date | string) {
  if (typeof date === 'string') {
    date = new Date(date);
  }
  return date.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

// Format datetime
export function formatDateTime(date: Date | string) {
  if (typeof date === 'string') {
    date = new Date(date);
  }
  return date.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

// Get status badge color
export function getStatusColor(status: string) {
  const colors: Record<string, string> = {
    'Under Investigation': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100',
    'Charge Sheeted': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100',
    'Closed': 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-100',
    'False Case': 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-100',
    'Undetected': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100',
  };
  return colors[status] || 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-100';
}

// Get gravity color
export function getGravityColor(gravity: string) {
  const colors: Record<string, string> = {
    'Heinous': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100',
    'Non-Heinous': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100',
  };
  return colors[gravity] || 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-100';
}
