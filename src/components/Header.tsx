import React from 'react';
import { Button } from './ui/button';
import { BarChart3, Database, Users, GraduationCap, Info, Mail } from 'lucide-react';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const menuItems = [
    { id: 'home', label: 'Accueil', icon: BarChart3 },
    { id: 'explore', label: 'Explorer', icon: Database },
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'education', label: 'Éducation', icon: GraduationCap },
    { id: 'about', label: 'À propos', icon: Info },
    { id: 'contact', label: 'Contact', icon: Mail },
  ];

  return (
    <header className="bg-white shadow-lg border-b border-green-100">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            className="flex items-center space-x-3 cursor-pointer" 
            onClick={() => onNavigate('home')}
          >
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-600 rounded-lg flex items-center justify-center">
              <Database className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">Data Pour Tous</h1>
              <p className="text-sm text-green-600">Sénégal 2050</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <Button
                  key={item.id}
                  variant={currentPage === item.id ? 'default' : 'ghost'}
                  className={`flex items-center space-x-2 px-4 py-2 ${
                    currentPage === item.id 
                      ? 'bg-gradient-to-r from-green-500 to-blue-600 text-white' 
                      : 'text-gray-600 hover:text-green-600'
                  }`}
                  onClick={() => onNavigate(item.id)}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Button>
              );
            })}
          </nav>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            className="md:hidden"
            onClick={() => {/* Mobile menu logic */}}
          >
            <Users className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </header>
  );
}