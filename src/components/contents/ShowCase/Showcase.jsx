import { useState } from 'react';

const Showcase = () => {
  const [quote, setQuote] = useState({ text: '', author: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Функция для загрузки случайной цитаты
  const fetchRandomQuote = async () => {
    setLoading(true);
    setError(null);
    try {
     // Получить тело 
    } catch (err) {
      // Обработка ошибок 
    } finally {
      // Опцинально: завершить загрузку
    }
  };

  // TODO:  Реализовать загрузку цитаты при монтировании компонента


  return (
    <div>
      <h2>Случайная цитата</h2>
      
      {loading && <p>Загрузка...</p>}
      {error && (
        <div>
          <p style={{ color: 'red' }}>{error}</p>
          <button onClick={fetchRandomQuote}>Повторить</button>
        </div>
      )}
      
      {!loading && !error && quote.text && (
        <div>
          <blockquote>{quote.text}</blockquote>
          <p>— {quote.author}</p>
          <button onClick={fetchRandomQuote}>
            Новая цитата
          </button>
        </div>
      )}
    </div>
  );
};

export default Showcase;
