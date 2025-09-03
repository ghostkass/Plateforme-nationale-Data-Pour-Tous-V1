import React from 'react';
import { Database, Mail, Phone, MapPin, Facebook, Twitter, Linkedin } from 'lucide-react';
import { Button } from './ui/button';

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-blue-600 rounded-lg flex items-center justify-center">
                <Database className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold">Data Pour Tous</h3>
                <p className="text-sm text-green-400">Sénégal 2050</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Connecter les Sénégalais à la puissance des données pour construire 
              ensemble le Sénégal numérique de 2050.
            </p>
          </div>

          {/* Liens rapides */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Liens rapides</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-300 hover:text-green-400 transition-colors">Explorer les données</a></li>
              <li><a href="#" className="text-gray-300 hover:text-green-400 transition-colors">Dashboard</a></li>
              <li><a href="#" className="text-gray-300 hover:text-green-400 transition-colors">Académie de la donnée</a></li>
              <li><a href="#" className="text-gray-300 hover:text-green-400 transition-colors">Documentation API</a></li>
              <li><a href="#" className="text-gray-300 hover:text-green-400 transition-colors">Téléchargements</a></li>
            </ul>
          </div>

          {/* Partenaires */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Partenaires</h4>
            <ul className="space-y-2 text-sm">
              <li><span className="text-gray-300">APIX - Agence de Promotion des Investissements</span></li>
              <li><span className="text-gray-300">ANSD - Agence Nationale de la Statistique</span></li>
              <li><span className="text-gray-300">Universités du Sénégal</span></li>
              <li><span className="text-gray-300">Startups & Incubateurs</span></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Contact</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-green-400" />
                <span className="text-gray-300">Dakar, Sénégal</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-green-400" />
                <span className="text-gray-300">contact@datapourtous.sn</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-green-400" />
                <span className="text-gray-300">+221 33 XXX XX XX</span>
              </div>
            </div>

            {/* Réseaux sociaux */}
            <div className="flex space-x-2 pt-2">
              <Button size="sm" variant="ghost" className="p-2 text-gray-400 hover:text-green-400">
                <Facebook className="w-4 h-4" />
              </Button>
              <Button size="sm" variant="ghost" className="p-2 text-gray-400 hover:text-green-400">
                <Twitter className="w-4 h-4" />
              </Button>
              <Button size="sm" variant="ghost" className="p-2 text-gray-400 hover:text-green-400">
                <Linkedin className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 mt-8 pt-6 text-center">
          <p className="text-gray-400 text-sm">
            © 2025 Data Pour Tous - Sénégal 2050. Tous droits réservés. 
            Développé avec ❤️ pour le Sénégal numérique.
          </p>
        </div>
      </div>
    </footer>
  );
}