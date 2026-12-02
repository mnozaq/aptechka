import type { Medicine } from '../types/medicine';
import { MedicineCard } from './MedicineCard';

interface Props {
  medicines: Medicine[];
}

export function MedicineList({ medicines }: Props) {
  if (medicines.length === 0) {
    return <p>Список лекарств пуст</p>;
  }

  return (
    <ul className="medicine-list">
      {medicines.map((m) => (
        <MedicineCard key={m.id} medicine={m} />
      ))}
    </ul>
  );
}