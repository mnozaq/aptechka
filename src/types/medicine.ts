export type MedicineCategory =
  | 'Обезболивающее'
  | 'Витамины'
  | 'Антибиотики'
  | 'Противовирусное'
  | 'Желудочно-кишечное'
  | 'Аллергия'
  | 'Первая помощь';

export type MedicineStatus = 'active' | 'expiring' | 'expired' | 'finished';

export type StoragePlace = 'Аптечка' | 'Холодильник' | 'Сумка' | 'Дача';

export interface Medicine {
  id: string;
  name: string;
  description: string;
  category: MedicineCategory;
  quantity: number;
  expiryDate: string;
  isOpened: boolean;
  dosage: string;
  storagePlace: StoragePlace;
  emoji: string;
}