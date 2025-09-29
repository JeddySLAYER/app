import { Search, MessageCircle, CheckCircle, Star } from 'lucide-react';

const steps = [
  {
    step: 1,
    icon: Search,
    title: 'Search & Browse',
    description: 'Find the perfect service provider by browsing our extensive directory or using our smart search.',
    color: 'bg-blue-500',
  },
  {
    step: 2,
    icon: MessageCircle,
    title: 'Book & Chat',
    description: 'Book your service and communicate directly with the provider through our secure chat system.',
    color: 'bg-green-500',
  },
  {
    step: 3,
    icon: CheckCircle,
    title: 'Get Service Done',
    description: 'Your service provider completes the work according to your specifications and timeline.',
    color: 'bg-purple-500',
  },
  {
    step: 4,
    icon: Star,
    title: 'Rate & Review',
    description: 'Share your experience and help others make informed decisions with honest reviews.',
    color: 'bg-yellow-500',
  },
];

export function HowItWorks() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Getting the service you need is simple and straightforward with our platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connection Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-1/2 w-full h-0.5 bg-gray-300 dark:bg-gray-600 transform translate-x-8"></div>
              )}

              <div className="relative z-10 text-center">
                {/* Step Number */}
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${step.color} text-white font-bold text-xl mb-6`}>
                  {step.step}
                </div>

                {/* Icon */}
                <div className="mb-4">
                  <step.icon className="h-8 w-8 text-gray-600 dark:text-gray-300 mx-auto" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex flex-col sm:flex-row gap-4">
            <button className="btn btn-primary btn-lg">
              Start Your First Booking
            </button>
            <button className="btn btn-outline btn-lg">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

