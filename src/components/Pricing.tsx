import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';

const tiers = [
  {
    name: 'Explorer',
    price: 'Free',
    features: [
      'Browse and join communities',
      'Customize your personal space',
      '1GB of asset storage',
      'Connect with other creators',
    ],
    cta: 'Start Exploring',
    popular: false,
  },
  {
    name: 'Creator',
    price: '$12',
    priceSuffix: '/ month',
    features: [
      'All Explorer features, plus:',
      'Mint your work as digital assets',
      'Curate private galleries',
      '50GB of high-speed storage',
      'Access detailed work analytics',
    ],
    cta: 'Become a Creator',
    popular: true,
  },
  {
    name: 'Visionary',
    price: '$49',
    priceSuffix: '/ month',
    features: [
      'All Creator features, plus:',
      'Launch and manage your own communities',
      'Unlimited asset storage',
      'Full API access for custom integrations',
      'Dedicated priority support',
    ],
    cta: 'Go Visionary',
    popular: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-20 lg:py-32 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">Pricing Plans</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Choose the perfect plan to fuel your creative journey.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {tiers.map((tier) => (
            <Card key={tier.name} className={`flex flex-col shadow-md hover:shadow-xl transition-all duration-300 ${tier.popular ? 'border-primary border-2' : ''}`}>
              <CardHeader className="relative">
                {tier.popular && <div className="absolute top-0 right-4 -mt-4 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">POPULAR</div>}
                <CardTitle className="text-2xl">{tier.name}</CardTitle>
                <CardDescription>
                  <span className="text-4xl font-bold text-foreground">{tier.price}</span>
                  {tier.priceSuffix && <span className="text-muted-foreground">{tier.priceSuffix}</span>}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start">
                      <Check className="h-5 w-5 text-green-500 mr-2 shrink-0 mt-1" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant={tier.popular ? 'default' : 'outline'}>
                  {tier.cta}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
