import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Film, Armchair, Clock } from "lucide-react"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <section className="container mx-auto px-4 py-8 md:py-12">
        <Carousel className="w-full max-w-5xl mx-auto">
          <CarouselContent>
            <CarouselItem>
              <div className="relative aspect-[21/9] md:aspect-[21/7] rounded-lg overflow-hidden">
                <img
                  src="/cinema-interior-1.jpg"
                  alt="Cinema interior with comfortable seating"
                  className="object-cover w-full h-full"
                />
              </div>
            </CarouselItem>
            <CarouselItem>
              <div className="relative aspect-[21/9] md:aspect-[21/7] rounded-lg overflow-hidden">
                <img
                  src="/cinema-interior-2.jpg"
                  alt="Cinema screen and seating"
                  className="object-cover w-full h-full"
                />
              </div>
            </CarouselItem>
            <CarouselItem>
              <div className="relative aspect-[21/9] md:aspect-[21/7] rounded-lg overflow-hidden">
                <img src="/cinema-lobby.jpg" alt="Cinema lobby and entrance" className="object-cover w-full h-full" />
              </div>
            </CarouselItem>
            <CarouselItem>
              <div className="relative aspect-[21/9] md:aspect-[21/7] rounded-lg overflow-hidden">
                <img
                  src="/cinema-concession.jpg"
                  alt="Cinema concession stand"
                  className="object-cover w-full h-full"
                />
              </div>
            </CarouselItem>
          </CarouselContent>
          <CarouselPrevious className="left-2" />
          <CarouselNext className="right-2" />
        </Carousel>
      </section>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-12 md:py-16">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-balance">Welcome to Cinema Local</h1>
          <p className="text-lg md:text-xl text-muted-foreground text-pretty">
            Your neighborhood cinema experience. Two intimate screening rooms bringing you the best in current cinema.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button asChild size="lg">
              <Link href="/films">View Now Showing</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-t bg-muted/50">
        <div className="container mx-auto px-4 py-16">
          <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
            <Card>
              <CardContent className="pt-6 text-center space-y-3">
                <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Film className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg">Latest Films</h3>
                <p className="text-sm text-muted-foreground">
                  Carefully curated selection of the newest releases and timeless classics
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 text-center space-y-3">
                <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Armchair className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg">Two Screening Rooms</h3>
                <p className="text-sm text-muted-foreground">
                  Intimate viewing experience with comfortable seating in both rooms
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 text-center space-y-3">
                <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg">Flexible Showtimes</h3>
                <p className="text-sm text-muted-foreground">
                  Multiple daily screenings to fit your schedule throughout the week
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Films Preview */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Now Showing</h2>
            <p className="text-muted-foreground">Check out what's playing this week</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <Link key={i} href="/films">
                <Card className="overflow-hidden group cursor-pointer hover:shadow-lg transition-shadow">
                  <div className="aspect-[2/3] bg-muted relative">
                    <img
                      src={`/generic-movie-poster.png?height=600&width=400&query=movie+poster+${i}`}
                      alt={`Film ${i}`}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <CardContent className="p-4 space-y-2">
                    <h3 className="font-semibold text-lg line-clamp-1">Featured Film {i}</h3>
                    <p className="text-sm text-muted-foreground">Multiple showtimes daily</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          <div className="text-center pt-4">
            <Button asChild variant="outline" size="lg">
              <Link href="/films">View All Films</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="border-t bg-muted/50">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold">Your Local Cinema</h2>
            <p className="text-muted-foreground leading-relaxed">
              Cinema Local has been serving our community for years, providing an intimate and welcoming atmosphere for
              film lovers. With two carefully maintained screening rooms, we offer a personal cinema experience that
              larger chains simply can't match. Come visit us and discover why locals choose Cinema Local.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
