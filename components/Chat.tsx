import React, { useState } from 'react';

interface ChatProps {
  currentWeek: number;
}

const Chat: React.FC<ChatProps> = ({ currentWeek }) => {
  const [question, setQuestion] = useState('');
  const [response, setResponse] = useState('');

  const getAIResponse = (question: string) => {
    const lowerQuestion = question.toLowerCase();
    if (lowerQuestion.includes('alimentação') || lowerQuestion.includes('comer') || lowerQuestion.includes('dieta')) {
      const suggestions = [
        'Frutas frescas como maçã, banana e laranja',
        'Verduras folhosas: espinafre, couve e alface',
        'Proteínas magras: frango, peixe e ovos',
        'Grãos integrais: arroz integral, quinoa e aveia',
        'Laticínios: leite, iogurte e queijo (se não for intolerante)',
        'Nozes e sementes em porções moderadas'
      ];
      return `Para uma alimentação saudável na gestação, foque nestes alimentos: ${suggestions.join(', ')}. Evite alimentos crus ou mal cozidos. Consulte seu médico para recomendações personalizadas baseadas na sua semana de gestação (${currentWeek}).`;
    } else if (lowerQuestion.includes('exercício') || lowerQuestion.includes('atividade') || lowerQuestion.includes('caminhar')) {
      return 'Exercícios leves como caminhadas de 20-30 minutos são recomendados. Yoga e pilates também são ótimas opções. Sempre consulte seu obstetra antes de iniciar qualquer atividade física.';
    } else if (lowerQuestion.includes('sono') || lowerQuestion.includes('dormir') || lowerQuestion.includes('cansaço')) {
      return 'O sono é crucial. Tente dormir 7-9 horas por noite. Use travesseiros de apoio, evite cafeína após o meio-dia e mantenha um ambiente fresco e escuro.';
    } else if (lowerQuestion.includes('náusea') || lowerQuestion.includes('enjoo')) {
      return 'Para náuseas matinais, coma biscoitos secos antes de levantar, evite odores fortes e coma refeições pequenas e frequentes. Gengibre natural pode ajudar.';
    } else if (lowerQuestion.includes('peso') || lowerQuestion.includes('ganhar')) {
      return 'O ganho de peso ideal varia, mas geralmente 11-16kg no total. Monitore com seu médico. Foque em nutrição, não em restrição.';
    } else {
      return 'Estou aqui para ajudar com dúvidas sobre gestação. Para questões médicas específicas, consulte sempre seu médico ou obstetra. Posso ajudar com alimentação, exercícios, sono e bem-estar geral.';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (question.trim()) {
      const aiResponse = getAIResponse(question);
      setResponse(aiResponse);
      setQuestion('');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-xl font-semibold text-blue-600 mb-4">Chat com IA - Semana {currentWeek}</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Sua pergunta</label>
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ex: O que comer na gravidez?"
            className="w-full p-2 border rounded"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
        >
          Enviar
        </button>
      </form>
      {response && (
        <div className="mt-6 p-4 bg-blue-50 rounded">
          <h4 className="font-semibold mb-2">Resposta da IA:</h4>
          <p className="text-gray-700">{response}</p>
        </div>
      )}
    </div>
  );
};

export default Chat;