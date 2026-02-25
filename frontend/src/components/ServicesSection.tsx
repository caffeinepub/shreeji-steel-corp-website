import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Factory, ShieldCheck, Truck, Wrench } from 'lucide-react';

export default function ServicesSection() {
  const services = [
    {
      icon: Factory,
      title: 'Manufacturing Excellence',
      description: 'State-of-the-art manufacturing facilities equipped with modern technology to produce high-quality steel products.',
      image: '/assets/generated/service-manufacturing.dim_600x400.png',
    },
    {
      icon: ShieldCheck,
      title: 'Quality Control',
      description: 'Rigorous quality testing and certification processes ensuring every product meets international standards.',
      image: '/assets/generated/service-quality.dim_600x400.png',
    },
    {
      icon: Truck,
      title: 'Timely Delivery',
      description: 'Efficient logistics and supply chain management ensuring on-time delivery to your location.',
      image: null,
    },
    {
      icon: Wrench,
      title: 'Custom Solutions',
      description: 'Tailored steel products and fabrication services to meet your specific project requirements.',
      image: null,
    },
  ];

  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Our Services</h2>
          <p className="text-lg text-muted-foreground">
            Comprehensive steel solutions backed by decades of expertise and commitment to excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card key={index} className="border-border hover:border-primary transition-all hover:shadow-lg overflow-hidden">
                {service.image && (
                  <div className="aspect-[3/2] overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
