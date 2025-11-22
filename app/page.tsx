import { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Dashboard from '../components/Dashboard';
import BabyDevelopment from '../components/BabyDevelopment';
import Chat from '../components/Chat';
import WeightTracker from '../components/WeightTracker';
import ContractionTimer from '../components/ContractionTimer';
import { Home, Baby, MessageCircle, Wrench, User } from 'lucide-react';

export default function Home() {
  const [currentWeek, setCurrentWeek] = useState(20); // Exemplo: semana 20
  const [babySize, setBabySize] = useState('Banana');
  const [symptoms, setSymptoms] = useState(['Movimentos perceptíveis', 'Possível inchaço nos pés', 'Aumento de energia']);

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-pink-600 mb-8">Pregnancy Pro+</h1>
        <Tabs defaultValue="dashboard" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="dashboard" className="flex items-center gap-2">
              <Home className="w-4 h-4" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="baby" className="flex items-center gap-2">
              <Baby className="w-4 h-4" />
              Bebê
            </TabsTrigger>
            <TabsTrigger value="chat" className="flex items-center gap-2">
              <MessageCircle className="w-4 h-4" />
              Chat IA
            </TabsTrigger>
            <TabsTrigger value="tools" className="flex items-center gap-2">
              <Wrench className="w-4 h-4" />
              Ferramentas
            </TabsTrigger>
            <TabsTrigger value="profile" className="flex items-center gap-2">
              <User className="w-4 h-4" />
              Perfil
            </TabsTrigger>
          </TabsList>
          <TabsContent value="dashboard" className="mt-6">
            <Dashboard currentWeek={currentWeek} babySize={babySize} symptoms={symptoms} />
          </TabsContent>
          <TabsContent value="baby" className="mt-6">
            <BabyDevelopment currentWeek={currentWeek} />
          </TabsContent>
          <TabsContent value="chat" className="mt-6">
            <Chat currentWeek={currentWeek} />
          </TabsContent>
          <TabsContent value="tools" className="mt-6 space-y-6">
            <WeightTracker />
            <ContractionTimer />
          </TabsContent>
          <TabsContent value="profile" className="mt-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold text-purple-600 mb-4">Perfil da Gestante</h3>
              <p>Perfil em desenvolvimento...</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}