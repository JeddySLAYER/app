import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { Search, Filter, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

interface SearchBarProps {
  onSearch?: (query: string, filters: SearchFilters) => void;
  initialQuery?: string;
  initialFilters?: SearchFilters;
}

export interface SearchFilters {
  category?: string;
  location?: string;
  priceMin?: number;
  priceMax?: number;
  radius?: number;
}

const categories = [
  'Tous',
  'Plumbing',
  'Electrical',
  'Cleaning',
  'Gardening',
  'Painting',
  'Carpentry',
  'HVAC',
  'Security',
  'IT Support',
  'Tutoring',
];

export const SearchBar: React.FC<SearchBarProps> = ({
  onSearch,
  initialQuery = '',
  initialFilters = {},
}) => {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [filters, setFilters] = useState<SearchFilters>(initialFilters);
  const [showFilters, setShowFilters] = useState(false);

  const handleSearch = () => {
    if (onSearch) {
      onSearch(query, filters);
    } else {
      // Navigate to search results
      const searchParams = new URLSearchParams();
      if (query) searchParams.set('q', query);
      if (filters.category && filters.category !== 'Tous') {
        searchParams.set('category', filters.category);
      }
      if (filters.location) searchParams.set('location', filters.location);
      if (filters.priceMin) searchParams.set('priceMin', filters.priceMin.toString());
      if (filters.priceMax) searchParams.set('priceMax', filters.priceMax.toString());
      if (filters.radius) searchParams.set('radius', filters.radius.toString());

      router.push(`/services?${searchParams.toString()}`);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Main Search */}
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Rechercher des services..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyPress={handleKeyPress}
            className="pl-10"
          />
        </div>
        <Button onClick={handleSearch} className="sm:w-auto">
          Rechercher
        </Button>
        <Button
          variant="outline"
          onClick={() => setShowFilters(!showFilters)}
          className="sm:w-auto"
        >
          <Filter className="h-4 w-4 mr-2" />
          Filtres
        </Button>
      </div>

      {/* Advanced Filters */}
      {showFilters && (
        <div className="mt-4 p-4 bg-muted/50 rounded-lg space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Category */}
            <div>
              <label className="text-sm font-medium mb-2 block">Catégorie</label>
              <select
                value={filters.category || 'Tous'}
                onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                className="w-full p-2 border border-input rounded-md bg-background text-sm"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Location */}
            <div>
              <label className="text-sm font-medium mb-2 block">Localisation</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Ville, région..."
                  value={filters.location || ''}
                  onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Price Range */}
            <div>
              <label className="text-sm font-medium mb-2 block">Prix min</label>
              <Input
                type="number"
                placeholder="0"
                value={filters.priceMin || ''}
                onChange={(e) => setFilters({ ...filters, priceMin: Number(e.target.value) || undefined })}
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Prix max</label>
              <Input
                type="number"
                placeholder="1000"
                value={filters.priceMax || ''}
                onChange={(e) => setFilters({ ...filters, priceMax: Number(e.target.value) || undefined })}
              />
            </div>
          </div>

          {/* Filter Actions */}
          <div className="flex justify-end space-x-2">
            <Button
              variant="outline"
              onClick={() => {
                setFilters({});
                setQuery('');
              }}
            >
              Effacer
            </Button>
            <Button onClick={handleSearch}>
              Appliquer les filtres
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

