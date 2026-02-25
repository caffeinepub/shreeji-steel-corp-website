import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function ProductsSection() {
  const products = [
    {
      title: 'Steel Beams',
      description: 'High-strength structural steel beams for construction and industrial applications. Available in various sizes and specifications.',
      image: '/assets/generated/product-steel-beams.dim_800x600.png',
    },
    {
      title: 'Steel Plates',
      description: 'Premium quality steel plates suitable for heavy-duty applications. Customizable thickness and dimensions.',
      image: '/assets/generated/product-steel-plates.dim_800x600.png',
    },
    {
      title: 'Steel Pipes',
      description: 'Durable steel pipes for plumbing, construction, and industrial use. Wide range of diameters and grades available.',
      image: '/assets/generated/product-steel-pipes.dim_800x600.png',
    },
  ];

  return (
    <section id="products" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Our Products</h2>
          <p className="text-lg text-muted-foreground">
            Explore our comprehensive range of premium steel products designed to meet the highest industry standards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <Card key={index} className="overflow-hidden border-border hover:border-primary transition-all hover:shadow-lg group">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-xl">{product.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground">
                  {product.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
