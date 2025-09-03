import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Search, Filter, Download, Eye, MapPin, BarChart, Users, Leaf } from 'lucide-react';

export function ExplorePage() {
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const regions = [
    'Dakar', 'Thiès', 'Saint-Louis', 'Diourbel', 'Louga', 'Tambacounda',
    'Kaolack', 'Kolda', 'Ziguinchor', 'Fatick', 'Kaffrine', 'Kédougou',
    'Matam', 'Sédhiou'
  ];

  const categories = [
    { id: 'education', name: 'Éducation', icon: '🎓', color: 'bg-blue-100 text-blue-800' },
    { id: 'sante', name: 'Santé', icon: '🏥', color: 'bg-red-100 text-red-800' },
    { id: 'agriculture', name: 'Agriculture', icon: '🌾', color: 'bg-green-100 text-green-800' },
    { id: 'economie', name: 'Économie', icon: '💼', color: 'bg-purple-100 text-purple-800' },
    { id: 'climat', name: 'Climat', icon: '🌍', color: 'bg-cyan-100 text-cyan-800' },
    { id: 'transport', name: 'Transport', icon: '🚗', color: 'bg-yellow-100 text-yellow-800' }
  ];

  const datasets = [
    {
      id: 1,
      title: 'Population par région 2024',
      category: 'education',
      region: 'Dakar',
      description: 'Données démographiques détaillées par région',
      lastUpdate: '2024-12-01',
      downloads: 1250,
      format: 'CSV, JSON',
      size: '2.3 MB'
    },
    {
      id: 2,
      title: 'Centres de santé disponibles',
      category: 'sante',
      region: 'Thiès',
      description: 'Localisation et capacités des centres de santé',
      lastUpdate: '2024-11-28',
      downloads: 890,
      format: 'CSV, GeoJSON',
      size: '1.7 MB'
    },
    {
      id: 3,
      title: 'Production agricole par saison',
      category: 'agriculture',
      region: 'Tambacounda',
      description: 'Rendements agricoles par culture et région',
      lastUpdate: '2024-11-15',
      downloads: 2340,
      format: 'CSV, Excel',
      size: '4.1 MB'
    },
    {
      id: 4,
      title: 'Indicateurs économiques régionaux',
      category: 'economie',
      region: 'Dakar',
      description: 'PIB, emploi et commerce par région',
      lastUpdate: '2024-12-05',
      downloads: 1890,
      format: 'CSV, JSON',
      size: '3.2 MB'
    },
    {
      id: 5,
      title: 'Données climatiques historiques',
      category: 'climat',
      region: 'Saint-Louis',
      description: 'Température, précipitations sur 20 ans',
      lastUpdate: '2024-11-30',
      downloads: 1560,
      format: 'CSV, NetCDF',
      size: '15.7 MB'
    }
  ];

  const filteredDatasets = datasets.filter(dataset => {
    const matchesSearch = dataset.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         dataset.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRegion = selectedRegion === 'all' || dataset.region === selectedRegion;
    const matchesCategory = selectedCategory === 'all' || dataset.category === selectedCategory;
    
    return matchesSearch && matchesRegion && matchesCategory;
  });

  const getCategoryInfo = (categoryId: string) => {
    return categories.find(cat => cat.id === categoryId) || categories[0];
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-6 py-8">
        {/* En-tête */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            Explorer les données
          </h1>
          <p className="text-gray-600 max-w-3xl">
            Découvrez et téléchargez les datasets ouverts du Sénégal. 
            Utilisez les filtres pour affiner votre recherche par région, catégorie ou mot-clé.
          </p>
        </div>

        {/* Carte interactive du Sénégal (simulation) */}
        <Card className="mb-8 p-6">
          <h3 className="text-xl font-semibold mb-4 flex items-center">
            <MapPin className="w-5 h-5 mr-2 text-green-600" />
            Carte interactive du Sénégal
          </h3>
          
          <div className="bg-gradient-to-br from-green-100 to-blue-100 rounded-lg p-8 text-center">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
              {regions.slice(0, 8).map((region, index) => (
                <div 
                  key={region}
                  className={`p-3 rounded-lg cursor-pointer transition-all duration-200 ${
                    selectedRegion === region 
                      ? 'bg-gradient-to-r from-green-500 to-blue-600 text-white' 
                      : 'bg-white hover:bg-gray-50 text-gray-700'
                  }`}
                  onClick={() => setSelectedRegion(selectedRegion === region ? 'all' : region)}
                >
                  <div className="text-sm font-medium">{region}</div>
                  <div className="text-xs opacity-75">{Math.floor(Math.random() * 50) + 10} datasets</div>
                </div>
              ))}
            </div>
            <p className="text-gray-600 mt-4 text-sm">
              Cliquez sur une région pour filtrer les données disponibles
            </p>
          </div>
        </Card>

        {/* Filtres et recherche */}
        <Card className="mb-8 p-6">
          <div className="flex flex-col md:flex-row gap-4 items-end">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rechercher
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Rechercher par titre ou description..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="w-full md:w-48">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Région
              </label>
              <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                <SelectTrigger>
                  <SelectValue placeholder="Toutes les régions" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes les régions</SelectItem>
                  {regions.map(region => (
                    <SelectItem key={region} value={region}>{region}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="w-full md:w-48">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Catégorie
              </label>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Toutes les catégories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes les catégories</SelectItem>
                  {categories.map(category => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.icon} {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button variant="outline" className="whitespace-nowrap">
              <Filter className="w-4 h-4 mr-2" />
              Filtres avancés
            </Button>
          </div>
        </Card>

        {/* Résultats - Statistiques rapides */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{filteredDatasets.length}</div>
            <div className="text-sm text-gray-600">Datasets trouvés</div>
          </Card>
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">
              {filteredDatasets.reduce((sum, d) => sum + d.downloads, 0).toLocaleString()}
            </div>
            <div className="text-sm text-gray-600">Téléchargements</div>
          </Card>
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">
              {new Set(filteredDatasets.map(d => d.region)).size}
            </div>
            <div className="text-sm text-gray-600">Régions couvertes</div>
          </Card>
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-orange-600">
              {new Set(filteredDatasets.map(d => d.category)).size}
            </div>
            <div className="text-sm text-gray-600">Catégories</div>
          </Card>
        </div>

        {/* Liste des datasets */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold">
              Datasets disponibles ({filteredDatasets.length})
            </h3>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <BarChart className="w-4 h-4 mr-2" />
                Vue graphique
              </Button>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Télécharger tout
              </Button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Dataset</TableHead>
                  <TableHead>Catégorie</TableHead>
                  <TableHead>Région</TableHead>
                  <TableHead>Dernière MAJ</TableHead>
                  <TableHead>Téléchargements</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredDatasets.map((dataset) => {
                  const categoryInfo = getCategoryInfo(dataset.category);
                  return (
                    <TableRow key={dataset.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium text-gray-900">{dataset.title}</div>
                          <div className="text-sm text-gray-500">{dataset.description}</div>
                          <div className="text-xs text-gray-400 mt-1">
                            {dataset.format} • {dataset.size}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={categoryInfo.color}>
                          {categoryInfo.icon} {categoryInfo.name}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-1 text-gray-400" />
                          {dataset.region}
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-gray-600">
                        {new Date(dataset.lastUpdate).toLocaleDateString('fr-FR')}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <Download className="w-4 h-4 mr-1 text-gray-400" />
                          {dataset.downloads.toLocaleString()}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button size="sm" variant="ghost">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button size="sm" className="bg-gradient-to-r from-green-500 to-blue-600 text-white">
                            <Download className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>

          {filteredDatasets.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Database className="w-16 h-16 mx-auto" />
              </div>
              <h3 className="text-lg font-medium text-gray-600 mb-2">
                Aucun dataset trouvé
              </h3>
              <p className="text-gray-500 mb-4">
                Essayez de modifier vos critères de recherche ou filtres.
              </p>
              <Button 
                variant="outline" 
                onClick={() => {
                  setSearchTerm('');
                  setSelectedRegion('all');
                  setSelectedCategory('all');
                }}
              >
                Réinitialiser les filtres
              </Button>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}