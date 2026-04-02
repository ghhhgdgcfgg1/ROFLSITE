import { useState } from 'react'
import './App.css'
import workoutImage from './assets/Снимок экрана 2026-04-02 023639.png'

function App() {
  const [step, setStep] = useState(1)
  
  return (
    <div className="app">
      {step === 1 && (
        <div className="card">
          <img src={workoutImage} alt="Новая игра воркаута" className="main-image" />
          <h1>🔥 Новая игра воркаута</h1>
          <p>Самая крутая новинка года! Готов скачать первым?</p>
          <button style={{height:100, width:100}} onClick={() => setStep(2)}>Далее</button>
        </div>
      )}

      {step === 2 && (
        <div className="card">
          <h1>📦 Игра почти готова!</h1>
          <p>Нажми кнопку ниже, чтобы скачать новую игру.</p>
          <button style={{height:100, width:100}} onClick={() => setStep(3)}>Скачать</button>
        </div>
      )}

      {step === 3 && (
  <div className="card" style={{ maxHeight: '400px', overflowY: 'auto' }}>
    <h1>😂 Поздравляю!</h1>
    
    {/* Создаем 1000 абзацев */}
    {Array.from({ length: 100000 }).map((_, index) => (
      <p key={index}>С 3 апреля! 😅</p>
    ))}

    <button style={{height:100, width:100}} onClick={() => setStep(1)}>Начать заново</button>
  </div>
)}
    </div>
  )
}

export default App