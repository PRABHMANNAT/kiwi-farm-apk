import React from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import { Badge } from '../components/ui/badge';
import { BookOpen, ShoppingBag, Megaphone, TrendingUp, Award, Users, Sparkles, Zap, Target } from 'lucide-react';

export const HomePage = () => {
  const quickStats = [
    { label: 'Training Progress', value: '68%', icon: BookOpen, color: 'text-primary', gradient: 'from-primary/20 to-primary/5' },
    { label: 'Pending Orders', value: '3', icon: ShoppingBag, color: 'text-secondary', gradient: 'from-secondary/20 to-secondary/5' },
    { label: 'Active Campaigns', value: '2', icon: Megaphone, color: 'text-accent', gradient: 'from-accent/20 to-accent/5' },
  ];

  const announcements = [
    {
      id: 1,
      title: 'New Kiwi Plant Variety Available',
      date: '2 hours ago',
      type: 'product',
      priority: 'high',
      icon: Sparkles,
    },
    {
      id: 2,
      title: 'Marketing Training Module Updated',
      date: '1 day ago',
      type: 'training',
      priority: 'medium',
      icon: Target,
    },
    {
      id: 3,
      title: 'Q1 Performance Bonus Announced',
      date: '2 days ago',
      type: 'announcement',
      priority: 'high',
      icon: Zap,
    },
  ];

  return (
    <div className="min-h-screen pb-20">
      {/* Hero Header with Image */}
      <div className="relative overflow-hidden rounded-b-[2rem]">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1679065103638-7360cb935fac?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzZ8MHwxfHNlYXJjaHwxfHxraXdpJTIwZnJ1aXR8ZW58MHx8fHwxNzcxNTMzMzYzfDA&ixlib=rb-4.1.0&q=85)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/80 to-background" />
        </div>
        
        <div className="relative z-10 px-6 pt-8 pb-6">
          <div className="mb-6">
            <div className="inline-block mb-3">
              <Badge className="bg-primary/10 text-primary border-0 backdrop-blur-sm">
                <Sparkles className="w-3 h-3 mr-1" />
                Premium Franchise
              </Badge>
            </div>
            <h1 className="text-4xl font-bold text-foreground mb-2 tracking-tight">
              Kiwi Kisan Window
            </h1>
            <p className="text-muted-foreground text-base">Your Franchise Hub</p>
          </div>
          
          {/* Quick Stats Grid */}
          <div className="grid grid-cols-3 gap-3">
            {quickStats.map((stat, index) => (
              <Card 
                key={index} 
                className={`p-4 bg-gradient-to-br ${stat.gradient} backdrop-blur-sm border-border/50 hover-lift cursor-pointer group`}
              >
                <div className={`${stat.color} mb-2 group-hover:scale-110 transition-transform duration-300`}>
                  <stat.icon className="w-5 h-5" />
                </div>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-[10px] text-muted-foreground leading-tight mt-1">
                  {stat.label}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </div>

      <div className="px-6 mt-6 space-y-6">
        {/* Training Progress Section with Image */}
        <Card className="p-0 border-border/50 shadow-lg hover-lift overflow-hidden">
          <div className="relative h-32 overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzd8MHwxfHNlYXJjaHwxfHxmYXJtJTIwZnJlc2h8ZW58MHx8fHwxNzcxNTMzMzY3fDA&ixlib=rb-4.1.0&q=85"
              alt="Training"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
            <div className="absolute bottom-3 left-4 right-4">
              <Badge className="bg-primary/90 text-primary-foreground border-0 backdrop-blur-sm">
                68% Complete
              </Badge>
            </div>
          </div>
          <div className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <TrendingUp className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Current Training</h3>
                <p className="text-xs text-muted-foreground">Kiwi Store Management</p>
              </div>
            </div>
            <Progress value={68} className="h-2 mb-3" />
            <p className="text-sm text-muted-foreground mb-4">
              Complete 4 more modules to earn your certificate
            </p>
            <Button className="w-full bg-primary hover:bg-primary-dark text-primary-foreground shadow-md hover-glow">
              Continue Learning
            </Button>
          </div>
        </Card>

        {/* Quick Actions */}
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <Card className="p-4 border-border/50 hover-lift cursor-pointer group overflow-hidden relative">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-500" />
              <div className="relative z-10">
                <div className="p-3 bg-primary/10 rounded-xl w-fit mb-3 group-hover:bg-primary/20 transition-all duration-300 group-hover:scale-110">
                  <BookOpen className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-semibold text-foreground text-sm mb-1">Start Learning</h4>
                <p className="text-xs text-muted-foreground">Access training modules</p>
              </div>
            </Card>
            
            <Card className="p-4 border-border/50 hover-lift cursor-pointer group overflow-hidden relative">
              <div className="absolute top-0 right-0 w-24 h-24 bg-secondary/5 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-500" />
              <div className="relative z-10">
                <div className="p-3 bg-secondary/10 rounded-xl w-fit mb-3 group-hover:bg-secondary/20 transition-all duration-300 group-hover:scale-110">
                  <ShoppingBag className="w-6 h-6 text-secondary" />
                </div>
                <h4 className="font-semibold text-foreground text-sm mb-1">Browse Inventory</h4>
                <p className="text-xs text-muted-foreground">View products catalog</p>
              </div>
            </Card>
            
            <Card className="p-4 border-border/50 hover-lift cursor-pointer group overflow-hidden relative">
              <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-500" />
              <div className="relative z-10">
                <div className="p-3 bg-accent/10 rounded-xl w-fit mb-3 group-hover:bg-accent/20 transition-all duration-300 group-hover:scale-110">
                  <Megaphone className="w-6 h-6 text-accent" />
                </div>
                <h4 className="font-semibold text-foreground text-sm mb-1">Create Marketing</h4>
                <p className="text-xs text-muted-foreground">Design campaigns</p>
              </div>
            </Card>
            
            <Card className="p-4 border-border/50 hover-lift cursor-pointer group overflow-hidden relative">
              <div className="absolute top-0 right-0 w-24 h-24 bg-success/5 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-500" />
              <div className="relative z-10">
                <div className="p-3 bg-success/10 rounded-xl w-fit mb-3 group-hover:bg-success/20 transition-all duration-300 group-hover:scale-110">
                  <Award className="w-6 h-6 text-success" />
                </div>
                <h4 className="font-semibold text-foreground text-sm mb-1">View Performance</h4>
                <p className="text-xs text-muted-foreground">Check your stats</p>
              </div>
            </Card>
          </div>
        </div>

        {/* Announcements */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">Announcements</h3>
            <Button variant="ghost" size="sm" className="text-primary hover:text-primary-dark hover:bg-primary/10">
              View All
            </Button>
          </div>
          <div className="space-y-3">
            {announcements.map((announcement) => (
              <Card 
                key={announcement.id} 
                className="p-4 border-border/50 hover-lift cursor-pointer group"
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${
                    announcement.priority === 'high' ? 'bg-secondary/10' : 'bg-primary/10'
                  } group-hover:scale-110 transition-transform duration-300`}>
                    <announcement.icon className={`w-4 h-4 ${
                      announcement.priority === 'high' ? 'text-secondary' : 'text-primary'
                    }`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-1">
                      <h4 className="font-semibold text-foreground text-sm flex-1 pr-2">
                        {announcement.title}
                      </h4>
                      {announcement.priority === 'high' && (
                        <Badge className="bg-secondary/10 text-secondary border-0 text-xs">
                          New
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">{announcement.date}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
