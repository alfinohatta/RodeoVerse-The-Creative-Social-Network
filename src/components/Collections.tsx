import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CollectionsThreeScene } from './CollectionsThreeScene';
import { DigitalSculptureScene } from './DigitalSculptureScene';
import { GenerativeArtScene } from './GenerativeArtScene';
import { PhotographyScene } from './PhotographyScene';


export function Collections() {
  return (
    <section id="collections" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">Featured Collections</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Explore a universe of creativity from our talented community.
          </p>
        </div>
        <Tabs defaultValue="motion-art" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-8">
            <TabsTrigger value="motion-art">Motion Art</TabsTrigger>
            <TabsTrigger value="digital-sculpture">Digital Sculpture</TabsTrigger>
            <TabsTrigger value="generative-art">Generative Art</TabsTrigger>
            <TabsTrigger value="photography">Photography</TabsTrigger>
          </TabsList>
          
          <TabsContent value="motion-art">
            <Card className="shadow-lg">
              <CardContent className="p-2 md:p-4 aspect-video relative">
                <CollectionsThreeScene />
                <div className="absolute top-4 left-4 bg-card/70 p-4 rounded-lg backdrop-blur-sm">
                  <h3 className="font-bold text-xl text-primary">Interactive Motion</h3>
                  <p className="text-muted-foreground mt-1">Click and drag to explore the art.</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="digital-sculpture">
            <Card className="shadow-lg">
              <CardContent className="p-2 md:p-4 aspect-video relative">
                <DigitalSculptureScene />
                <div className="absolute top-4 left-4 bg-card/70 p-4 rounded-lg backdrop-blur-sm">
                  <h3 className="font-bold text-xl text-primary">Abstract Sculpture</h3>
                  <p className="text-muted-foreground mt-1">Click and drag to interact.</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="generative-art">
            <Card className="shadow-lg">
              <CardContent className="p-2 md:p-4 aspect-video relative">
                <GenerativeArtScene />
                <div className="absolute top-4 left-4 bg-card/70 p-4 rounded-lg backdrop-blur-sm">
                  <h3 className="font-bold text-xl text-primary">Evolving Forms</h3>
                  <p className="text-muted-foreground mt-1">Click and drag to see the art evolve.</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="photography">
            <Card className="shadow-lg">
              <CardContent className="p-2 md:p-4 aspect-video relative">
                <PhotographyScene />
                 <div className="absolute top-4 left-4 bg-card/70 p-4 rounded-lg backdrop-blur-sm">
                  <h3 className="font-bold text-xl text-primary">Photo in Motion</h3>
                  <p className="text-muted-foreground mt-1">A new perspective on photography.</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
