import MovieRow from "@/components/Content/MovieRow";
import { featuredMovies, actionMovies } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Filter, Grid, List } from "lucide-react";
import { useState } from "react";

const Movies = () => {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  return (
    <div className="pt-20 min-h-screen">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Movies</h1>
          
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
            
            <div className="flex items-center border rounded-lg p-1">
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("grid")}
              >
                <Grid className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("list")}
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Movie Categories */}
        <div className="space-y-8">
          <MovieRow 
            title="Popular Movies" 
            movies={featuredMovies} 
            size="medium"
          />
          
          <MovieRow 
            title="Action & Adventure" 
            movies={actionMovies} 
            size="medium"
          />
          
          <MovieRow 
            title="Sci-Fi Movies" 
            movies={featuredMovies.slice(0, 4)} 
            size="medium"
          />
          
          <MovieRow 
            title="Recently Added" 
            movies={[...featuredMovies, ...actionMovies].slice(2, 8)} 
            size="medium"
          />
        </div>
      </div>
    </div>
  );
};

export default Movies;