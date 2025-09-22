import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bell, Play, Heart, Download, Star, Settings } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface Notification {
  id: string;
  type: "new_release" | "recommendation" | "reminder" | "update";
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  actionText?: string;
  actionIcon?: React.ReactNode;
}

const notifications: Notification[] = [
  {
    id: "1",
    type: "new_release",
    title: "New Movie Available",
    message: "Dune: Part Two is now available to watch",
    timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
    read: false,
    actionText: "Watch Now",
    actionIcon: <Play className="h-4 w-4" />,
  },
  {
    id: "2",
    type: "recommendation",
    title: "Recommended for You",
    message: "Based on your viewing history, you might like Blade Runner 2049",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
    read: false,
    actionText: "View Details",
    actionIcon: <Star className="h-4 w-4" />,
  },
  {
    id: "3",
    type: "reminder",
    title: "Continue Watching",
    message: "You have 15 minutes left in The Dark Knight",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4), // 4 hours ago
    read: true,
    actionText: "Resume",
    actionIcon: <Play className="h-4 w-4" />,
  },
  {
    id: "4",
    type: "update",
    title: "Download Complete",
    message: "Inception has finished downloading and is ready to watch offline",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
    read: true,
    actionText: "Watch Offline",
    actionIcon: <Download className="h-4 w-4" />,
  },
];

const Notifications = () => {
  const unreadCount = notifications.filter(n => !n.read).length;

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "new_release":
        return <Play className="h-5 w-5 text-primary" />;
      case "recommendation":
        return <Star className="h-5 w-5 text-yellow-500" />;
      case "reminder":
        return <Bell className="h-5 w-5 text-blue-500" />;
      case "update":
        return <Download className="h-5 w-5 text-green-500" />;
      default:
        return <Bell className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const getNotificationBadge = (type: string) => {
    switch (type) {
      case "new_release":
        return <Badge variant="default">New</Badge>;
      case "recommendation":
        return <Badge variant="secondary">Recommended</Badge>;
      case "reminder":
        return <Badge variant="outline">Reminder</Badge>;
      case "update":
        return <Badge variant="outline">Update</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="pt-20 min-h-screen">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Notifications</h1>
            <p className="text-muted-foreground">
              You have {unreadCount} unread notifications
            </p>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm">
              Mark All as Read
            </Button>
            <Button variant="outline" size="sm">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>

        {/* Notifications List */}
        <div className="space-y-4">
          {notifications.map((notification) => (
            <Card 
              key={notification.id} 
              className={`${!notification.read ? 'border-primary/20 bg-primary/5' : ''}`}
            >
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  {/* Icon */}
                  <div className="flex-shrink-0 mt-1">
                    {getNotificationIcon(notification.type)}
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <h3 className="text-sm font-medium">{notification.title}</h3>
                        {!notification.read && (
                          <div className="w-2 h-2 bg-primary rounded-full" />
                        )}
                      </div>
                      {getNotificationBadge(notification.type)}
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-3">
                      {notification.message}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">
                        {formatDistanceToNow(notification.timestamp, { addSuffix: true })}
                      </span>
                      
                      {notification.actionText && (
                        <Button variant="outline" size="sm">
                          {notification.actionIcon}
                          {notification.actionText}
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {notifications.length === 0 && (
          <div className="text-center py-20">
            <Bell className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No notifications</h3>
            <p className="text-muted-foreground">You're all caught up!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Notifications;