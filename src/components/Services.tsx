import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Gem, ShieldCheck, Users, Zap } from 'lucide-react';
import { ServiceThreeScene } from './ServiceThreeScene';

const services = [
  {
    icon: <Gem className="h-10 w-10 text-primary" />,
    title: 'Digital Asset Minting',
    description: 'Turn your creations into unique, verifiable digital assets on the blockchain. Secure your ownership and unlock new revenue streams.',
    geometry: 'Torus',
  },
  {
    icon: <Users className="h-10 w-10 text-primary" />,
    title: 'Community Building',
    description: 'Create and manage your own dedicated communities. We provide the tools for token-gating, governance, and engagement.',
    geometry: 'Sphere',
  },
  {
    icon: <Zap className="h-10 w-10 text-primary" />,
    title: 'Interactive Showcases',
    description: 'Display your work in stunning, interactive 3D galleries. Our platform supports a wide range of formats for a truly immersive experience.',
    geometry: 'Cone',
  },
  {
    icon: <ShieldCheck className="h-10 w-10 text-primary" />,
    title: 'Decentralized Identity',
    description: 'Own your digital identity. We empower users with self-sovereign identity solutions, ensuring privacy and control over personal data.',
    geometry: 'Box',
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 lg:py-32 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">Our Services</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Tools and features designed to empower your creativity.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <Card key={service.title} className="text-center shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
              <CardHeader className="items-center">
                <div className="p-4 h-28 w-28">
                  <ServiceThreeScene geometry={service.geometry as any} />
                </div>
                <CardTitle className="mt-4 text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}