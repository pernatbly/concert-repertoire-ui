import { useState } from 'react';
import './TicketPage.css';

const PRICE = 1000;

export default function TicketPage() {
  const [count, setCount] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const total = count * PRICE;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="ticket-page">
      <h1>Покупка билета</h1>
      <p className="muted">Страница-заглушка: реальная оплата не производится.</p>

      <form className="ticket-form" onSubmit={handleSubmit}>
        <label>
          Количество билетов
          <input
            type="number"
            min={1}
            max={10}
            value={count}
            onChange={(e) => setCount(Math.max(1, Math.min(10, Number(e.target.value) || 1)))}
          />
        </label>

        <p className="total">Итого: {total} ₽</p>

        <button type="submit" className="pay-btn">Оплатить (демо)</button>
      </form>

      {submitted && (
        <div className="success-box">
          ✅ Заявка принята! Это демонстрационная заглушка.
        </div>
      )}
    </div>
  );
}