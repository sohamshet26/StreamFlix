import MovieCard from "@/components/Content/MovieCard";
import { featuredMovies, tvShows } from "@/data/mockData";
import { Bookmark, Download, Clock } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const Saved = () => {
  const savedContent = [...featuredMovies, ...tvShows].filter(item => item.isSaved);

  return (
    <div className="pt-20 min-h-screen">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Saved for Later</h1>
          <p className="text-muted-foreground">Content you've saved to watch later</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Saved</CardTitle>
              <Bookmark className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{savedContent.length}</div>
              <p className="text-xs text-muted-foreground">
                Items in your watchlist
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Downloaded</CardTitle>
              <Download className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3</div>
              <p className="text-xs text-muted-foreground">
                Available offline
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Watch Time</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12h 30m</div>
              <p className="text-xs text-muted-foreground">
                Estimated total duration
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Saved Content Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {savedContent.map((item) => (
            <MovieCard key={item.id} {...item} size="medium" />
          ))}
        </div>

        {savedContent.length === 0 && (
          <div className="text-center py-20">
            <Bookmark className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No saved content</h3>
            <p className="text-muted-foreground">Start adding movies and shows to your watchlist</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Saved;