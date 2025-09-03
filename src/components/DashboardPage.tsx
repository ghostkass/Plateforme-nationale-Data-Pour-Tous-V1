import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { Send, BarChart3, MapPin, TrendingUp, Users, Cpu, Download, Share } from 'lucide-react';

export function DashboardPage() {
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState('all');

  // Données simulées pour les graphiques
  const populationData = [
    { region: 'Dakar', population: 3732000, croissance: 2.8 },
    { region: 'Thiès', population: 2016000, croissance: 2.3 },
    { region: 'Diourbel', population: 1498000, croissance: 3.1 },
    { region: 'Saint-Louis', population: 967000, croissance: 1.9 },
    { region: 'Tambacounda', population: 803000, croissance: 3.4 },
    { region: 'Kaolack', population: 985000, croissance: 2.1 }
  ];

  const economicData = [
    { mois: 'Jan', pib: 120, emploi: 85, commerce: 95 },
    { mois: 'Fév', pib: 125, emploi: 87, commerce: 98 },
    { mois: 'Mar', pib: 130, emploi: 89, commerce: 102 },
    { mois: 'Avr', pib: 128, emploi: 91, commerce: 105 },
    { mois: 'Mai', pib: 135, emploi: 93, commerce: 108 },
    { mois: 'Jun', pib: 140, emploi: 95, commerce: 112 }
  ];

  const sectorData = [
    { name: 'Agriculture', value: 35, color: '#10B981' },
    { name: 'Services', value: 28, color: '#3B82F6' },
    { name: 'Industrie', value: 20, color: '#8B5CF6' },
    { name: 'Commerce', value: 17, color: '#F59E0B' }
  ];

  const educationData = [
    { niveau: 'Primaire', taux: 95, objectif: 100 },
    { niveau: 'Secondaire', taux: 78, objectif: 85 },
    { niveau: 'Supérieur', taux: 23, objectif: 30 },
    { niveau: 'Formation Prof.', taux: 45, objectif: 60 }
  ];

  // Simulation du moteur IA
  const handleAiQuestion = async () => {
    if (!aiQuestion.trim()) return;
    
    setIsLoading(true);
    
    // Simulation d'un délai d'API
    setTimeout(() => {
      const responses = [
        `Selon les données de 2024, la région de Dakar représente 23% de la population totale du Sénégal avec une croissance démographique de 2.8% par an. Cette région concentre également 45% de l'activité économique nationale.`,
        `L'analyse des données éducatives montre que le taux de scolarisation primaire a atteint 95% en 2024, soit une progression de 8% par rapport à 2020. Les régions rurales affichent encore un retard de 12% par rapport aux zones urbaines.`,
        `Les données climatiques indiquent une variation des précipitations de 15% par rapport à la moyenne décennale. Cette tendance pourrait impacter la production agricole dans les régions de Tambacounda et Kolda.`,
        `L'économie numérique représente désormais 12% du PIB sénégalais, avec une croissance de 25% par an. Les startups tech emploient plus de 15,000 personnes à travers le pays.`
      ];
      
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      setAiResponse(randomResponse);
      setIsLoading(false);
    }, 1500);
  };

  const regions = ['Dakar', 'Thiès', 'Saint-Louis', 'Diourbel', 'Tambacounda', 'Kaolack'];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-6 py-8">
        {/* En-tête */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                Dashboard National
              </h1>
              <p className="text-gray-600">
                Visualisations interactives et analyses en temps réel des données du Sénégal
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button variant="outline">
                <Share className="w-4 h-4 mr-2" />
                Partager
              </Button>
            </div>
          </div>
        </div>

        {/* Filtre régional */}
        <Card className="mb-8 p-4">
          <div className="flex items-center gap-4">
            <MapPin className="w-5 h-5 text-green-600" />
            <span className="font-medium">Filtrer par région :</span>
            <Select value={selectedRegion} onValueChange={setSelectedRegion}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Toutes les régions" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes les régions</SelectItem>
                {regions.map(region => (
                  <SelectItem key={region} value={region}>{region}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Badge variant="secondary" className="ml-auto">
              Données mises à jour : Déc 2024
            </Badge>
          </div>
        </Card>

        {/* Indicateurs clés */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Population totale</p>
                <p className="text-2xl font-bold text-gray-800">17.2M</p>
                <p className="text-sm text-green-600">+2.7% vs 2023</p>
              </div>
              <Users className="w-8 h-8 text-blue-500" />
            </div>
          </Card>
          
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">PIB (milliards FCFA)</p>
                <p className="text-2xl font-bold text-gray-800">18,500</p>
                <p className="text-sm text-green-600">+6.2% vs 2023</p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-500" />
            </div>
          </Card>
          
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Taux d'alphabétisation</p>
                <p className="text-2xl font-bold text-gray-800">74%</p>
                <p className="text-sm text-green-600">+3% vs 2023</p>
              </div>
              <BarChart3 className="w-8 h-8 text-purple-500" />
            </div>
          </Card>
          
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Accès internet</p>
                <p className="text-2xl font-bold text-gray-800">68%</p>
                <p className="text-sm text-green-600">+12% vs 2023</p>
              </div>
              <Cpu className="w-8 h-8 text-orange-500" />
            </div>
          </Card>
        </div>

        {/* Graphiques principaux */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Population par région */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Population par région</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={populationData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="region" />
                <YAxis />
                <Tooltip formatter={(value) => [value.toLocaleString(), 'Population']} />
                <Bar dataKey="population" fill="#10B981" />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Évolution économique */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Indicateurs économiques (2024)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={economicData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="mois" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="pib" stroke="#3B82F6" strokeWidth={2} name="PIB" />
                <Line type="monotone" dataKey="emploi" stroke="#10B981" strokeWidth={2} name="Emploi" />
                <Line type="monotone" dataKey="commerce" stroke="#F59E0B" strokeWidth={2} name="Commerce" />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          {/* Répartition par secteur */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Répartition économique par secteur</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={sectorData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {sectorData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>

          {/* Éducation */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Taux de scolarisation par niveau</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={educationData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="niveau" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="taux" fill="#8B5CF6" name="Taux actuel" />
                <Bar dataKey="objectif" fill="#E5E7EB" name="Objectif 2030" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Moteur IA */}
        <Card className="p-6">
          <div className="flex items-center mb-4">
            <Cpu className="w-6 h-6 text-blue-600 mr-2" />
            <h3 className="text-lg font-semibold">Assistant IA - Analyse de données</h3>
            <Badge className="ml-auto bg-gradient-to-r from-green-500 to-blue-600 text-white">
              IA Powered
            </Badge>
          </div>
          
          <p className="text-gray-600 mb-6">
            Posez une question sur les données du Sénégal et obtenez une analyse instantanée.
          </p>

          <div className="flex gap-4 mb-6">
            <Input
              placeholder="Ex: Quelle est l'évolution de la population à Dakar ? Analyse de l'éducation au Sénégal..."
              value={aiQuestion}
              onChange={(e) => setAiQuestion(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAiQuestion()}
              className="flex-1"
            />
            <Button 
              onClick={handleAiQuestion}
              disabled={isLoading || !aiQuestion.trim()}
              className="bg-gradient-to-r from-green-500 to-blue-600 text-white"
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
            </Button>
          </div>

          {/* Questions suggérées */}
          <div className="mb-6">
            <p className="text-sm text-gray-600 mb-2">Questions suggérées :</p>
            <div className="flex flex-wrap gap-2">
              {[
                "Évolution démographique Dakar",
                "Performance économique 2024",
                "Taux scolarisation régions",
                "Impact climat agriculture"
              ].map((suggestion, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  onClick={() => setAiQuestion(suggestion)}
                  className="text-xs"
                >
                  {suggestion}
                </Button>
              ))}
            </div>
          </div>

          {/* Réponse IA */}
          {aiResponse && (
            <div className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-start">
                <Cpu className="w-5 h-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-gray-800 mb-2">Analyse IA :</p>
                  <p className="text-gray-700 leading-relaxed">{aiResponse}</p>
                  <div className="flex gap-2 mt-3">
                    <Button size="sm" variant="outline">
                      Voir les sources
                    </Button>
                    <Button size="sm" variant="outline">
                      Export analyse
                    </Button>
                    <Button size="sm" variant="outline">
                      Question suivante
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}