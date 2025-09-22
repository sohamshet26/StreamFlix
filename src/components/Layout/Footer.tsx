import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-background/95 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-primary">STREAMFLIX</h3>
            <p className="text-sm text-muted-foreground">
              The ultimate streaming experience with thousands of movies and TV shows.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-medium mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="text-muted-foreground hover:text-foreground">Home</Link></li>
              <li><Link to="/movies" className="text-muted-foreground hover:text-foreground">Movies</Link></li>
              <li><Link to="/shows" className="text-muted-foreground hover:text-foreground">TV Shows</Link></li>
              <li><Link to="/analytics" className="text-muted-foreground hover:text-foreground">Analytics</Link></li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <h4 className="font-medium mb-4">Account</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/profile" className="text-muted-foreground hover:text-foreground">Profile</Link></li>
              <li><Link to="/saved" className="text-muted-foreground hover:text-foreground">Saved</Link></li>
              <li><Link to="/liked" className="text-muted-foreground hover:text-foreground">Liked</Link></li>
              <li><Link to="/notifications" className="text-muted-foreground hover:text-foreground">Notifications</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-medium mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-muted-foreground hover:text-foreground">Help Center</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground">Contact Us</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground">Terms of Service</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © 2024 StreamFlix. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;