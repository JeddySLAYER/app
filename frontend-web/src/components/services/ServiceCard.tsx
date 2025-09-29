import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Service } from '@/services/services.service';
import { Card, CardContent, CardFooter } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { 
  Star, 
  MapPin, 
  Clock, 
  Euro,
  User,
  CheckCircle
} from 'lucide-react';

interface ServiceCardProps {
  service: Service;
  onBook?: (service: Service) => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, onBook }) => {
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

  return (
    <Card className="group hover:shadow-medium transition-all duration-300 hover:-translate-y-1">
      <div className="relative">
        {service.photos && service.photos.length > 0 ? (
          <div className="aspect-video relative overflow-hidden rounded-t-lg">
            <Image
              src={service.photos[0]}
              alt={service.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        ) : (
          <div className="aspect-video bg-muted rounded-t-lg flex items-center justify-center">
            <div className="text-muted-foreground text-4xl">🔧</div>
          </div>
        )}
        
        {/* Category Badge */}
        <div className="absolute top-3 left-3">
          <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
            {service.category}
          </span>
        </div>

        {/* Verified Badge */}
        {service.provider.profile?.verified && (
          <div className="absolute top-3 right-3">
            <CheckCircle className="h-5 w-5 text-green-500 bg-white rounded-full" />
          </div>
        )}
      </div>

      <CardContent className="p-4">
        <div className="space-y-3">
          {/* Title */}
          <h3 className="font-semibold text-lg line-clamp-2 group-hover:text-primary transition-colors">
            {service.title}
          </h3>

          {/* Description */}
          <p className="text-sm text-muted-foreground line-clamp-2">
            {service.description}
          </p>

          {/* Provider Info */}
          <div className="flex items-center space-x-2">
            <User className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">{service.provider.name}</span>
            {service.provider.profile?.location && (
              <>
                <span className="text-muted-foreground">•</span>
                <div className="flex items-center space-x-1">
                  <MapPin className="h-3 w-3 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">
                    {service.provider.profile.location.city}
                  </span>
                </div>
              </>
            )}
          </div>

          {/* Price and Duration */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-1">
              <Euro className="h-4 w-4 text-primary" />
              <span className="font-semibold text-primary">
                {formatPrice(service.priceMin, service.priceMax)}
              </span>
            </div>
            {service.duration && (
              <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>{formatDuration(service.duration)}</span>
              </div>
            )}
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <div className="flex w-full space-x-2">
          <Button variant="outline" asChild className="flex-1">
            <Link href={`/services/${service.id}`}>
              Voir détails
            </Link>
          </Button>
          {onBook && (
            <Button onClick={() => onBook(service)} className="flex-1">
              Réserver
            </Button>
          )}
        </div>
      </CardFooter>
    </Card>
  );
};

