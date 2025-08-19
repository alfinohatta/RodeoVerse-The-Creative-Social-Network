import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone, Pin, Link, Twitter, Instagram, Facebook } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-20 lg:py-32 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">Let's Create Together</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Have a universe-sized idea or just want to say hi? Our comms channel is open. We're excited to hear from fellow visionaries.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-6">Connect with Us</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Mail className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h4 className="font-semibold">Signal Us</h4>
                  <p className="text-muted-foreground">hello@rodeoverse.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Link className="h-6 w-6 text-primary mt-1" />
                <div>
                  <h4 className="font-semibold">Find us on the Grid</h4>
                  <p className="text-muted-foreground">RodeoVerse HQ, Sector 7G, The Metaverse</p>
                </div>
              </div>
            </div>
            <h3 className="text-2xl font-bold mt-12 mb-6">Follow Our Journey</h3>
            <div className="flex items-center space-x-4">
                <Button variant="outline" size="icon" asChild>
                    <a href="#" aria-label="Twitter">
                        <Twitter className="h-5 w-5" />
                    </a>
                </Button>
                <Button variant="outline" size="icon" asChild>
                    <a href="#" aria-label="Instagram">
                        <Instagram className="h-5 w-5" />
                    </a>
                </Button>
                <Button variant="outline" size="icon" asChild>
                    <a href="#" aria-label="Facebook">
                        <Facebook className="h-5 w-5" />
                    </a>
                </Button>
            </div>
          </div>
          <Card className="shadow-lg p-2">
            <CardContent className="p-6">
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="name">Your Alias</Label>
                    <Input id="name" type="text" placeholder="e.g. Captain Quasar" />
                  </div>
                  <div>
                    <Label htmlFor="email">Your Comms Channel</Label>
                    <Input id="email" type="email" placeholder="e.g. you@galaxy.net" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="subject">Subject Line</Label>
                  <Input id="subject" type="text" placeholder="e.g. A New Cosmic Idea" />
                </div>
                <div>
                  <Label htmlFor="message">Your Message</Label>
                  <Textarea id="message" placeholder="Tell us about your next great creation..." rows={5} />
                </div>
                <Button type="submit" className="w-full">Transmit Message</Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
