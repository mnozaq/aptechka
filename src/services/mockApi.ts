import { mockMedicines } from '../data/mockMedicines';
import type { Medicine } from '../types/medicine';

export function fetchMedicines(): Promise<Medicine[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockMedicines);
    }, 1000); // Задержка 1 секунда
  });
}