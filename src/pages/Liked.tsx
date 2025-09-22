import MovieCard from "@/components/Content/MovieCard";
import { featuredMovies, tvShows } from "@/data/mockData";
import { Heart, Star, TrendingUp } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const Liked = () => {
  const likedContent = [...featuredMovies, ...tvShows].filter(item => item.isLiked);

  return (
    <div className="pt-20 min-h-screen">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Liked Movies & Shows</h1>
          <p className="text-muted-foreground">Content you've given a thumbs up</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Liked</CardTitle>
              <Heart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{likedContent.length}</div>
              <p className="text-xs text-muted-foreground">
                Items you've liked
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Rating</CardTitle>
              <Star className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4.2</div>
              <p className="text-xs text-muted-foreground">
                Out of 5 stars
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Top Genre</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Sci-Fi</div>
              <p className="text-xs text-muted-foreground">
                Most liked genre
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Liked Content Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {likedContent.map((item) => (
            <MovieCard key={item.id} {...item} size="medium" />
          ))}
        </div>

        {likedContent.length === 0 && (
          <div className="text-center py-20">
            <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No liked content</h3>
            <p className="text-muted-foreground">Start liking movies and shows to see them here</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Liked;