
'use client';
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, Users, Award } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { TiuLogo } from "@/components/tiu-logo";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import React from "react";

export default function Home() {
  const galleryImages = PlaceHolderImages.filter((img) =>
    img.id.startsWith("feature-")
  );

  const heroImages = PlaceHolderImages.filter((img) =>
    img.id.startsWith("hero-")
  );

  const features = [
    {
      icon: <Trophy className="h-10 w-10 text-primary" />,
      title: "Championship Tournaments",
      description:
        "Cricket, Football, Kabaddi, Arm Wrestling, and more.",
    },
    {
      icon: <Users className="h-10 w-10 text-primary" />,
      title: "Meet the Athletes",
      description: "Get a chance to interact with university sports stars and teams.",
    },
    {
      icon: <Award className="h-10 w-10 text-primary" />,
      title: "Interactive Sports",
      description:
        "Win medals, trophies, and recognitions.",
    },
  ];

  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: false })
  );

  return (
    <div className="flex min-h-[100dvh] flex-col bg-background">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-20 items-center justify-between">
          <Link href="#" className="flex items-center gap-3">
            <TiuLogo className="h-12 w-12 text-primary" />
            <span className="font-headline text-lg font-bold sm:text-xl md:text-2xl">
              Techno India University Sports
            </span>
          </Link>
          <Button asChild className="hidden transition-transform duration-300 hover:scale-105 md:flex">
            <Link href="#">Join Orientation</Link>
          </Button>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative flex h-[calc(100vh-5rem)] w-full items-center justify-center overflow-hidden">
          <Carousel
            plugins={[plugin.current]}
            className="absolute left-0 top-0 h-full w-full"
            onMouseEnter={plugin.current.stop}
            onMouseLeave={plugin.current.reset}
            opts={{ loop: true }}
          >
            <CarouselContent>
              {heroImages.map((image) => (
                <CarouselItem key={image.id}>
                  <Image
                    src={image.imageUrl}
                    alt={image.description}
                    fill
                    className="object-cover"
                    priority
                    data-ai-hint={image.imageHint}
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/70 to-transparent" />
          <div className="relative z-10 mx-4 max-w-4xl text-center text-primary-foreground">
            <h1 className="font-headline text-5xl font-extrabold tracking-tight sm:text-7xl md:text-8xl">
              Something is Cooking... <br/> Stay Tuned!
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-foreground/80 md:text-xl">
              Techno India University is bringing you the most awaited sports event of the year.
            </p>
            <div className="mt-8 inline-block rounded-xl border-4 border-primary bg-background/20 p-4 backdrop-blur-sm">
              <p className="font-headline text-3xl font-bold text-white sm:text-4xl">
                November 25, 2025
              </p>
            </div>
            <div className="mt-8">
              <Button size="lg" asChild className="transform transition-transform duration-300 hover:scale-105">
                <Link href="#">Join The Orientation</Link>
              </Button>
            </div>
          </div>
        </section>

        <section id="features" className="w-full py-16 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="mx-auto grid max-w-5xl items-stretch gap-8 lg:grid-cols-3 lg:gap-12">
              {features.map((feature, index) => (
                <Card key={index} className="flex h-full transform flex-col border-border/60 bg-secondary/40 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20">
                  <CardHeader className="flex flex-col items-center text-center">
                    {feature.icon}
                    <CardTitle className="mt-4 font-headline text-2xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow text-center text-muted-foreground">
                    <p>{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="gallery" className="w-full bg-secondary/20 py-16 md:py-24 lg:py-32">
          <div className="container grid grid-cols-2 gap-4 px-4 md:grid-cols-4 md:px-6">
            <div className="col-span-2 flex flex-col justify-center pr-8">
              <h2 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
                Glimpses of Glory
              </h2>
              <p className="mt-4 max-w-lg text-muted-foreground md:text-xl/relaxed">
                Experience the energy and passion of sports at Techno India University.
              </p>
            </div>
            {galleryImages.map((image) => (
                <div key={image.id} className="relative aspect-square overflow-hidden rounded-lg">
                    <Image
                        src={image.imageUrl}
                        alt={image.description}
                        fill
                        className="object-cover transition-transform duration-300 hover:scale-110"
                        sizes="(max-width: 768px) 50vw, 25vw"
                        data-ai-hint={image.imageHint}
                    />
                </div>
            ))}
          </div>
        </section>

      </main>

      <footer className="border-t py-8">
        <div className="container flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
          <div className="flex items-center gap-2">
            <TiuLogo className="h-8 w-8 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              Techno India University Sports Orientation 2025
            </p>
          </div>
          <p className="text-sm text-muted-foreground">
            Get Ready to Play.
          </p>
        </div>
      </footer>
    </div>
  );
}
