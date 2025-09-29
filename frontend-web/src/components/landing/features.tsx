import { 
  Search, 
  Clock, 
  Shield, 
  Star, 
  MessageCircle, 
  CreditCard,
  MapPin,
  CheckCircle
} from 'lucide-react';

const features = [
  {
    icon: Search,
    title: 'Easy Discovery',
    description: 'Find the perfect service provider with our smart search and filtering system.',
  },
  {
    icon: Clock,
    title: 'Instant Booking',
    description: 'Book services in real-time with our streamlined booking process.',
  },
  {
    icon: Shield,
    title: 'Verified Providers',
    description: 'All service providers are background-checked and verified for your safety.',
  },
  {
    icon: Star,
    title: 'Quality Guaranteed',
    description: 'Rate and review services to help maintain high quality standards.',
  },
  {
    icon: MessageCircle,
    title: 'Real-time Chat',
    description: 'Communicate directly with providers through our integrated chat system.',
  },
  {
    icon: CreditCard,
    title: 'Secure Payments',
    description: 'Pay safely with our secure payment system and escrow protection.',
  },
  {
    icon: MapPin,
    title: 'Location-based',
    description: 'Find providers in your area with our location-based matching.',
  },
  {
    icon: CheckCircle,
    title: 'Satisfaction Guaranteed',
    description: 'We ensure your satisfaction with our quality guarantee policy.',
  },
];

export function Features() {
  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Why Choose Our Platform?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            We make it easy to find, book, and pay for local services with confidence and convenience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-6 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-600 hover:shadow-lg transition-all duration-300 bg-white dark:bg-gray-800"
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="p-3 rounded-lg bg-primary-100 dark:bg-primary-900 group-hover:bg-primary-200 dark:group-hover:bg-primary-800 transition-colors">
                  <feature.icon className="h-6 w-6 text-primary-600 dark:text-primary-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

