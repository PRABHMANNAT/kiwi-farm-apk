import React from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import { Badge } from '../components/ui/badge';
import { BookOpen, ShoppingBag, Megaphone, TrendingUp, Award, Users } from 'lucide-react';

export const HomePage = () => {
  const quickStats = [
    { label: 'Training Progress', value: '68%', icon: BookOpen, color: 'text-primary' },
    { label: 'Pending Orders', value: '3', icon: ShoppingBag, color: 'text-secondary' },
    { label: 'Active Campaigns', value: '2', icon: Megaphone, color: 'text-accent' },
  ];

  const announcements = [
    {
      id: 1,
      title: 'New Kiwi Plant Variety Available',
      date: '2 hours ago',
      type: 'product',
      priority: 'high',
    },
    {
      id: 2,
      title: 'Marketing Training Module Updated',
      date: '1 day ago',
      type: 'training',
      priority: 'medium',
    },
    {
      id: 3,
      title: 'Q1 Performance Bonus Announced',
      date: '2 days ago',
      type: 'announcement',
      priority: 'high',
    },
  ];

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/5 px-6 pt-8 pb-6 rounded-b-3xl">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-foreground mb-1">
            Kiwi Kisan Window
          </h1>
          <p className="text-muted-foreground text-sm">Your Franchise Hub</p>
        </div>
        
        {/* Quick Stats Grid */}
        <div className="grid grid-cols-3 gap-3">
          {quickStats.map((stat, index) => (
            <Card key={index} className="p-3 bg-card/80 backdrop-blur-sm border-border/50">
              <div className={`${stat.color} mb-2`}>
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

      <div className="px-6 mt-6 space-y-6">
        {/* Training Progress Section */}
        <Card className="p-5 border-border/50 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-primary/10 rounded-lg">
                <TrendingUp className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Current Training</h3>
                <p className="text-xs text-muted-foreground">Kiwi Store Management</p>
              </div>
            </div>
            <Badge variant="secondary" className="bg-primary/10 text-primary border-0">
              68%
            </Badge>
          </div>
          <Progress value={68} className="h-2 mb-3" />
          <p className="text-sm text-muted-foreground mb-4">
            Complete 4 more modules to earn your certificate
          </p>
          <Button className="w-full bg-primary hover:bg-primary-dark text-primary-foreground">
            Continue Learning
          </Button>
        </Card>

        {/* Quick Actions */}
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-3">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <Card className="p-4 border-border/50 hover:border-primary/50 transition-all duration-300 cursor-pointer group">
              <div className="p-3 bg-primary/10 rounded-xl w-fit mb-3 group-hover:bg-primary/20 transition-colors">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-semibold text-foreground text-sm mb-1">Start Learning</h4>
              <p className="text-xs text-muted-foreground">Access training modules</p>
            </Card>
            
            <Card className="p-4 border-border/50 hover:border-secondary/50 transition-all duration-300 cursor-pointer group">
              <div className="p-3 bg-secondary/10 rounded-xl w-fit mb-3 group-hover:bg-secondary/20 transition-colors">
                <ShoppingBag className="w-6 h-6 text-secondary" />
              </div>
              <h4 className="font-semibold text-foreground text-sm mb-1">Browse Inventory</h4>
              <p className="text-xs text-muted-foreground">View products catalog</p>
            </Card>
            
            <Card className="p-4 border-border/50 hover:border-accent/50 transition-all duration-300 cursor-pointer group">
              <div className="p-3 bg-accent/10 rounded-xl w-fit mb-3 group-hover:bg-accent/20 transition-colors">
                <Megaphone className="w-6 h-6 text-accent" />
              </div>
              <h4 className="font-semibold text-foreground text-sm mb-1">Create Marketing</h4>
              <p className="text-xs text-muted-foreground">Design campaigns</p>
            </Card>
            
            <Card className="p-4 border-border/50 hover:border-primary/50 transition-all duration-300 cursor-pointer group">
              <div className="p-3 bg-success/10 rounded-xl w-fit mb-3 group-hover:bg-success/20 transition-colors">
                <Award className="w-6 h-6 text-success" />
              </div>
              <h4 className="font-semibold text-foreground text-sm mb-1">View Performance</h4>
              <p className="text-xs text-muted-foreground">Check your stats</p>
            </Card>
          </div>
        </div>

        {/* Announcements */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-foreground">Announcements</h3>
            <Button variant="ghost" size="sm" className="text-primary hover:text-primary-dark">
              View All
            </Button>
          </div>
          <div className="space-y-3">
            {announcements.map((announcement) => (
              <Card 
                key={announcement.id} 
                className="p-4 border-border/50 hover:border-primary/30 transition-all duration-300 cursor-pointer"
              >
                <div className="flex items-start justify-between mb-2">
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
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
