import React, { useState, useEffect } from 'react';

const WeightTracker: React.FC = () => {
  const [weight, setWeight] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [weights, setWeights] = useState<{ date: string; weight: string }[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('weightTracker');
    if (stored) {
      setWeights(JSON.parse(stored));
    }
  }, []);

  const addWeight = () => {
    if (weight && date) {
      const newWeights = [...weights, { date, weight }];
      setWeights(newWeights);
      localStorage.setItem('weightTracker', JSON.stringify(newWeights));
      setWeight('');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-xl font-semibold text-green-600 mb-4">Registro de Peso</h3>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Data</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full p-2 border rounded"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Peso (kg)</label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="Ex: 65.5"
            className="w-full p-2 border rounded"
          />
        </div>
        <button
          onClick={addWeight}
          className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600"
        >
          Registrar Peso
        </button>
      </div>
      <div className="mt-6">
        <h4 className="font-semibold mb-2">Histórico de Pesos</h4>
        <ul className="space-y-2">
          {weights.map((entry, index) => (
            <li key={index} className="flex justify-between">
              <span>{entry.date}</span>
              <span>{entry.weight} kg</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default WeightTracker;