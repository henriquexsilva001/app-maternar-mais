import React from 'react';

interface DashboardProps {
  currentWeek: number;
  babySize: string;
  symptoms: string[];
}

const Dashboard: React.FC<DashboardProps> = ({ currentWeek, babySize, symptoms }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-pink-600 mb-4">Dashboard da Gestação</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="text-center">
          <h3 className="text-lg font-semibold">Semana Atual</h3>
          <p className="text-3xl font-bold text-blue-600">{currentWeek}</p>
        </div>
        <div className="text-center">
          <h3 className="text-lg font-semibold">Tamanho do Bebê</h3>
          <p className="text-lg">{babySize}</p>
        </div>
        <div className="text-center">
          <h3 className="text-lg font-semibold">Sintomas Esperados</h3>
          <ul className="text-sm">
            {symptoms.map((symptom, index) => (
              <li key={index}>{symptom}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;