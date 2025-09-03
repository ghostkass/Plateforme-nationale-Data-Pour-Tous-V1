import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArrowRight, Users, Database, MapPin, TrendingUp, Star, Building, GraduationCap } from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

// Composant pour les statistiques animées
function AnimatedStat({ target, label, icon: Icon }: { target: string; label: string; icon: any }) {
  const [count, setCount] = useState('0');
  
  useEffect(() => {
    const timer = setTimeout(() => setCount(target), 100);
    return () => clearTimeout(timer);
  }, [target]);

  return (
    <div className="text-center group hover:scale-105 transition-transform duration-300">
      <div className="flex justify-center mb-3">
        <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-600 rounded-full flex items-center justify-center">
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
      <div className="text-3xl font-bold text-gray-800 mb-1">{count}</div>
      <div className="text-gray-600 text-sm">{label}</div>
    </div>
  );
}

export function HomePage({ onNavigate }: HomePageProps) {
  const testimonials = [
    {
      name: "Dr. Aminata Diallo",
      title: "Directrice ANSD",
      content: "Cette plateforme révolutionne l'accès aux données publiques au Sénégal.",
      avatar: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=100&h=100&fit=crop&crop=face"
    },
    {
      name: "Ibrahima Sarr",
      title: "CEO TechHub Dakar",
      content: "Un outil indispensable pour les startups et développeurs sénégalais.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
    },
    {
      name: "Prof. Fatou Binetou Diop",
      title: "Université Cheikh Anta Diop",
      content: "Une ressource précieuse pour la recherche et l'enseignement.",
      avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100&h=100&fit=crop&crop=face"
    }
  ];

  const partners = [
    { name: "APIX", logo: "🏢" },
    { name: "ANSD", logo: "📊" },
    { name: "UCAD", logo: "🎓" },
    { name: "ISEP", logo: "🎓" },
    { name: "TechHub", logo: "🚀" },
    { name: "Jokkolabs", logo: "💡" }
  ];

  return (
    <div className="min-h-screen">
      {/* Section Hero */}
      <section className="relative bg-gradient-to-br from-green-50 via-blue-50 to-white overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#065f46" strokeWidth="0.5" opacity="0.1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)"/>
          </svg>
        </div>
        
        <div className="container mx-auto px-6 py-20 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-gradient-to-r from-green-500 to-blue-600 text-white">
                  Vision 2050 🇸🇳
                </Badge>
                <h1 className="text-4xl lg:text-6xl font-bold text-gray-800 leading-tight">
                  <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                    Connecter
                  </span>{' '}
                  les Sénégalais à la puissance des données
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Explorez, analysez et utilisez les données ouvertes du Sénégal pour 
                  bâtir ensemble un avenir numérique inclusif et transparent.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white px-8 py-3"
                  onClick={() => onNavigate('explore')}
                >
                  Accéder aux données
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-green-500 text-green-600 hover:bg-green-50 px-8 py-3"
                  onClick={() => onNavigate('about')}
                >
                  Découvrir le projet
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1650917409385-a3a9dc5b1e4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzZW5lZ2FsJTIwZGFrYXIlMjBjaXR5JTIwc2t5bGluZSUyMGZ1dHVyaXN0aWN8ZW58MXx8fHwxNzU2OTAzOTIyfDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Dakar futuriste 2050"
                  className="w-full h-[400px] object-cover rounded-2xl shadow-2xl"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full opacity-80"></div>
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-full opacity-60"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistiques clés */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Impact en chiffres
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Découvrez l'engagement croissant des Sénégalais dans l'écosystème de données ouvertes
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <AnimatedStat target="+10M" label="Utilisateurs connectés" icon={Users} />
            <AnimatedStat target="+500" label="Datasets disponibles" icon={Database} />
            <AnimatedStat target="14" label="Régions connectées" icon={MapPin} />
            <AnimatedStat target="+250%" label="Croissance annuelle" icon={TrendingUp} />
          </div>
        </div>
      </section>

      {/* Témoignages */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Ce qu'en disent nos partenaires
            </h2>
            <p className="text-gray-600">
              L'écosystème sénégalais témoigne de l'impact de Data Pour Tous
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow duration-300">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center">
                  <ImageWithFallback
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-3"
                  />
                  <div>
                    <div className="font-semibold text-gray-800">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.title}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Partenaires stratégiques */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Partenaires stratégiques
            </h2>
            <p className="text-gray-600">
              En collaboration avec les acteurs clés de l'écosystème sénégalais
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-8 items-center">
            {partners.map((partner, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 mx-auto mb-3 bg-gray-100 rounded-lg flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-green-500 group-hover:to-blue-600 transition-all duration-300">
                  <span className="text-2xl group-hover:filter group-hover:grayscale-0 group-hover:brightness-0 group-hover:invert">
                    {partner.logo}
                  </span>
                </div>
                <div className="text-sm font-medium text-gray-600 group-hover:text-gray-800">
                  {partner.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-br from-green-600 to-blue-700">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto text-white">
            <h2 className="text-3xl font-bold mb-4">
              Rejoignez la révolution des données au Sénégal
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Participez à la construction du Sénégal numérique de 2050. 
              Explorez, contribuez, innovez.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                variant="secondary" 
                className="bg-white text-green-600 hover:bg-gray-100 px-8 py-3"
                onClick={() => onNavigate('explore')}
              >
                Commencer l'exploration
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white text-white hover:bg-white hover:text-green-600 px-8 py-3"
                onClick={() => onNavigate('education')}
              >
                Découvrir l'Académie
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}