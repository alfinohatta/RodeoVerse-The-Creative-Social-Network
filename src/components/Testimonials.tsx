import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';

const testimonials = [
  {
    name: 'Alex Johnson',
    title: '3D Artist',
    avatar: 'https://placehold.co/100x100.png',
    aiHint: 'artist portrait',
    quote: "RodeoVerse's real-time rendering engine has completely transformed my workflow. The ability to mint complex 3D scenes directly as NFTs is unparalleled. It's not just a gallery; it's my own virtual studio.",
  },
  {
    name: 'Samantha Lee',
    title: 'VR Sculptor',
    avatar: 'https://placehold.co/100x100.png',
    aiHint: 'photographer portrait',
    quote: "The token-gated communities are a brilliant feature. I've been able to build an exclusive space for my collectors, offering them first looks and tutorials. The sense of community is unlike any other platform.",
  },
  {
    name: 'David Chen',
    title: 'Generative Artist',
    avatar: 'https://placehold.co/100x100.png',
    aiHint: 'designer portrait',
    quote: "Finally, a platform that understands the needs of generative artists. With RodeoVerse, I can showcase my interactive pieces natively without having to compromise on performance. The decentralized identity aspect is the cherry on top.",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">What Creators Are Saying</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Real stories from our vibrant community.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="shadow-md">
              <CardContent className="pt-6">
                <blockquote className="text-lg text-foreground/80">
                  <p>"{testimonial.quote}"</p>
                </blockquote>
                <div className="mt-6 flex items-center">
                  <Avatar>
                    <AvatarImage src={testimonial.avatar} alt={testimonial.name} data-ai-hint={testimonial.aiHint} />
                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="ml-4">
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
