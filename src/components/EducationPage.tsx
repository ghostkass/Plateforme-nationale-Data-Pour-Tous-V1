import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  Play, Clock, Users, Award, BookOpen, Code, Lightbulb, 
  Star, ChevronRight, Download, Calendar, Video 
} from 'lucide-react';

export function EducationPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const courses = [
    {
      id: 1,
      title: 'Introduction à l\'Open Data',
      category: 'beginner',
      duration: '2h 30min',
      students: 1250,
      rating: 4.8,
      level: 'Débutant',
      description: 'Découvrez les fondamentaux de l\'open data et son impact au Sénégal',
      modules: 8,
      certificate: true,
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=200&fit=crop',
      instructor: 'Dr. Aminata Diallo'
    },
    {
      id: 2,
      title: 'Analyse de données avec Python',
      category: 'intermediate',
      duration: '6h 15min',
      students: 890,
      rating: 4.9,
      level: 'Intermédiaire',
      description: 'Maîtrisez Python pour analyser les datasets sénégalais',
      modules: 12,
      certificate: true,
      image: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=400&h=200&fit=crop',
      instructor: 'Ibrahima Sarr'
    },
    {
      id: 3,
      title: 'Visualisation de données avancée',
      category: 'advanced',
      duration: '4h 45min',
      students: 567,
      rating: 4.7,
      level: 'Avancé',
      description: 'Créez des dashboards interactifs pour présenter vos analyses',
      modules: 10,
      certificate: true,
      image: 'https://images.unsplash.com/photo-1669950200209-69d8292c032f?w=400&h=200&fit=crop',
      instructor: 'Fatou Binetou Diop'
    },
    {
      id: 4,
      title: 'APIs et Web Scraping',
      category: 'intermediate',
      duration: '3h 20min',
      students: 734,
      rating: 4.6,
      level: 'Intermédiaire',
      description: 'Collectez et intégrez des données depuis diverses sources',
      modules: 9,
      certificate: true,
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop',
      instructor: 'Moussa Diagne'
    }
  ];

  const testimonials = [
    {
      name: 'Aïssatou Ndoye',
      age: 24,
      role: 'Data Scientist chez Sonatel',
      company: 'Sonatel Academy',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b332e234?w=100&h=100&fit=crop&crop=face',
      quote: 'Grâce à Data Pour Tous, j\'ai pu développer mes compétences en analyse de données et décrocher mon emploi de rêve chez Sonatel.',
      skills: ['Python', 'Machine Learning', 'Tableau'],
      project: 'Prédiction de la consommation télécoms au Sénégal'
    },
    {
      name: 'Mamadou Lamine Fall',
      age: 26,
      role: 'Fondateur de DataSen Solutions',
      company: 'DataSen Solutions',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      quote: 'La plateforme m\'a donné les outils pour créer ma startup. Aujourd\'hui nous servons 50+ entreprises sénégalaises.',
      skills: ['Business Intelligence', 'Cloud Computing', 'IoT'],
      project: 'Plateforme SaaS pour l\'agriculture intelligente'
    },
    {
      name: 'Khady Sy',
      age: 22,
      role: 'Développeuse Full-Stack',
      company: 'Freelance',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop&crop=face',
      quote: 'J\'ai appris à créer des applications qui utilisent les APIs gouvernementales. Mon portfolio s\'est enrichi rapidement.',
      skills: ['React', 'Node.js', 'MongoDB'],
      project: 'App mobile de suivi des services publics'
    }
  ];

  const opportunities = [
    {
      type: 'Hackathon',
      title: 'DakarTech Data Challenge 2025',
      date: '15-17 Mars 2025',
      prize: '5,000,000 FCFA',
      participants: 200,
      status: 'Inscriptions ouvertes',
      description: 'Créez des solutions innovantes avec les données ouvertes du Sénégal'
    },
    {
      type: 'Bourse',
      title: 'Programme de formation avancée',
      date: 'Avril 2025',
      prize: 'Formation gratuite',
      participants: 50,
      status: 'Candidatures en cours',
      description: 'Formation intensive de 6 mois en data science pour les jeunes talents'
    },
    {
      type: 'Startup',
      title: 'Incubateur Data4Good',
      date: 'Permanent',
      prize: 'Financement jusqu\'à 50M FCFA',
      participants: 20,
      status: 'Ouvert',
      description: 'Accompagnement pour startups utilisant les données pour l\'impact social'
    }
  ];

  const filteredCourses = selectedCategory === 'all' 
    ? courses 
    : courses.filter(course => course.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-6 py-8">
        {/* En-tête */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Académie de la Donnée
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Développez vos compétences en data science, rejoignez la communauté 
            des innovateurs sénégalais et participez à la transformation numérique du pays.
          </p>
        </div>

        {/* Statistiques de l'académie */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="p-6 text-center">
            <Users className="w-8 h-8 text-blue-600 mx-auto mb-3" />
            <div className="text-2xl font-bold text-gray-800">15,000+</div>
            <div className="text-sm text-gray-600">Étudiants actifs</div>
          </Card>
          <Card className="p-6 text-center">
            <BookOpen className="w-8 h-8 text-green-600 mx-auto mb-3" />
            <div className="text-2xl font-bold text-gray-800">120+</div>
            <div className="text-sm text-gray-600">Cours disponibles</div>
          </Card>
          <Card className="p-6 text-center">
            <Award className="w-8 h-8 text-purple-600 mx-auto mb-3" />
            <div className="text-2xl font-bold text-gray-800">8,500+</div>
            <div className="text-sm text-gray-600">Certificats délivrés</div>
          </Card>
          <Card className="p-6 text-center">
            <Lightbulb className="w-8 h-8 text-orange-600 mx-auto mb-3" />
            <div className="text-2xl font-bold text-gray-800">450+</div>
            <div className="text-sm text-gray-600">Projets innovants</div>
          </Card>
        </div>

        {/* Section Cours */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-800">
              Cours & Formations
            </h2>
            <div className="flex gap-2">
              <Button 
                variant={selectedCategory === 'all' ? 'default' : 'outline'}
                onClick={() => setSelectedCategory('all')}
              >
                Tous
              </Button>
              <Button 
                variant={selectedCategory === 'beginner' ? 'default' : 'outline'}
                onClick={() => setSelectedCategory('beginner')}
              >
                Débutant
              </Button>
              <Button 
                variant={selectedCategory === 'intermediate' ? 'default' : 'outline'}
                onClick={() => setSelectedCategory('intermediate')}
              >
                Intermédiaire
              </Button>
              <Button 
                variant={selectedCategory === 'advanced' ? 'default' : 'outline'}
                onClick={() => setSelectedCategory('advanced')}
              >
                Avancé
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => (
              <Card key={course.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="relative">
                  <ImageWithFallback
                    src={course.image}
                    alt={course.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-white text-gray-800">
                      {course.level}
                    </Badge>
                  </div>
                  <div className="absolute top-4 right-4">
                    <Button size="sm" className="rounded-full bg-white/90 text-gray-800 hover:bg-white">
                      <Play className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="font-semibold text-lg text-gray-800 mb-2">
                    {course.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {course.description}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {course.duration}
                    </div>
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-1" />
                      {course.students.toLocaleString()}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                      <span className="text-sm font-medium">{course.rating}</span>
                    </div>
                    {course.certificate && (
                      <Badge variant="secondary" className="text-xs">
                        <Award className="w-3 h-3 mr-1" />
                        Certificat
                      </Badge>
                    )}
                  </div>
                  
                  <div className="text-xs text-gray-500 mb-4">
                    Par {course.instructor} • {course.modules} modules
                  </div>
                  
                  <Button className="w-full bg-gradient-to-r from-green-500 to-blue-600 text-white">
                    Commencer le cours
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Témoignages de développeurs */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Témoignages de nos talents
            </h2>
            <p className="text-gray-600">
              Découvrez les parcours inspirants de jeunes développeurs sénégalais
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6">
                <div className="flex items-center mb-4">
                  <ImageWithFallback
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h3 className="font-semibold text-gray-800">{testimonial.name}</h3>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                    <p className="text-xs text-green-600">{testimonial.company}</p>
                  </div>
                </div>
                
                <blockquote className="text-gray-700 italic mb-4">
                  "{testimonial.quote}"
                </blockquote>
                
                <div className="mb-4">
                  <p className="text-sm font-medium text-gray-800 mb-2">Compétences:</p>
                  <div className="flex flex-wrap gap-2">
                    {testimonial.skills.map((skill, skillIndex) => (
                      <Badge key={skillIndex} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <div className="border-t pt-4">
                  <p className="text-sm text-gray-600">
                    <strong>Projet phare:</strong> {testimonial.project}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Opportunités */}
        <div className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Opportunités & Événements
            </h2>
            <p className="text-gray-600">
              Participez aux événements et concours de l'écosystème data sénégalais
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {opportunities.map((opportunity, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow duration-300">
                <div className="flex items-center justify-between mb-4">
                  <Badge className="bg-gradient-to-r from-green-500 to-blue-600 text-white">
                    {opportunity.type}
                  </Badge>
                  <Badge variant={opportunity.status === 'Inscriptions ouvertes' ? 'default' : 'secondary'}>
                    {opportunity.status}
                  </Badge>
                </div>
                
                <h3 className="font-semibold text-lg text-gray-800 mb-2">
                  {opportunity.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {opportunity.description}
                </p>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar className="w-4 h-4 mr-2" />
                    {opportunity.date}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Award className="w-4 h-4 mr-2" />
                    {opportunity.prize}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Users className="w-4 h-4 mr-2" />
                    {opportunity.participants} participants max
                  </div>
                </div>
                
                <Button 
                  className="w-full"
                  variant={opportunity.status === 'Inscriptions ouvertes' ? 'default' : 'outline'}
                >
                  {opportunity.status === 'Inscriptions ouvertes' ? 'S\'inscrire' : 'En savoir plus'}
                </Button>
              </Card>
            ))}
          </div>
        </div>

        {/* Section Ressources */}
        <Card className="p-8 bg-gradient-to-br from-green-50 to-blue-50">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Ressources complémentaires
            </h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Accédez à une bibliothèque complète de ressources pour approfondir 
              vos connaissances en data science et développement.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Button variant="outline" className="p-6 h-auto flex-col space-y-2">
                <Download className="w-8 h-8 text-green-600" />
                <span className="font-medium">Documentation API</span>
                <span className="text-sm text-gray-600">Guides techniques détaillés</span>
              </Button>
              
              <Button variant="outline" className="p-6 h-auto flex-col space-y-2">
                <Video className="w-8 h-8 text-blue-600" />
                <span className="font-medium">Webinaires</span>
                <span className="text-sm text-gray-600">Sessions live avec experts</span>
              </Button>
              
              <Button variant="outline" className="p-6 h-auto flex-col space-y-2">
                <Code className="w-8 h-8 text-purple-600" />
                <span className="font-medium">Code Samples</span>
                <span className="text-sm text-gray-600">Exemples pratiques GitHub</span>
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}