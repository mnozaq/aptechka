import type { Medicine, MedicineStatus } from '../types/medicine';

// Фиксированная дата "сегодня" для нашей лабораторной (31 августа 2026)
export const TODAY = new Date('2026-08-31');

export function calculateStatus(medicine: Medicine): MedicineStatus {
  // Если таблеток 0 или меньше — закончилось
  if (medicine.quantity <= 0) {
    return 'finished';
  }

  const expiry = new Date(medicine.expiryDate);
  
  // Считаем, сколько дней осталось до истечения срока
  const diffTime = expiry.getTime() - TODAY.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    return 'expired'; // Срок уже прошел
  }
  if (diffDays <= 7) {
    return 'expiring'; // Осталось 7 дней или меньше
  }
  
  return 'active'; // Всё хорошо
}

// Функция для красивого текста статуса
export function statusLabel(status: MedicineStatus): string {
  switch (status) {
    case 'finished': return 'Закончилось';
    case 'expired': return 'Просрочено';
    case 'expiring': return 'Скоро истекает';
    case 'active': return 'В наличии';
  }
}