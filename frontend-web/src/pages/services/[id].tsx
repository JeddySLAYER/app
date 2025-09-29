import React, { useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { useQuery } from '@tanstack/react-query';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { servicesService, Service } from '@/services/services.service';
import { 
  Star, 
  MapPin, 
  Clock, 
  Euro, 
  User, 
  CheckCircle,
  MessageCircle,
  Calendar,
  Shield,
  Award
} from 'lucide-react';

export default function ServiceDetailPage() {
  const router = useRouter();
  const { id } = router.query;
  const [showBookingModal, setShowBookingModal] = useState(false);

  const { data: service, isLoading, error } = useQuery({
    queryKey: ['service', id],
    queryFn: () => servicesService.getService(id as string),
    enabled: !!id,
  });

  const formatPrice = (min: number, max: number) => {
    if (min === max) return `${min}€`;
    return `${min}€ - ${max}€`;
  };

  const formatDuration = (duration?: number) => {
    if (!duration) return null;
    const hours = Math.floor(duration / 60);
    const minutes = duration % 60;
    if (hours > 0) {
      return minutes > 0 ? `${hours}h ${minutes}min` : `${hours}h`;
    }
    return `${minutes}min`;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container-custom py-8">
          <div className="animate-pulse">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="bg-muted rounded-lg h-96 mb-6"></div>
                <div className="space-y-4">
                  <div className="h-8 bg-muted rounded w-3/4"></div>
                  <div className="h-4 bg-muted rounded w-1/2"></div>
                  <div className="h-4 bg-muted rounded w-2/3"></div>
                </div>
              </div>
              <div>
                <div className="bg-muted rounded-lg h-64"></div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !service) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container-custom py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">
              Service non trouvé
            </h1>
            <p className="text-muted-foreground mb-8">
              Le service que vous recherchez n'existe pas ou a été supprimé.
            </p>
            <Button onClick={() => router.push('/services')}>
              Voir tous les services
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>{service.title} - Marketplace</title>
        <meta name="description" content={service.description} />
      </Head>

      <div className="min-h-screen bg-background">
        <Header />

        <div className="container-custom py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Service Images */}
              <div className="mb-6">
                {service.photos && service.photos.length > 0 ? (
                  <div className="aspect-video relative overflow-hidden rounded-lg">
                    <img
                      src={service.photos[0]}
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                    <div className="text-muted-foreground text-6xl">🔧</div>
                  </div>
                )}
              </div>

              {/* Service Details */}
              <div className="space-y-6">
                <div>
                  <h1 className="text-3xl font-bold text-foreground mb-2">
                    {service.title}
                  </h1>
                  <div className="flex items-center space-x-4 text-muted-foreground">
                    <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">
                      {service.category}
                    </span>
                    {service.provider.profile?.verified && (
                      <div className="flex items-center space-x-1">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span className="text-sm">Vérifié</span>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <h2 className="text-xl font-semibold mb-3">Description</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Service Features */}
                <div>
                  <h2 className="text-xl font-semibold mb-3">Détails du service</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-3">
                      <Euro className="h-5 w-5 text-primary" />
                      <span className="font-medium">Prix :</span>
                      <span className="text-primary font-semibold">
                        {formatPrice(service.priceMin, service.priceMax)}
                      </span>
                    </div>
                    {service.duration && (
                      <div className="flex items-center space-x-3">
                        <Clock className="h-5 w-5 text-primary" />
                        <span className="font-medium">Durée :</span>
                        <span>{formatDuration(service.duration)}</span>
                      </div>
                    )}
                    {service.provider.profile?.location && (
                      <div className="flex items-center space-x-3">
                        <MapPin className="h-5 w-5 text-primary" />
                        <span className="font-medium">Localisation :</span>
                        <span>{service.provider.profile.location.city}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Provider Info */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <User className="h-5 w-5" />
                      <span>À propos du prestataire</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                        <User className="h-6 w-6 text-primary-foreground" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg">{service.provider.name}</h3>
                        {service.provider.profile?.bio && (
                          <p className="text-muted-foreground mt-1">
                            {service.provider.profile.bio}
                          </p>
                        )}
                        {service.provider.profile?.skills && (
                          <div className="flex flex-wrap gap-2 mt-3">
                            {service.provider.profile.skills.map((skill, index) => (
                              <span
                                key={index}
                                className="bg-accent text-accent-foreground px-2 py-1 rounded text-sm"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Booking Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Calendar className="h-5 w-5" />
                    <span>Réserver ce service</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">
                      {formatPrice(service.priceMin, service.priceMax)}
                    </div>
                    {service.duration && (
                      <div className="text-muted-foreground">
                        Durée estimée : {formatDuration(service.duration)}
                      </div>
                    )}
                  </div>

                  <Button 
                    className="w-full" 
                    onClick={() => setShowBookingModal(true)}
                  >
                    Réserver maintenant
                  </Button>

                  <Button variant="outline" className="w-full">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Contacter le prestataire
                  </Button>
                </CardContent>
              </Card>

              {/* Trust Indicators */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Shield className="h-5 w-5" />
                    <span>Garanties</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span className="text-sm">Prestataire vérifié</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Award className="h-5 w-5 text-green-500" />
                    <span className="text-sm">Paiement sécurisé</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Shield className="h-5 w-5 text-green-500" />
                    <span className="text-sm">Garantie satisfaction</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
}

