import { Check } from 'lucide-react';

const WhyChooseUs = () => {
  const benefits = [
    'Fast 30-Hour Turnaround – Get your clothes back in record time.',
    'Free Pick-Up & Delivery – We come to you, wherever you are.',
    'Eco-Friendly Detergents – Safe for your skin and the environment.',
    'Affordable & Transparent Pricing – No hidden fees.',
    'Trusted by Families & Businesses – Consistent results every time.',
  ];

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Why Customers Trust Us
          </h2>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="flex items-start gap-4 p-4 rounded-lg hover:bg-muted transition-colors animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center mt-1">
                <Check className="w-5 h-5 text-primary" />
              </div>
              <p className="text-base sm:text-lg text-foreground flex-1">{benefit}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
