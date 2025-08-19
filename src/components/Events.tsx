import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Pin } from 'lucide-react';

const events = [
  {
    date: 'OCT 28, 2024',
    title: 'RodeoVerse Genesis Launch',
    description: 'Be part of history as we officially launch RodeoVerse! Experience a night of virtual celebration, exclusive creator showcases, and groundbreaking announcements.',
    location: 'Virtual Metaverse',
  },
  {
    date: 'NOV 15, 2024',
    title: 'Panel: The AI & Art Revolution',
    description: 'A deep-dive discussion with pioneers at the intersection of AI and art. This panel will explore trends shaping the future of creativity.',
    location: 'Live on RodeoVerse',
  },
  {
    date: 'DEC 05, 2024',
    title: 'Workshop: Mastering Hyper-realism',
    description: 'An exclusive, hands-on workshop for members. Learn advanced techniques in 3D modeling and texturing from a world-renowned digital artist.',
    location: 'Members Only',
  },
];

export function Events() {
  return (
    <section id="events" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">Upcoming Events</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Connect with the community and expand your skills.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-3">
          {events.map((event) => (
            <Card key={event.title} className="flex flex-col shadow-md">
              <CardHeader>
                <p className="text-sm font-semibold text-primary">{event.date}</p>
                <CardTitle className="mt-2 text-2xl">{event.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription>{event.description}</CardDescription>
                <div className="flex items-center text-sm text-muted-foreground mt-4">
                  <Pin className="h-4 w-4 mr-2" />
                  {event.location}
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline">Learn More</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
