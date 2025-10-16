import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Shirt, Sparkles, ShieldCheck, Truck } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Shirt,
      title: 'Washing & Folding',
      description: 'Gentle wash, perfect drying, and neatly folded delivery for all your daily wear.',
    },
    {
      icon: Sparkles,
      title: 'Dry Cleaning',
      description: 'Expert treatment for suits, gowns, uniforms, and other delicate materials.',
    },
    {
      icon: ShieldCheck,
      title: 'Leather Cleaning',
      description: 'Professional cleaning and conditioning to keep your leather items soft and shiny.',
    },
    {
      icon: Truck,
      title: 'Pick-Up & Delivery',
      description: 'We come to your home or office — saving you time and stress.',
    },
  ];

  return (
    <section id="services" className="py-16 md:py-24 bg-muted">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our Laundry & Cleaning Services
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="bg-card border-border hover:shadow-glow transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {service.description}
                </p>
                <Button
                  size="sm"
                  asChild
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  <a href="https://wa.me/2348062891401" target="_blank" rel="noopener noreferrer">
                    Book Now
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
