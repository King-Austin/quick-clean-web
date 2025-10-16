import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Droplets, Shirt, Building2, Calendar, ShoppingBag, Sofa, BedDouble, Baby, Wind } from 'lucide-react';

const Pricing = () => {
  const pricingData = [
    { icon: Shirt, item: 'Shirt', price: 300 },
    { icon: Shirt, item: 'Top', price: 300 },
    { icon: Shirt, item: 'Trouser', price: 300 },
    { icon: Shirt, item: 'Polo', price: 300 },
    { icon: Shirt, item: 'T-Shirt', price: 300 },
    { icon: Shirt, item: 'Jean Trouser', price: 400 },
    { icon: Shirt, item: 'Jean Jacket', price: 400 },
    { icon: Building2, item: 'Suits (Jacket)', price: 500 },
    { icon: Building2, item: 'Suits Complete', price: 1000 },
    { icon: Shirt, item: 'Small Gown', price: 400 },
    { icon: Shirt, item: 'Big Gown', price: 400 },
    { icon: Shirt, item: 'Skirts', price: 400 },
    { icon: Shirt, item: 'Leggings', price: 400 },
    { icon: Shirt, item: 'Wrapper', price: 400 },
    { icon: Shirt, item: 'Scarf', price: 300 },
    { icon: ShoppingBag, item: 'Small Bags', price: 1000 },
    { icon: ShoppingBag, item: 'Big Bags', price: 1500 },
    { icon: Sofa, item: 'Floor Mat', price: 500 },
    { icon: Sofa, item: 'Curtain', price: 1000 },
    { icon: BedDouble, item: 'Blanket', price: 1000 },
    { icon: BedDouble, item: 'Bedsheets', price: 1500 },
    { icon: BedDouble, item: 'Duvet (Without Bedsheet)', price: 1500 },
    { icon: BedDouble, item: 'Duvet Complete', price: 2000 },
    { icon: Shirt, item: 'Native Up & Down', price: 400 },
    { icon: Shirt, item: 'Joggers', price: 300 },
    { icon: Shirt, item: 'Singlet', price: 300 },
    { icon: Shirt, item: 'Short Wears / Knickers', price: 300 },
    { icon: BedDouble, item: 'Pillow Case', price: 300 },
    { icon: Baby, item: 'Children Clothes', price: 250 },
    { icon: Shirt, item: 'Socks', price: 250 },
    { icon: Wind, item: 'Big Towel (White)', price: 700 },
    { icon: Wind, item: 'Big Towel (Coloured)', price: 500 },
    { icon: Wind, item: 'Small Towel', price: 400 },
  ];

  return (
    <section id="pricing" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            🧺 Detailed Price Table
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground mb-2">
            Itemized List - Clear & Transparent Pricing
          </p>
        </div>

        {/* Price Table */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="overflow-x-auto rounded-lg border border-border shadow-lg">
            <table className="w-full">
              <thead>
                <tr className="bg-primary text-primary-foreground">
                  <th className="text-left py-4 px-6 text-lg font-semibold">Item</th>
                  <th className="text-right py-4 px-6 text-lg font-semibold">Price (₦)</th>
                </tr>
              </thead>
              <tbody>
                {pricingData.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <tr
                      key={index}
                      className={`transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
                        index % 2 === 0 ? 'bg-background' : 'bg-primary/5'
                      }`}
                    >
                      <td className="py-4 px-6 flex items-center gap-3">
                        <Icon className="w-5 h-5 text-primary flex-shrink-0" />
                        <span className="font-medium text-foreground">{item.item}</span>
                      </td>
                      <td className="py-4 px-6 text-right font-semibold text-primary">
                        ₦{item.price.toLocaleString()}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          
          {/* Discount Notice */}
          <p className="text-center mt-6 text-lg font-medium text-primary animate-fade-in">
            🎉 Enjoy 10% discount on all services this month!
          </p>
        </div>

        {/* Monthly Subscription - Highlighted */}
        <div className="max-w-3xl mx-auto">
          <Card className="bg-gradient-to-br from-primary/5 via-background to-primary/10 border-2 border-primary shadow-[0_0_30px_rgba(76,175,80,0.2)] hover:shadow-[0_0_50px_rgba(76,175,80,0.4)] transition-all duration-300 animate-fade-in overflow-hidden">
            <div className="absolute top-0 right-0 bg-primary text-primary-foreground px-6 py-2 rounded-bl-lg font-bold text-sm">
              BEST VALUE
            </div>
            <CardHeader className="text-center pb-6 pt-8">
              <div className="w-24 h-24 mx-auto mb-6 bg-primary/20 rounded-full flex items-center justify-center ring-4 ring-primary/30">
                <Calendar className="w-12 h-12 text-primary" />
              </div>
              <CardTitle className="text-3xl md:text-4xl mb-3">Monthly Subscription</CardTitle>
              <div className="text-5xl md:text-6xl font-bold text-primary mb-3">₦5,000</div>
              <p className="text-sm text-muted-foreground">per month</p>
              <CardDescription className="text-lg mt-2">Keep your clothes fresh all month long with our premium service.</CardDescription>
            </CardHeader>
            <CardContent className="text-center px-6 pb-8">
              <div className="grid md:grid-cols-3 gap-4 mb-8">
                <div className="bg-background/50 backdrop-blur rounded-lg p-4 border border-primary/20">
                  <span className="text-3xl mb-2 block">🧺</span>
                  <p className="font-semibold text-foreground mb-1">28 Clothes</p>
                  <p className="text-sm text-muted-foreground">7 per week</p>
                </div>
                <div className="bg-background/50 backdrop-blur rounded-lg p-4 border border-primary/20">
                  <span className="text-3xl mb-2 block">✨</span>
                  <p className="font-semibold text-foreground mb-1">Full Service</p>
                  <p className="text-sm text-muted-foreground">Wash, Dry & Fold</p>
                </div>
                <div className="bg-background/50 backdrop-blur rounded-lg p-4 border border-primary/20">
                  <span className="text-3xl mb-2 block">🚚</span>
                  <p className="font-semibold text-foreground mb-1">Free Delivery</p>
                  <p className="text-sm text-muted-foreground">Pick-up & Drop-off</p>
                </div>
              </div>
              <Button
                size="lg"
                className="w-full md:w-auto px-16 py-6 bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg shadow-lg hover:shadow-xl transition-all"
                asChild
              >
                <a href="https://paystack.com/pay/quickandclean5000" target="_blank" rel="noopener noreferrer">
                  Subscribe Now →
                </a>
              </Button>
              <p className="text-xs text-muted-foreground mt-4">Cancel anytime • No hidden fees</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
