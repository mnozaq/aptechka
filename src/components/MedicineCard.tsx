import type { Medicine } from '../types/medicine';
import { calculateStatus, statusLabel } from '../utils/status';

interface Props {
  medicine: Medicine;
}

export function MedicineCard({ medicine }: Props) {
  const status = calculateStatus(medicine);

  return (
    <li className="medicine-item">
      <div className="med-info">
        <span className="med-emoji">{medicine.emoji}</span>
        <div>
          <strong>{medicine.name}</strong>
          <span className="med-desc">{medicine.description}</span>
        </div>
      </div>
      <div className="med-details">
        <span>{medicine.quantity} {medicine.dosage}</span>
        <span>{medicine.storagePlace}</span>
        <span>до {medicine.expiryDate}</span>
        <span className={`status-badge status-${status}`}>
          {statusLabel(status)}
        </span>
      </div>
    </li>
  );
}