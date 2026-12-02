import { mockMedicines } from '../data/mockMedicines';
import type { Medicine } from '../types/medicine';

// Имитация запроса к серверу с задержкой в 1 секунду
export function fetchMedicines(): Promise<Medicine[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockMedicines);
    }, 1000); // 1000 мс = 1 секунда
  });
}