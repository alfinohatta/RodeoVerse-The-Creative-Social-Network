import { Button } from '@/components/ui/button';
import { ThreeScene } from './ThreeScene';

export function Hero() {
  return (
    <section id="home" className="relative w-full h-screen overflow-hidden">
      <div className="absolute inset-0">
        <ThreeScene />
      </div>
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white bg-black/30 p-4">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight drop-shadow-lg">
          Welcome to <span className="text-primary">RodeoVerse</span>
        </h1>
        <p className="mt-4 max-w-2xl text-lg md:text-xl text-white/90 drop-shadow-md">
          The creative social network where imagination knows no bounds. Connect, create, and collaborate in a universe built for artists, by artists.
        </p>
        <div className="mt-8 flex gap-4">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
            Join the Revolution
          </Button>
          <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10">
            Explore Creations
          </Button>
        </div>
      </div>
    </section>
  );
}
