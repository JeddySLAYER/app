import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useQuery } from '@tanstack/react-query';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ServiceCard } from '@/components/services/ServiceCard';
import { SearchBar } from '@/components/services/SearchBar';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { servicesService, Service } from '@/services/services.service';
import { 
  Star, 
  Users, 
  Shield, 
  Clock, 
  ArrowRight,
  CheckCircle,
  TrendingUp,
  Heart
} from 'lucide-react';

export default function HomePage() {
  const router = useRouter();
  const [featuredServices, setFeaturedServices] = useState<Service[]>([]);

  // Fetch featured services
  const { data: servicesData, isLoading } = useQuery({
    queryKey: ['services', 'featured'],
    queryFn: () => servicesService.searchServices({ perPage: 6 }),
  });

  useEffect(() => {
    if (servicesData?.services) {
      setFeaturedServices(servicesData.services);
    }
  }, [servicesData]);

  const handleSearch = (query: string, filters: any) => {
    const searchParams = new URLSearchParams();
    if (query) searchParams.set('q', query);
    if (filters.category && filters.category !== 'Tous') {
      searchParams.set('category', filters.category);
    }
    if (filters.location) searchParams.set('location', filters.location);
    router.push(`/services?${searchParams.toString()}`);
  };

  const features = [
    {
      icon: <Shield className="h-6 w-6" />,
      title: 'Sécurisé',
      description: 'Paiements sécurisés et protection des données',
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: 'Rapide',
      description: 'Trouvez et réservez en quelques clics',
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: 'Fiable',
      description: 'Prestataires vérifiés et notés',
    },
  ];

  const stats = [
    { label: 'Services disponibles', value: '500+' },
    { label: 'Prestataires actifs', value: '200+' },
    { label: 'Clients satisfaits', value: '1000+' },
    { label: 'Réservations', value: '5000+' },
  ];

  return (
    <>
      <Head>
        <title>Marketplace - Trouvez les meilleurs services</title>
        <meta name="description" content="Plateforme de services qui connecte les clients aux meilleurs prestataires" />
      </Head>

      <div className="min-h-screen bg-background">
        <Header />

        {/* Hero Section */}
        <section className="relative py-20 bg-gradient-to-br from-primary/5 to-primary/10">
          <div className="container-custom">
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
                Trouvez les{' '}
                <span className="text-primary">meilleurs services</span>
                <br />
                près de chez vous
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Connectez-vous avec des prestataires qualifiés pour tous vos besoins : 
                plomberie, électricité, nettoyage, jardinage et bien plus encore.
              </p>
              
              {/* Search Bar */}
              <div className="mb-12">
                <SearchBar onSearch={handleSearch} />
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20">
          <div className="container-custom">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Pourquoi choisir Marketplace ?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Une plateforme pensée pour simplifier votre recherche de services
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <Card key={index} className="text-center p-6 hover:shadow-medium transition-shadow">
                  <CardContent className="p-0">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4 text-primary">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Services */}
        <section className="py-20 bg-muted/30">
          <div className="container-custom">
            <div className="flex justify-between items-center mb-12">
              <div>
                <h2 className="text-3xl font-bold mb-4">Services populaires</h2>
                <p className="text-muted-foreground">
                  Découvrez les services les plus demandés
                </p>
              </div>
              <Button variant="outline" asChild>
                <Link href="/services">
                  Voir tous les services
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, index) => (
                  <Card key={index} className="animate-pulse">
                    <div className="aspect-video bg-muted rounded-t-lg"></div>
                    <CardContent className="p-4">
                      <div className="h-4 bg-muted rounded mb-2"></div>
                      <div className="h-3 bg-muted rounded mb-4"></div>
                      <div className="h-3 bg-muted rounded w-1/2"></div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredServices.map((service) => (
                  <ServiceCard
                    key={service.id}
                    service={service}
                    onBook={(service) => router.push(`/services/${service.id}`)}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container-custom">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold mb-4">
                Prêt à commencer ?
              </h2>
              <p className="text-muted-foreground mb-8">
                Rejoignez des milliers de clients et prestataires qui font confiance à Marketplace
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild>
                  <Link href="/auth/register">
                    Commencer maintenant
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/services">
                    Explorer les services
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}

