import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, Calendar, User, FilmIcon, ChevronLeft } from "lucide-react"

// Placeholder data - replace with Google Sheets data
const filmsData: Record<
  string,
  {
    id: string
    title: string
    genre: string
    duration: string
    rating: string
    poster: string
    director: string
    actors: string[]
    synopsis: string
    showtimes: Array<{
      time: string
      room: number
      date: string
    }>
  }
> = {
  "1": {
    id: "1",
    title: "The Grand Adventure",
    genre: "Action",
    duration: "142 min",
    rating: "PG-13",
    poster: "/action-movie-poster.png",
    director: "James Cameron",
    actors: ["Tom Hardy", "Emily Blunt", "Michael B. Jordan", "Zendaya"],
    synopsis:
      "An epic journey across uncharted territories where a team of explorers must face their greatest fears and overcome impossible odds. Packed with stunning visuals and heart-pounding action sequences that will keep you on the edge of your seat.",
    showtimes: [
      { time: "2:30 PM", room: 1, date: "Today" },
      { time: "5:45 PM", room: 2, date: "Today" },
      { time: "8:30 PM", room: 1, date: "Today" },
      { time: "3:00 PM", room: 2, date: "Tomorrow" },
      { time: "7:15 PM", room: 1, date: "Tomorrow" },
    ],
  },
  "2": {
    id: "2",
    title: "Midnight Dreams",
    genre: "Drama",
    duration: "118 min",
    rating: "R",
    poster: "/drama-movie-poster.png",
    director: "Greta Gerwig",
    actors: ["Saoirse Ronan", "Timothée Chalamet", "Laura Dern"],
    synopsis:
      "A powerful story of love, loss, and redemption set against the backdrop of a changing world. This intimate character study explores the depths of human emotion and the connections that bind us together.",
    showtimes: [
      { time: "3:15 PM", room: 2, date: "Today" },
      { time: "6:30 PM", room: 1, date: "Today" },
      { time: "9:15 PM", room: 2, date: "Today" },
      { time: "4:00 PM", room: 1, date: "Tomorrow" },
    ],
  },
  "3": {
    id: "3",
    title: "Comedy Central",
    genre: "Comedy",
    duration: "95 min",
    rating: "PG",
    poster: "/comedy-movie-poster.png",
    director: "Judd Apatow",
    actors: ["Ryan Reynolds", "Awkwafina", "Bill Hader", "Kate McKinnon"],
    synopsis:
      "A hilarious romp through the world of stand-up comedy where an aspiring comedian must navigate the ups and downs of show business while staying true to themselves. Laugh-out-loud funny from start to finish.",
    showtimes: [
      { time: "2:00 PM", room: 1, date: "Today" },
      { time: "4:30 PM", room: 2, date: "Today" },
      { time: "7:00 PM", room: 1, date: "Today" },
      { time: "9:30 PM", room: 2, date: "Today" },
    ],
  },
  "4": {
    id: "4",
    title: "Space Odyssey",
    genre: "Sci-Fi",
    duration: "156 min",
    rating: "PG-13",
    poster: "/scifi-movie-poster.jpg",
    director: "Denis Villeneuve",
    actors: ["Oscar Isaac", "Rebecca Ferguson", "Adam Driver", "Lupita Nyong'o"],
    synopsis:
      "A breathtaking journey through the cosmos that challenges our understanding of space and time. When humanity's survival depends on a dangerous mission to the far reaches of the galaxy, a crew must confront the unknown.",
    showtimes: [
      { time: "2:45 PM", room: 2, date: "Today" },
      { time: "6:15 PM", room: 1, date: "Today" },
      { time: "9:45 PM", room: 2, date: "Today" },
    ],
  },
  "5": {
    id: "5",
    title: "Love in Paris",
    genre: "Romance",
    duration: "102 min",
    rating: "PG-13",
    poster: "/romance-movie-poster.png",
    director: "Richard Linklater",
    actors: ["Florence Pugh", "Andrew Garfield", "Emma Stone"],
    synopsis:
      "A charming tale of unexpected romance in the City of Light. Two strangers meet by chance and spend one magical evening exploring Paris, discovering that sometimes the best love stories are the ones we never planned.",
    showtimes: [
      { time: "3:30 PM", room: 1, date: "Today" },
      { time: "6:00 PM", room: 2, date: "Today" },
      { time: "8:45 PM", room: 1, date: "Today" },
      { time: "5:00 PM", room: 2, date: "Tomorrow" },
    ],
  },
  "6": {
    id: "6",
    title: "The Mystery House",
    genre: "Thriller",
    duration: "128 min",
    rating: "R",
    poster: "/thriller-movie-poster.png",
    director: "Jordan Peele",
    actors: ["Daniel Kaluuya", "Lupita Nyong'o", "Winston Duke", "Elisabeth Moss"],
    synopsis:
      "A gripping psychological thriller that will keep you guessing until the very end. When a family inherits a mysterious estate, they uncover dark secrets that threaten to destroy everything they hold dear.",
    showtimes: [
      { time: "4:15 PM", room: 2, date: "Today" },
      { time: "7:30 PM", room: 1, date: "Today" },
      { time: "10:00 PM", room: 2, date: "Today" },
      { time: "6:00 PM", room: 1, date: "Tomorrow" },
    ],
  },
}

export default async function FilmDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const film = filmsData[id]

  if (!film) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <h1 className="text-2xl font-bold">Film Not Found</h1>
          <Button asChild>
            <Link href="/films">Back to Films</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Back Button */}
        <Button variant="ghost" asChild className="gap-2">
          <Link href="/films">
            <ChevronLeft className="h-4 w-4" />
            Back to Films
          </Link>
        </Button>

        {/* Film Details */}
        <div className="grid gap-8 md:grid-cols-[300px_1fr] lg:grid-cols-[350px_1fr]">
          {/* Poster */}
          <div className="space-y-4">
            <div className="aspect-[2/3] rounded-lg overflow-hidden border bg-muted">
              <img src={film.poster || "/placeholder.svg"} alt={film.title} className="object-cover w-full h-full" />
            </div>
          </div>

          {/* Info */}
          <div className="space-y-6">
            <div className="space-y-3">
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-balance">{film.title}</h1>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary" className="text-sm">
                  {film.genre}
                </Badge>
                <Badge variant="outline" className="text-sm">
                  {film.rating}
                </Badge>
                <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>{film.duration}</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <FilmIcon className="h-4 w-4 text-primary" />
                  <span>Director</span>
                </div>
                <p className="text-muted-foreground">{film.director}</p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <User className="h-4 w-4 text-primary" />
                  <span>Cast</span>
                </div>
                <p className="text-muted-foreground">{film.actors.join(", ")}</p>
              </div>

              <div className="space-y-2">
                <h2 className="text-sm font-medium">Synopsis</h2>
                <p className="text-muted-foreground leading-relaxed">{film.synopsis}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Showtimes */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            <h2 className="text-2xl font-bold">Showtimes</h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {film.showtimes.map((showtime, index) => (
              <Card key={index}>
                <CardContent className="p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-semibold">{showtime.time}</span>
                    <Badge variant="outline">Room {showtime.room}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{showtime.date}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="bg-muted/50 rounded-lg p-4 text-sm text-muted-foreground">
            <p>
              <strong>Note:</strong> We recommend arriving 15 minutes before showtime. Seating is first-come,
              first-served in both screening rooms.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
