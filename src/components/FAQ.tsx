import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqs = [
  {
    question: 'What is RodeoVerse?',
    answer: 'RodeoVerse is a next-generation social network for creatives. It provides a platform for artists, designers, and developers to showcase their work, connect with peers, and monetize their creations in an interactive 3D environment.',
  },
  {
    question: 'How do I mint my artwork as a digital asset?',
    answer: 'Once you sign up for a Creator or Visionary plan, you will gain access to our intuitive minting tools. You can upload your artwork, add details, and mint it as a unique digital asset on the blockchain with just a few clicks.',
  },
  {
    question: 'How is content ownership handled on RodeoVerse?',
    answer: "You, the creator, retain full ownership of your content. When you mint an asset, you're creating a verifiable record of ownership on the blockchain. RodeoVerse is a non-custodial platform, meaning we never take control of your work.",
  },
  {
    question: 'Can I create my own 3D gallery?',
    answer: 'Absolutely! All members can customize their profile space. Creator and Visionary members have advanced tools to build and curate their own interactive 3D galleries to showcase their collections.',
  },
  {
    question: 'Can I collaborate with other creators on the platform?',
    answer: 'Yes! Collaboration is at the heart of RodeoVerse. Our platform includes tools for shared projects, community galleries, and collaborative minting, making it easy to connect and create with others.',
  },
  {
    question: 'What kind of files can I display?',
    answer: 'Our platform is designed to be versatile. We support a wide range of file types, including 2D images (JPEG, PNG, GIF), 3D models (GLB, GLTF), videos (MP4), and audio files (MP3, WAV).',
  },
  {
    question: 'What are the fees for selling my work?',
    answer: 'We believe in fair compensation for creators. Our platform takes a small, transparent service fee on primary sales to maintain and improve our services. There are no hidden charges, and you keep the vast majority of your earnings.',
  },
  {
    question: 'Is there a mobile app?',
    answer: 'A dedicated mobile app for both iOS and Android is currently in development and is a top priority on our roadmap. In the meantime, our website is fully responsive and accessible on all mobile devices.',
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-20 lg:py-32 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">Frequently Asked Questions</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Have questions? We've got answers.
          </p>
        </div>
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-lg text-left">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
