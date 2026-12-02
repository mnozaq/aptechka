import { useState, useEffect } from 'react';
import { fetchMedicines } from './mocks/mockApi';
import type { Medicine } from './types/medicine';
import { Header } from './components/Header';
import { MedicineList } from './components/MedicineList';
import { calculateStatus } from './utils/status';
import './App.css';

function App() {
  // 1. Состояния (useState)
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // 2. Эффект загрузки (useEffect)
  useEffect(() => {
    // Имитируем запрос к серверу
    fetchMedicines().then((data: Medicine[]) => {
      setMedicines(data);
      setIsLoading(false);
    });
  }, []); // Пустой массив = запускается 1 раз при открытии страницы

  // Если данные грузятся, показываем экран загрузки
  if (isLoading) {
    return (
      <div className="app">
        <Header />
        <div style={{ textAlign: 'center', marginTop: '3rem', fontSize: '1.2rem' }}>
          ⏳ Загрузка данных...
        </div>
      </div>
    );
  }

  // 3. Подсчет статистики (после загрузки данных)
  const totalItems = medicines.length;
  const totalQuantity = medicines.reduce((sum, m) => sum + m.quantity, 0);
  const expiredCount = medicines.filter((m) => calculateStatus(m) === 'expired').length;
  
  const soonItems = medicines.filter((m) => {
    const s = calculateStatus(m);
    return s === 'expiring' || s === 'expired';
  });

  // 4. Отображение
  return (
    <div className="app">
      <Header />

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

      <section className="list-section">
        <h2>Все лекарства</h2>
        <MedicineList medicines={medicines} />
      </section>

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