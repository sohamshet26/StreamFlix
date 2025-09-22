import { Play, Info, Plus, ThumbsUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-banner.jpg";

const HeroSection = () => {
  return (
    <div className="relative h-screen flex items-center">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 hero-section" />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-2xl space-y-6">
          <h1 className="text-5xl font-bold text-white">
            The Dark Knight
          </h1>
          
          <div className="flex items-center space-x-4 text-white">
            <span className="bg-primary px-2 py-1 rounded text-sm font-medium">
              PG-13
            </span>
            <span>2008</span>
            <span>•</span>
            <span>2h 32m</span>
            <span>•</span>
            <span>Action, Crime, Drama</span>
          </div>
          
          <p className="text-lg text-gray-200 leading-relaxed max-w-xl">
            When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, 
            Batman must accept one of the greatest psychological and physical tests of his ability 
            to fight injustice.
          </p>
          
          <div className="flex items-center space-x-4">
            <Button size="lg" className="bg-white text-black hover:bg-gray-200">
              <Play className="w-5 h-5 mr-2" />
              Play
            </Button>
            
            <Button size="lg" variant="secondary" className="bg-gray-600/70 text-white hover:bg-gray-600/90">
              <Info className="w-5 h-5 mr-2" />
              More Info
            </Button>
            
            <Button size="sm" variant="secondary" className="w-10 h-10 p-0 rounded-full bg-gray-600/70 hover:bg-gray-600/90">
              <Plus className="w-5 h-5" />
            </Button>
            
            <Button size="sm" variant="secondary" className="w-10 h-10 p-0 rounded-full bg-gray-600/70 hover:bg-gray-600/90">
              <ThumbsUp className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
      
      {/* Fade to content */}
      <div className="absolute bottom-0 left-0 right-0 h-32 netflix-gradient" />
    </div>
  );
};

export default HeroSection;