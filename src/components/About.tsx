import storefrontImage from '@/assets/storefront.png';

const About = () => {
  return (
    <section id="about" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            About Quick & Clean Laundry Services
          </h2>
          <p className="text-lg sm:text-xl text-primary font-medium">
            Because your clothes deserve the best care.
          </p>
        </div>
        
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 items-center">
          {/* Image on the left */}
          <div className="order-2 md:order-1 flex justify-center">
            <img 
              src={storefrontImage} 
              alt="Quick & Clean Laundry Services storefront with modern signage and glass entrance" 
              className="rounded-lg shadow-lg w-full max-w-md h-auto object-cover hover:shadow-xl transition-shadow duration-300"
            />
          </div>
          
          {/* Text on the right */}
          <div className="order-1 md:order-2 space-y-6 text-base sm:text-lg text-muted-foreground leading-relaxed">
            <p>
              At <span className="font-semibold text-primary">Quick & Clean Laundry Services</span>, we take pride in keeping your clothes spotless, fresh, and perfectly folded. From everyday wear to delicate fabrics and leathers, we handle every garment with care and professionalism.
            </p>
            <p>
              We offer convenient pick-up and delivery, ensuring your laundry experience is fast, smooth, and stress-free. With our skilled staff and modern cleaning technology, your clothes are in safe hands.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
