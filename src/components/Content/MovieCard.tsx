import { useState } from "react";
import { Play, Plus, ThumbsUp, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface MovieCardProps {
  id: string;
  title: string;
  image: string;
  year: string;
  rating: string;
  genre: string;
  duration?: string;
  isLiked?: boolean;
  isSaved?: boolean;
  size?: "small" | "medium" | "large";
}

const MovieCard = ({
  id,
  title,
  image,
  year,
  rating,
  genre,
  duration,
  isLiked = false,
  isSaved = false,
  size = "medium",
}: MovieCardProps) => {
  const [hovered, setHovered] = useState(false);

  const sizeClasses = {
    small: "w-40 h-56",
    medium: "w-48 h-72",
    large: "w-56 h-80",
  };

  return (
    <div
      className={cn(
        "relative group cursor-pointer netflix-card",
        sizeClasses[size]
      )}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Movie Poster */}
      <div className="relative w-full h-full overflow-hidden rounded-lg">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Hover Actions */}
        {hovered && (
          <div className="absolute inset-0 flex flex-col justify-between p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {/* Top Actions */}
            <div className="flex justify-end space-x-2">
              <Button
                size="sm"
                variant="secondary"
                className="w-8 h-8 p-0 rounded-full bg-background/20 backdrop-blur-sm hover:bg-background/40"
              >
                <Plus className="h-4 w-4" />
              </Button>
              <Button
                size="sm"
                variant="secondary"
                className={cn(
                  "w-8 h-8 p-0 rounded-full backdrop-blur-sm",
                  isLiked
                    ? "bg-primary text-primary-foreground"
                    : "bg-background/20 hover:bg-background/40"
                )}
              >
                <ThumbsUp className="h-4 w-4" />
              </Button>
            </div>

            {/* Bottom Content */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Button
                  size="sm"
                  className="bg-primary hover:bg-primary/80 text-primary-foreground"
                >
                  <Play className="h-4 w-4 mr-1" />
                  Play
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  className="w-8 h-8 p-0 rounded-full bg-background/20 backdrop-blur-sm hover:bg-background/40"
                >
                  <Info className="h-4 w-4" />
                </Button>
              </div>
              
              <div className="text-white">
                <h3 className="font-semibold text-sm truncate">{title}</h3>
                <div className="flex items-center space-x-2 text-xs text-gray-300">
                  <span>{year}</span>
                  <span>•</span>
                  <span>{rating}</span>
                  {duration && (
                    <>
                      <span>•</span>
                      <span>{duration}</span>
                    </>
                  )}
                </div>
                <p className="text-xs text-gray-400 truncate mt-1">{genre}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieCard;