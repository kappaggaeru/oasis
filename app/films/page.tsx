"use client"

import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Clock, LayoutGrid, List } from "lucide-react"

// Placeholder data - replace with Google Sheets data
const films = [
  {
    id: "1",
    title: "The Grand Adventure",
    genre: "Action",
    duration: "142 min",
    rating: "PG-13",
    poster: "/action-movie-poster.png",
    room: "Room 1",
    nextShowtime: "7:30 PM",
  },
  {
    id: "2",
    title: "Midnight Dreams",
    genre: "Drama",
    duration: "118 min",
    rating: "R",
    poster: "/drama-movie-poster.png",
    room: "Room 2",
    nextShowtime: "8:00 PM",
  },
  {
    id: "3",
    title: "Comedy Central",
    genre: "Comedy",
    duration: "95 min",
    rating: "PG",
    poster: "/comedy-movie-poster.png",
    room: "Room 1",
    nextShowtime: "6:00 PM",
  },
  {
    id: "4",
    title: "Space Odyssey",
    genre: "Sci-Fi",
    duration: "156 min",
    rating: "PG-13",
    poster: "/scifi-movie-poster.jpg",
    room: "Room 2",
    nextShowtime: "5:30 PM",
  },
  {
    id: "5",
    title: "Love in Paris",
    genre: "Romance",
    duration: "102 min",
    rating: "PG-13",
    poster: "/romance-movie-poster.png",
    room: "Room 1",
    nextShowtime: "9:00 PM",
  },
  {
    id: "6",
    title: "The Mystery House",
    genre: "Thriller",
    duration: "128 min",
    rating: "R",
    poster: "/thriller-movie-poster.png",
    room: "Room 2",
    nextShowtime: "10:00 PM",
  },
]

export default function FilmsPage() {
  const handleFilmClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Page Header */}
        <div className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Now Showing</h1>
          <p className="text-muted-foreground">
            Currently playing in our two screening rooms. Click on any film for showtimes and details.
          </p>
        </div>

        <Tabs defaultValue="grid" className="w-full">
          <TabsList className="grid w-full max-w-[400px] grid-cols-2">
            <TabsTrigger value="grid" className="flex items-center gap-2">
              <LayoutGrid className="h-4 w-4" />
              Grid View
            </TabsTrigger>
            <TabsTrigger value="list" className="flex items-center gap-2">
              <List className="h-4 w-4" />
              List View
            </TabsTrigger>
          </TabsList>

          {/* Grid View */}
          <TabsContent value="grid" className="mt-6">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {films.map((film) => (
                <Link key={film.id} href={`/films/${film.id}`} onClick={handleFilmClick}>
                  <Card className="overflow-hidden group cursor-pointer hover:shadow-lg transition-all h-full">
                    <div className="aspect-[2/3] bg-muted relative overflow-hidden">
                      <img
                        src={film.poster || "/placeholder.svg"}
                        alt={film.title}
                        className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <CardContent className="p-4 space-y-3">
                      <div className="space-y-1">
                        <h3 className="font-semibold text-lg line-clamp-1 group-hover:text-primary transition-colors">
                          {film.title}
                        </h3>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          <span>{film.duration}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary">{film.genre}</Badge>
                        <Badge variant="outline">{film.rating}</Badge>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="list" className="mt-6">
            <div className="space-y-4">
              {films.map((film) => (
                <Link key={film.id} href={`/films/${film.id}`} onClick={handleFilmClick}>
                  <Card className="overflow-hidden group cursor-pointer hover:shadow-md transition-all">
                    <div className="flex gap-4 p-4">
                      {/* Small poster on the left */}
                      <div className="w-20 h-28 flex-shrink-0 bg-muted rounded overflow-hidden">
                        <img
                          src={film.poster || "/placeholder.svg"}
                          alt={film.title}
                          className="object-cover w-full h-full"
                        />
                      </div>

                      {/* Film info */}
                      <div className="flex-1 min-w-0 space-y-2">
                        <h3 className="font-semibold text-lg line-clamp-1 group-hover:text-primary transition-colors">
                          {film.title}
                        </h3>

                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant="secondary">{film.genre}</Badge>
                          <Badge variant="outline">{film.rating}</Badge>
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            <span>{film.duration}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{film.room}</span>
                            <span>•</span>
                            <span>Next: {film.nextShowtime}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Info Section */}
        <div className="pt-8 border-t">
          <div className="bg-muted/50 rounded-lg p-6 space-y-2">
            <h2 className="font-semibold text-lg">Planning Your Visit</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              All films are shown in our two screening rooms with multiple showtimes throughout the day. Click on any
              film above to see detailed information including cast, director, and available showtimes. We recommend
              arriving 15 minutes before showtime.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
