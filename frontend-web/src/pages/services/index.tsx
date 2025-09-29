import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { useQuery } from '@tanstack/react-query';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ServiceCard } from '@/components/services/ServiceCard';
import { SearchBar, SearchFilters } from '@/components/services/SearchBar';
import { servicesService, Service } from '@/services/services.service';
import { 
  Filter, 
  Grid, 
  List, 
  MapPin, 
  Clock,
  Star,
  TrendingUp
} from 'lucide-react';

export default function ServicesPage() {
  const [searchFilters, setSearchFilters] = useState<SearchFilters>({});
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);

  const { data: servicesData, isLoading, error } = useQuery({
    queryKey: ['services', searchFilters],
    queryFn: () => servicesService.searchServices(searchFilters),
  });

  const handleSearch = (query: string, filters: SearchFilters) => {
    setSearchFilters({ ...filters, q: query });
  };

  const handleFilterChange = (filters: SearchFilters) => {
    setSearchFilters(filters);
  };

  return (
    <>
      <Head>
        <title>Services - Marketplace</title>
        <meta name="description" content="Découvrez tous les services disponibles sur Marketplace" />
      </Head>

      <div className="min-h-screen bg-background">
        <Header />

        <div className="container-custom py-8">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-4">
              Services disponibles
            </h1>
            <p className="text-muted-foreground">
              Découvrez des milliers de services de qualité près de chez vous
            </p>
          </div>

          {/* Search and Filters */}
          <div className="mb-8">
            <SearchBar 
              onSearch={handleSearch}
              initialFilters={searchFilters}
            />
          </div>

          {/* Results Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
            <div className="flex items-center space-x-4 mb-4 sm:mb-0">
              <h2 className="text-xl font-semibold">
                {servicesData?.pagination.total || 0} services trouvés
              </h2>
              {searchFilters.category && (
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">
                  {searchFilters.category}
                </span>
              )}
            </div>

            <div className="flex items-center space-x-2">
              {/* View Mode Toggle */}
              <div className="flex border border-input rounded-lg">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 ${viewMode === 'grid' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'}`}
                >
                  <Grid className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 ${viewMode === 'list' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'}`}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>

              {/* Sort Options */}
              <select className="px-3 py-2 border border-input rounded-lg bg-background text-sm">
                <option value="relevance">Pertinence</option>
                <option value="price-asc">Prix croissant</option>
                <option value="price-desc">Prix décroissant</option>
                <option value="rating">Note</option>
                <option value="distance">Distance</option>
              </select>
            </div>
          </div>

          {/* Results */}
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, index) => (
                <div key={index} className="animate-pulse">
                  <div className="bg-muted rounded-lg h-48 mb-4"></div>
                  <div className="space-y-2">
                    <div className="h-4 bg-muted rounded w-3/4"></div>
                    <div className="h-3 bg-muted rounded w-1/2"></div>
                    <div className="h-3 bg-muted rounded w-1/4"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <div className="text-destructive mb-4">
                <TrendingUp className="h-12 w-12 mx-auto mb-4" />
                <h3 className="text-lg font-semibold">Erreur de chargement</h3>
                <p className="text-muted-foreground">
                  Impossible de charger les services. Veuillez réessayer.
                </p>
              </div>
            </div>
          ) : servicesData?.services.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-muted-foreground mb-4">
                <Filter className="h-12 w-12 mx-auto mb-4" />
                <h3 className="text-lg font-semibold">Aucun service trouvé</h3>
                <p className="text-muted-foreground">
                  Essayez de modifier vos critères de recherche.
                </p>
              </div>
            </div>
          ) : (
            <div className={`grid gap-6 ${
              viewMode === 'grid' 
                ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
                : 'grid-cols-1'
            }`}>
              {servicesData?.services.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  onBook={(service) => {
                    // Navigate to booking
                    window.location.href = `/services/${service.id}`;
                  }}
                />
              ))}
            </div>
          )}

          {/* Pagination */}
          {servicesData?.pagination && servicesData.pagination.totalPages > 1 && (
            <div className="flex justify-center mt-12">
              <div className="flex items-center space-x-2">
                <button
                  disabled={servicesData.pagination.page === 1}
                  className="px-3 py-2 border border-input rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-accent"
                >
                  Précédent
                </button>
                
                {[...Array(servicesData.pagination.totalPages)].map((_, index) => (
                  <button
                    key={index}
                    className={`px-3 py-2 border rounded-lg ${
                      servicesData.pagination.page === index + 1
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'border-input hover:bg-accent'
                    }`}
                  >
                    {index + 1}
                  </button>
                ))}
                
                <button
                  disabled={servicesData.pagination.page === servicesData.pagination.totalPages}
                  className="px-3 py-2 border border-input rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-accent"
                >
                  Suivant
                </button>
              </div>
            </div>
          )}
        </div>

        <Footer />
      </div>
    </>
  );
}

