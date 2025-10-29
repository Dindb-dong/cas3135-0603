import React, { useState } from 'react';
import './App.css';

const BACKEND_BASE_URL = process.env.REACT_APP_BACKEND_URL;

export default function App() {
  const [x, setX] = useState('');
  const [y, setY] = useState('');
  
  // 결과 상태
  const [sum, setSum] = useState(null);
  const [prod, setProd] = useState(null);
  const [status, setStatus] = useState(null);
  
  // 오류/로딩 상태
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault(); // 폼 기본 제출 동작 방지
    setIsLoading(true);
    setMessage('');
    setSum(null);
    setProd(null);
    setStatus(null);
    if (!BACKEND_BASE_URL) {
      setMessage("Error: REACT_APP_BACKEND_BASE_URL is not set.");
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch(BACKEND_BASE_URL + '/cas3135-2023122004-sum_and_product' + '?x=' + x + '&y=' + y, 
        {
        method: 'GET'
        });
      setStatus(response.status);
      const data = await response.json();
      console.log(data);
      if (data.type === 'success') {
        setSum(data.sum);
        setProd(data.prod);
      } else {
        // data.type === 'error'
        setMessage(data.message);
      }

    } catch (error) {
      console.error("Error calling API:", error);
      setMessage("Failed to connect to the backend API.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h2>CAS3135-2023122004 김동욱</h2>
        <h1>Calculate Sum and Product</h1>
        <form onSubmit={handleSubmit}>
          <div>
              <input
                value={x}
                onChange={(e) => setX(e.target.value)}
                placeholder="Enter a number for X"
              />
          </div>
          <div>
              <input 
                value={y}
                onChange={(e) => setY(e.target.value)}
                placeholder="Enter a number for Y"
              />
          </div>
          <button type="submit" disabled={isLoading}>
            {isLoading ? 'Calculating...' : 'Calculate'}
          </button>
        </form>

        {/* 결과 표시 영역 */}
        <div className="results">
          {status !== null && (
            <p>Status: {status}</p>
          )}
          {message && (
            <p className="error">Error: {message}</p>
          )}
          {sum !== null && prod !== null && (
            <div>
              <p>Sum (x + y): {sum}</p>
              <p>Product (x * y): {prod}</p>
            </div>
          )}
        </div>
      </header>
    </div>
  );
}