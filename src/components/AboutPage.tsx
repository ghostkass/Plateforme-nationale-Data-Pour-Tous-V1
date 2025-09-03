import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  Target, Eye, Heart, Users, Globe, Zap, 
  CheckCircle, Calendar, ArrowRight, Building,
  Lightbulb, Shield, Rocket, Award
} from 'lucide-react';

export function AboutPage() {
  const values = [
    {
      icon: Shield,
      title: 'Transparence',
      description: 'Données ouvertes et accessibles pour tous les citoyens sénégalais'
    },
    {
      icon: Users,
      title: 'Inclusion',
      description: 'Égalité d\'accès à l\'information pour réduire la fracture numérique'
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Catalyseur de l\'innovation technologique et entrepreneuriale'
    },
    {
      icon: Globe,
      title: 'Collaboration',
      description: 'Partenariats public-privé pour un écosystème data robuste'
    }
  ];

  const objectives = [
    {
      title: 'Démocratiser l\'accès aux données',
      description: 'Rendre les données publiques accessibles à tous les citoyens, chercheurs et entrepreneurs sénégalais.',
      progress: 85
    },
    {
      title: 'Stimuler l\'innovation',
      description: 'Créer un écosystème favorable à l\'émergence de solutions tech basées sur les données.',
      progress: 70
    },
    {
      title: 'Renforcer la transparence',
      description: 'Améliorer la gouvernance publique grâce à la publication de données gouvernementales.',
      progress: 78
    },
    {
      title: 'Développer les compétences',
      description: 'Former une nouvelle génération de data scientists et développeurs sénégalais.',
      progress: 92
    }
  ];

  const timeline = [
    {
      year: '2025',
      title: 'Lancement de la plateforme',
      status: 'current',
      achievements: [
        'Mise en ligne de 500+ datasets',
        'Partenariats avec APIX et ANSD',
        'Formation de 1000 développeurs',
        'Lancement de l\'Académie de la donnée'
      ]
    },
    {
      year: '2027',
      title: 'Expansion nationale',
      status: 'planned',
      achievements: [
        'Couverture des 14 régions',
        '2000+ datasets disponibles',
        'API nationales standardisées',
        '50 startups incubées'
      ]
    },
    {
      year: '2030',
      title: 'Hub régional',
      status: 'vision',
      achievements: [
        'Centre d\'excellence CEDEAO',
        'Standards africains de l\'open data',
        '100,000 utilisateurs actifs',
        'Écosystème tech mature'
      ]
    },
    {
      year: '2050',
      title: 'Sénégal numérique',
      status: 'vision',
      achievements: [
        'Société entièrement connectée',
        'Gouvernance 100% digitale',
        'Leadership africain en innovation',
        'Économie basée sur la connaissance'
      ]
    }
  ];

  const team = [
    {
      name: 'Dr. Aminata Diallo',
      role: 'Directrice Exécutive',
      organization: 'ANSD',
      image: 'https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=150&h=150&fit=crop&crop=face',
      bio: 'Experte en statistiques publiques avec 15 ans d\'expérience'
    },
    {
      name: 'Mamadou Lamine Diop',
      role: 'Directeur Technique',
      organization: 'APIX',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      bio: 'Ingénieur logiciel spécialisé en architecture de données'
    },
    {
      name: 'Fatou Binetou Cissé',
      role: 'Responsable Partenariats',
      organization: 'Secteur Privé',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop&crop=face',
      bio: 'Business development et écosystème startup sénégalais'
    },
    {
      name: 'Ibrahima Sarr',
      role: 'Chef de Produit',
      organization: 'Tech Lead',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      bio: 'Product manager avec expertise en plateformes data'
    }
  ];

  const partners = [
    { name: 'APIX', description: 'Agence de Promotion des Investissements et des Grands Travaux' },
    { name: 'ANSD', description: 'Agence Nationale de la Statistique et de la Démographie' },
    { name: 'UCAD', description: 'Université Cheikh Anta Diop de Dakar' },
    { name: 'UGB', description: 'Université Gaston Berger de Saint-Louis' },
    { name: 'ISEP', description: 'Institut Supérieur d\'Entrepreneurship et de Gestion' },
    { name: 'Jokkolabs', description: 'Réseau d\'espaces d\'innovation et incubateur' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-6 py-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-gradient-to-r from-green-500 to-blue-600 text-white">
            Vision 2050 🇸🇳
          </Badge>
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            Construisons ensemble le{' '}
            <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              Sénégal numérique de 2050
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Data Pour Tous est une initiative nationale ambitieuse qui vise à transformer 
            le Sénégal en un hub technologique africain grâce à la démocratisation de l'accès 
            aux données et à l'innovation collaborative.
          </p>
        </div>

        {/* Vision Hero Image */}
        <div className="relative mb-16">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1650917409385-a3a9dc5b1e4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzZW5lZ2FsJTIwZGFrYXIlMjBjaXR5JTIwc2t5bGluZSUyMGZ1dHVyaXN0aWN8ZW58MXx8fHwxNzU2OTAzOTIyfDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Vision Sénégal 2050"
            className="w-full h-[400px] object-cover rounded-2xl shadow-2xl"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-2xl"></div>
          <div className="absolute bottom-8 left-8 text-white">
            <h3 className="text-2xl font-bold mb-2">Dakar Smart City 2050</h3>
            <p className="text-lg opacity-90">
              Une métropole connectée, intelligente et durable
            </p>
          </div>
        </div>

        {/* Mission, Vision, Valeurs */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          <Card className="p-8 text-center">
            <Target className="w-12 h-12 text-green-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-4">Mission</h3>
            <p className="text-gray-600 leading-relaxed">
              Démocratiser l'accès aux données publiques sénégalaises pour favoriser 
              l'innovation, la transparence et le développement économique du pays.
            </p>
          </Card>

          <Card className="p-8 text-center">
            <Eye className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-4">Vision</h3>
            <p className="text-gray-600 leading-relaxed">
              Faire du Sénégal le leader africain de l'open data et de l'innovation 
              technologique, avec une société numériquement inclusive et prospère.
            </p>
          </Card>

          <Card className="p-8 text-center">
            <Heart className="w-12 h-12 text-purple-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-4">Impact</h3>
            <p className="text-gray-600 leading-relaxed">
              Créer un écosystème data robuste qui génère de la valeur économique, 
              sociale et environnementale pour tous les Sénégalais.
            </p>
          </Card>
        </div>

        {/* Valeurs */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Nos valeurs fondamentales
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Les principes qui guident notre action pour un Sénégal numérique inclusif et innovant
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow duration-300">
                  <Icon className="w-10 h-10 text-green-600 mx-auto mb-4" />
                  <h3 className="font-semibold text-gray-800 mb-2">{value.title}</h3>
                  <p className="text-sm text-gray-600">{value.description}</p>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Objectifs avec progrès */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Objectifs stratégiques
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Notre progression vers la réalisation de la vision Sénégal 2050
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {objectives.map((objective, index) => (
              <Card key={index} className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800 mb-2">{objective.title}</h3>
                    <p className="text-gray-600 text-sm">{objective.description}</p>
                  </div>
                  <Badge className="ml-4 bg-green-100 text-green-800">
                    {objective.progress}%
                  </Badge>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-green-500 to-blue-600 h-2 rounded-full transition-all duration-1000"
                    style={{ width: `${objective.progress}%` }}
                  ></div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Timeline 2025-2050 */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Roadmap 2025 → 2050
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Les étapes clés de notre transformation digitale nationale
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {timeline.map((phase, index) => (
              <Card key={index} className={`p-6 relative ${
                phase.status === 'current' 
                  ? 'ring-2 ring-green-500 bg-green-50' 
                  : phase.status === 'planned' 
                  ? 'bg-blue-50' 
                  : 'bg-gray-50'
              }`}>
                <div className="flex items-center justify-between mb-4">
                  <Badge className={
                    phase.status === 'current' 
                      ? 'bg-green-600 text-white' 
                      : phase.status === 'planned' 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gray-600 text-white'
                  }>
                    {phase.year}
                  </Badge>
                  {phase.status === 'current' && (
                    <Rocket className="w-5 h-5 text-green-600" />
                  )}
                </div>
                
                <h3 className="font-semibold text-gray-800 mb-4">{phase.title}</h3>
                
                <ul className="space-y-2">
                  {phase.achievements.map((achievement, achIndex) => (
                    <li key={achIndex} className="flex items-start text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      {achievement}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>

        {/* Équipe */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Équipe dirigeante
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Des experts passionnés par l'innovation et le développement du Sénégal
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow duration-300">
                <ImageWithFallback
                  src={member.image}
                  alt={member.name}
                  className="w-20 h-20 rounded-full object-cover mx-auto mb-4"
                />
                <h3 className="font-semibold text-gray-800">{member.name}</h3>
                <p className="text-sm text-green-600 mb-1">{member.role}</p>
                <p className="text-xs text-gray-500 mb-3">{member.organization}</p>
                <p className="text-sm text-gray-600">{member.bio}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Partenaires */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Partenaires institutionnels
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Collaboration avec les acteurs clés de l'écosystème sénégalais
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {partners.map((partner, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow duration-300">
                <div className="flex items-center mb-3">
                  <Building className="w-6 h-6 text-blue-600 mr-3" />
                  <h3 className="font-semibold text-gray-800">{partner.name}</h3>
                </div>
                <p className="text-sm text-gray-600">{partner.description}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Citation inspirante */}
        <Card className="p-12 bg-gradient-to-br from-green-600 to-blue-700 text-white text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              "Les données sont le nouveau pétrole du 21ème siècle. 
              Ensemble, extrayons cette richesse pour bâtir un Sénégal prospère et inclusif."
            </h2>
            <p className="text-xl opacity-90 mb-8">
              — Vision Data Pour Tous 2050
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="bg-white text-green-600 hover:bg-gray-100">
                Rejoindre l'aventure
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-600">
                Découvrir les opportunités
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}