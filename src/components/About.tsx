import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AboutThreeScene } from './AboutThreeScene';
import Image from 'next/image';

export function About() {
  return (
    <section id="about" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">About RodeoVerse</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Discover the heart of our creative universe.
          </p>
        </div>
        <div className="space-y-12">
          <Card className="overflow-hidden shadow-lg">
            <div className="grid md:grid-cols-2">
              <div className="p-8 md:p-12">
                <CardHeader>
                  <CardTitle className="text-3xl text-primary">Our Mission</CardTitle>
                </CardHeader>
                <CardContent className="text-base text-foreground/80 space-y-4">
                  <p>
                    At RodeoVerse, we're dedicated to building a vibrant, decentralized social platform where creators can truly own their content and community. We believe in empowering artists, designers, developers, and storytellers by providing them with the tools and stage they need to shine.
                  </p>
                  <p>
                    Our mission is to break down the barriers of traditional social media, fostering a culture of collaboration, innovation, and authentic expression. We're not just building a network; we're cultivating a digital renaissance.
                  </p>
                </CardContent>
              </div>
              <div className="relative h-64 md:h-auto bg-card">
                <AboutThreeScene />
              </div>
            </div>
          </Card>
          <Card className="overflow-hidden shadow-lg">
            <div className="grid md:grid-cols-2">
              <div className="relative h-64 md:h-auto bg-card order-last md:order-first">
                <Image
                  src="https://placehold.co/800x600.png"
                  alt="Our Story"
                  layout="fill"
                  objectFit="cover"
                  data-ai-hint="team collaboration"
                />
              </div>
              <div className="p-8 md:p-12">
                <CardHeader>
                  <CardTitle className="text-3xl text-primary">Our Story</CardTitle>
                </CardHeader>
                <CardContent className="text-base text-foreground/80 space-y-4">
                  <p>
                    RodeoVerse was born from a shared frustration with the limitations of existing creative platforms. A group of artists, developers, and dreamers came together with a single question: What if we could build a space that truly belongs to its creators?
                  </p>
                  <p>
                    From late-night coding sessions to passionate debates about the future of art, we poured our hearts into creating a universe where technology serves creativity, not the other way around. RodeoVerse is the result of that journey—a testament to the power of community and the endless possibilities of the digital frontier.
                  </p>
                </CardContent>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
