import React, { useState, useEffect } from 'react';

const ContractionTimer: React.FC = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [contractions, setContractions] = useState<{ start: number; duration: number }[]>([]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning && startTime) {
      interval = setInterval(() => {
        setElapsed(Date.now() - startTime);
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isRunning, startTime]);

  const startContraction = () => {
    const now = Date.now();
    setStartTime(now);
    setIsRunning(true);
    setElapsed(0);
  };

  const stopContraction = () => {
    if (startTime) {
      const duration = Date.now() - startTime;
      setContractions([...contractions, { start: startTime, duration }]);
      setIsRunning(false);
      setStartTime(null);
      setElapsed(0);
    }
  };

  const formatTime = (ms: number) => {
    const seconds = Math.floor(ms / 1000) % 60;
    const minutes = Math.floor(ms / 60000);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-xl font-semibold text-red-600 mb-4">Cronômetro de Contrações</h3>
      <div className="text-center mb-6">
        <div className="text-4xl font-mono mb-4">{formatTime(elapsed)}</div>
        {!isRunning ? (
          <button
            onClick={startContraction}
            className="bg-red-500 text-white px-6 py-2 rounded hover:bg-red-600"
          >
            Iniciar Contração
          </button>
        ) : (
          <button
            onClick={stopContraction}
            className="bg-gray-500 text-white px-6 py-2 rounded hover:bg-gray-600"
          >
            Parar Contração
          </button>
        )}
      </div>
      <div>
        <h4 className="font-semibold mb-2">Histórico de Contrações</h4>
        <ul className="space-y-2">
          {contractions.map((contraction, index) => (
            <li key={index} className="flex justify-between">
              <span>{new Date(contraction.start).toLocaleTimeString()}</span>
              <span>{formatTime(contraction.duration)}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-4 p-4 bg-yellow-50 rounded">
        <p className="text-sm text-yellow-700">
          💡 Se as contrações forem regulares (a cada 5-10 min) e intensas, entre em contato com seu médico.
        </p>
      </div>
    </div>
  );
};

export default ContractionTimer;