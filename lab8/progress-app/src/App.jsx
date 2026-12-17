import React, { useEffect, useState } from "react";

function ProgressBar({ speed, title }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (value >= 100) return undefined;
    const timerId = setInterval(() => {
      setValue(current => Math.min(current + 1, 100));
    }, speed);
    return () => clearInterval(timerId);
  }, [speed, value]);

  return (
    <section className="card">
      <h2>{title}</h2>
      <div className="track" role="progressbar" aria-valuenow={value}
        aria-valuemin="0" aria-valuemax="100">
        <div className="fill" style={{ width: `${value}%` }} />
      </div>
      <p>{value}%</p>
      {value === 100 && <><p><b>Готово!</b></p>
        <button onClick={() => setValue(0)}>Заново</button></>}
    </section>
  );
}

export default function App() {
  return <main><h1>Индикаторы прогресса</h1>
    <p>Два компонента работают с разной скоростью.</p>
    <ProgressBar title="Быстрый индикатор" speed={50} />
    <ProgressBar title="Медленный индикатор" speed={150} />
  </main>;
}
