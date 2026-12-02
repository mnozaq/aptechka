import { mockMedicines } from './data/mockMedicines';
import { calculateStatus, statusLabel } from './utils/status';
import './App.css';

function App() {
  // 1. Считаем общую статистику
  const totalItems = mockMedicines.length;
  const totalQuantity = mockMedicines.reduce((sum, m) => sum + m.quantity, 0);
  const expiredCount = mockMedicines.filter((m) => calculateStatus(m) === 'expired').length;
  
  // 2. Отбираем те, что скоро истекают или уже просрочены
  const soonItems = mockMedicines.filter((m) => {
    const s = calculateStatus(m);
    return s === 'expiring' || s === 'expired';
  });

  return (
    <div className="app">
      <h1>💊 Домашняя аптечка</h1>

      {/* Блок со сводкой */}
      <section className="summary">
        <div className="summary-card">
          <h3>Всего позиций</h3>
          <p>{totalItems}</p>
        </div>
        <div className="summary-card">
          <h3>Всего таблеток/шт</h3>
          <p>{totalQuantity}</p>
        </div>
        <div className="summary-card warning">
          <h3>Просрочено</h3>
          <p>{expiredCount}</p>
        </div>
      </section>

      {/* Блок со списком */}
      <section className="list-section">
        <h2>Все лекарства</h2>
        <ul className="medicine-list">
          {mockMedicines.map((m) => {
            const status = calculateStatus(m);
            return (
              <li key={m.id} className="medicine-item">
                <div className="med-info">
                  <span className="med-emoji">{m.emoji}</span>
                  <div>
                    <strong>{m.name}</strong>
                    <span className="med-desc">{m.description}</span>
                  </div>
                </div>
                <div className="med-details">
                  <span>{m.quantity} {m.dosage}</span>
                  <span>{m.storagePlace}</span>
                  <span>до {m.expiryDate}</span>
                  <span className={`status-badge status-${status}`}>
                    {statusLabel(status)}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Блок "Скоро истекает" */}
      <section className="soon-section">
        <h2>⚠️ Требует внимания (скоро истекает)</h2>
        {soonItems.length === 0 ? (
          <p>Нет лекарств с близким сроком годности</p>
        ) : (
          <ul>
            {soonItems.map((m) => (
              <li key={m.id}>
                {m.emoji} <strong>{m.name}</strong> — до {m.expiryDate}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

export default App;