"use client";

import Image from 'next/image';

const partners = [
  { name: 'Creative Labs', logo: 'https://placehold.co/200x100.png', aiHint: 'tech logo' },
  { name: 'Artisan Guild', logo: 'https://placehold.co/200x100.png', aiHint: 'art logo' },
  { name: 'Innovate Forward', logo: 'https://placehold.co/200x100.png', aiHint: 'corporate logo' },
  { name: 'Pixel Perfect', logo: 'https://placehold.co/200x100.png', aiHint: 'design logo' },
  { name: 'Tech Sphere', logo: 'https://placehold.co/200x100.png', aiHint: 'startup logo' },
  { name: 'Visionary Ventures', logo: 'https://placehold.co/200x100.png', aiHint: 'venture capital logo' },
];

export function Partners() {
  return (
    <section id="partners" className="py-20 lg:py-32 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">Our Partners</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Proudly collaborating with industry leaders to shape the future of creativity.
          </p>
        </div>
        <div className="relative overflow-hidden">
          <div className="flex animate-marquee hover:pause">
            {[...partners, ...partners].map((partner, index) => (
              <div key={index} className="flex-shrink-0 w-48 mx-8 flex items-center justify-center">
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  width={160}
                  height={80}
                  className="object-contain grayscale hover:grayscale-0 transition-all duration-300"
                  data-ai-hint={partner.aiHint}
                />
              </div>
            ))}
          </div>
          <style jsx>{`
            @keyframes marquee {
              from { transform: translateX(0); }
              to { transform: translateX(-50%); }
            }
            .animate-marquee {
              animation: marquee 30s linear infinite;
            }
            .hover\\:pause:hover {
              animation-play-state: paused;
            }
          `}</style>
        </div>
      </div>
    </section>
  );
}
