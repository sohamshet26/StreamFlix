import MovieRow from "@/components/Content/MovieRow";
import { tvShows } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Filter, Grid, List } from "lucide-react";
import { useState } from "react";

const Shows = () => {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  return (
    <div className="pt-20 min-h-screen">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">TV Shows</h1>
          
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

        {/* TV Show Categories */}
        <div className="space-y-8">
          <MovieRow 
            title="Popular TV Shows" 
            movies={tvShows} 
            size="medium"
          />
          
          <MovieRow 
            title="Drama Series" 
            movies={tvShows.slice(0, 3)} 
            size="medium"
          />
          
          <MovieRow 
            title="Sci-Fi Series" 
            movies={tvShows.slice(1, 4)} 
            size="medium"
          />
          
          <MovieRow 
            title="Recently Released" 
            movies={[...tvShows, ...tvShows].slice(0, 6)} 
            size="medium"
          />
        </div>
      </div>
    </div>
  );
};

export default Shows;