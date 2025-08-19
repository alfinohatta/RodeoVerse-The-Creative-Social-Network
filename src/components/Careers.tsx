import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

const positions = [
  {
    title: 'Senior Metaverse Engineer (WebGPU & Three.js)',
    location: 'Remote',
    department: 'Engineering',
  },
  {
    title: 'Decentralized Community Architect',
    location: 'Remote',
    department: 'Community',
  },
  {
    title: 'Senior Experiential Designer (UX/UI for 3D)',
    location: 'Remote',
    department: 'Design',
  },
];

export function Careers() {
  return (
    <section id="careers" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">Join Our Team</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Help us build the future of creative collaboration. We're looking for passionate people to join our mission.
          </p>
        </div>
        <div className="space-y-6 max-w-3xl mx-auto">
          {positions.map((position) => (
            <Card key={position.title} className="shadow-md">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-6">
                <div>
                  <h3 className="text-xl font-semibold text-primary">{position.title}</h3>
                  <p className="text-muted-foreground mt-1">{position.department} &middot; {position.location}</p>
                </div>
                <Button className="mt-4 sm:mt-0">Apply Now</Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
