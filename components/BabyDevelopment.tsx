import { motion } from 'framer-motion';

interface BabyDevelopmentProps {
  currentWeek: number;
}

export default function BabyDevelopment({ currentWeek }: BabyDevelopmentProps) {
  const getDevelopmentInfo = (week: number) => {
    const info = {
      1: {
        description: "Seu bebê é do tamanho de um grão de arroz. Os órgãos principais estão começando a se formar.",
        image: "🌱",
        milestones: ["Formação do coração", "Desenvolvimento do cérebro", "Coluna neural"]
      },
      4: {
        description: "Agora do tamanho de uma uva, o coração já está batendo e os membros estão se formando.",
        image: "🍇",
        milestones: ["Coração batendo", "Braços e pernas", "Sistema nervoso"]
      },
      8: {
        description: "Tamanho de uma ameixa, todos os órgãos principais estão desenvolvidos.",
        image: "🍇",
        milestones: ["Órgãos formados", "Movimentos iniciais", "Audição desenvolvida"]
      },
      12: {
        description: "Do tamanho de uma lima, o bebê já pode sugar o polegar e reagir a sons.",
        image: "🍋",
        milestones: ["Reflexos", "Produção de urina", "Pele fina"]
      },
      16: {
        description: "Tamanho de um abacate, os movimentos são mais perceptíveis.",
        image: "🥑",
        milestones: ["Movimentos fortes", "Cabelos finos", "Unhas"]
      },
      20: {
        description: "Metade da gestação! Tamanho de uma banana, o bebê pode ouvir sua voz.",
        image: "🍌",
        milestones: ["Audição completa", "Ritmo cardíaco audível", "Engolir líquido amniótico"]
      },
      24: {
        description: "Tamanho de uma abóbora, os pulmões estão se desenvolvendo.",
        image: "🎃",
        milestones: ["Pulmões em desenvolvimento", "Pele menos transparente", "Cérebro ativo"]
      },
      28: {
        description: "Tamanho de um repolho, os olhos podem abrir e fechar.",
        image: "🥬",
        milestones: ["Olhos abertos", "Respiração prática", "Ganho de peso"]
      },
      32: {
        description: "Tamanho de um melão, o bebê está ganhando gordura corporal.",
        image: "🍈",
        milestones: ["Gordura corporal", "Pele enrugada", "Movimentos coordenados"]
      },
      36: {
        description: "Tamanho de uma melancia, quase pronto para nascer!",
        image: "🍉",
        milestones: ["Posição de nascimento", "Pulmões maduros", "Sistema imune"]
      },
      40: {
        description: "Pronto para nascer! Seu bebê está completo e esperando para conhecer você.",
        image: "👶",
        milestones: ["Pronto para nascer", "Todos os sistemas funcionais", "Conexão emocional estabelecida"]
      }
    };
    return info[week] || {
      description: "Seu bebê está em desenvolvimento contínuo.",
      image: "🤰",
      milestones: ["Crescimento saudável", "Desenvolvimento normal"]
    };
  };

  const info = getDevelopmentInfo(currentWeek);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-lg shadow-md p-6"
    >
      <h3 className="text-xl font-semibold text-purple-600 mb-4">Desenvolvimento do Bebê - Semana {currentWeek}</h3>
      <div className="text-center mb-6">
        <div className="text-6xl mb-4">{info.image}</div>
        <p className="text-gray-700">{info.description}</p>
      </div>
      <div>
        <h4 className="font-semibold mb-2">Marcos desta semana:</h4>
        <ul className="list-disc list-inside text-gray-600">
          {info.milestones.map((milestone, index) => (
            <li key={index}>{milestone}</li>
          ))}
        </ul>
      </div>
      <div className="mt-6 p-4 bg-pink-50 rounded-lg">
        <p className="text-sm text-pink-700">
          💡 Dica: Converse com seu bebê diariamente. Ele pode ouvir sua voz e isso fortalece o vínculo emocional.
        </p>
      </div>
    </motion.div>
  );
}