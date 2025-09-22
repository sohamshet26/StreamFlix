import HeroSection from "@/components/Content/HeroSection";
import MovieRow from "@/components/Content/MovieRow";
import { featuredMovies, actionMovies, tvShows } from "@/data/mockData";

const Index = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      
      <div className="pb-20">
        <MovieRow 
          title="Featured Movies" 
          movies={featuredMovies} 
          size="large"
        />
        
        <MovieRow 
          title="Action Movies" 
          movies={actionMovies} 
          size="medium"
        />
        
        <MovieRow 
          title="TV Shows" 
          movies={tvShows} 
          size="medium"
        />
        
        <MovieRow 
          title="Trending Now" 
          movies={[...featuredMovies, ...actionMovies].slice(0, 8)} 
          size="small"
        />
      </div>
    </div>
  );
};

export default Index;
