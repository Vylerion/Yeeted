import Image from 'next/image';
import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { ContactForm } from '@/components/contact-form';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Car, ShieldCheck, Banknote, Tag, KeyRound, ArrowRightLeft } from 'lucide-react';
import type { ReactNode } from 'react';
import { AnimatedImage } from '@/components/animated-image';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[60vh] md:h-[80vh] flex items-center justify-center text-center text-white overflow-hidden">
          <div className="absolute inset-0 bg-black/50 z-10" />
          <Image
            src="https://placehold.co/1920x1080.png"
            alt="Luxury car driving on a scenic road"
            data-ai-hint="luxury car"
            fill
            className="object-cover animate-zoom-in"
            priority
          />
          <div className="relative z-20 container px-4">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight animate-fade-in-down">Welcome to AutoVerse</h1>
            <p className="mt-4 text-lg md:text-2xl max-w-3xl mx-auto animate-fade-in-up">A New Era of Automotive Experience</p>
            <Link href="/experience" className="mt-8 inline-block">
              <Button size="lg" className="text-lg px-8 py-6 transition-transform duration-300 hover:scale-105">Join the Experience</Button>
            </Link>
          </div>
        </section>

        {/* About Us Section */}
        <section id="about" className="py-16 md:py-24">
          <div className="container px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-primary">About AutoVerse</h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  AutoVerse is not just a dealership; it's a revolution in car ownership. We're dedicated to providing a seamless, transparent, and personalized experience for every customer. From buying your dream car to ensuring it's protected, we're with you at every step of the journey.
                </p>
                <p className="mt-4 text-lg text-muted-foreground">
                  Our state-of-the-art platform combines cutting-edge technology with a passion for automobiles, making it easier than ever to navigate the world of cars.
                </p>
              </div>
              <div className="relative h-80 rounded-lg overflow-hidden shadow-xl">
                <AnimatedImage
                  src="https://placehold.co/600x400.png"
                  alt="Modern car dealership interior"
                  data-ai-hint="dealership interior"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Our Mission Section */}
        <section id="mission" className="py-16 md:py-24 bg-card">
          <div className="container px-4 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-primary">Our Mission</h2>
            <p className="mt-4 text-lg max-w-3xl mx-auto text-muted-foreground">
              Our mission is to empower you with choice, convenience, and confidence. We believe that buying or managing a car should be an exciting and enjoyable process, not a stressful one. We are committed to integrity, innovation, and exceptional customer service.
            </p>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-16 md:py-24">
          <div className="container px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-primary">Our Services</h2>
              <p className="mt-4 text-lg max-w-2xl mx-auto text-muted-foreground">
                Everything you need for your automotive journey, all in one place.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <ServiceCard icon={<Car className="w-8 h-8"/>} title="Buy" description="Find your perfect car from our curated collection of new and pre-owned vehicles." />
              <ServiceCard icon={<Tag className="w-8 h-8"/>} title="Sell" description="Get a competitive, transparent offer for your car in minutes." />
              <ServiceCard icon={<ArrowRightLeft className="w-8 h-8"/>} title="Swap" description="Trade in your current vehicle for a new one with ease." />
              <ServiceCard icon={<Banknote className="w-8 h-8"/>} title="Finance" description="Explore flexible financing options tailored to your budget." />
              <ServiceCard icon={<ShieldCheck className="w-8 h-8"/>} title="Insure" description="Protect your investment with our comprehensive insurance plans." />
              <ServiceCard icon={<KeyRound className="w-8 h-8"/>} title="Rent / Lease" description="Enjoy the freedom of a car without the long-term commitment." />
            </div>
          </div>
        </section>

        {/* Contact Us Section */}
        <section id="contact" className="py-16 md:py-24 bg-card">
          <div className="container px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-primary">Feedback & Help</h2>
              <p className="mt-4 text-lg max-w-2xl mx-auto text-muted-foreground">
                Have questions or feedback? We'd love to hear from you.
              </p>
            </div>
            <div className="max-w-4xl mx-auto">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function ServiceCard({ icon, title, description }: { icon: ReactNode; title: string; description: string }) {
  return (
    <Card className="text-center transition-transform duration-300 hover:scale-105 hover:shadow-xl">
      <CardHeader>
        <div className="mx-auto bg-primary/10 rounded-full p-4 w-fit text-primary">
          {icon}
        </div>
        <CardTitle className="mt-4">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
