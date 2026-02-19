import React, { useState } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { 
  User, MapPin, Crown, Settings, HelpCircle, 
  LogOut, ChevronRight, Bell, Shield, Palette,
  Moon, Sun
} from 'lucide-react';

export const ProfilePage = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  const franchiseInfo = {
    name: 'Rajesh Kumar',
    franchiseId: 'KKW-2024-0123',
    location: 'Mumbai, Maharashtra',
    tier: 'Premium',
    joinDate: 'Jan 2024',
  };

  const menuSections = [
    {
      title: 'Preferences',
      items: [
        { 
          icon: isDarkMode ? Sun : Moon, 
          label: 'Dark Mode', 
          action: toggleDarkMode,
          toggle: true,
          value: isDarkMode,
        },
        { icon: Bell, label: 'Notifications', action: () => {}, hasArrow: true },
        { icon: Palette, label: 'Appearance', action: () => {}, hasArrow: true },
      ],
    },
    {
      title: 'Account',
      items: [
        { icon: Settings, label: 'Settings', action: () => {}, hasArrow: true },
        { icon: Shield, label: 'Privacy & Security', action: () => {}, hasArrow: true },
        { icon: HelpCircle, label: 'Help & Support', action: () => {}, hasArrow: true },
      ],
    },
  ];

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-accent/10 via-primary/5 to-secondary/5 px-6 pt-8 pb-12 rounded-b-3xl">
        <h1 className="text-3xl font-bold text-foreground mb-8">Profile</h1>
        
        {/* Profile Card */}
        <Card className="p-6 bg-card/80 backdrop-blur-sm border-border/50 shadow-lg">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center flex-shrink-0">
              <User className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-foreground mb-1">
                {franchiseInfo.name}
              </h2>
              <p className="text-sm text-muted-foreground mb-2">
                ID: {franchiseInfo.franchiseId}
              </p>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span>{franchiseInfo.location}</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3 pt-4 border-t border-border/50">
            <Badge className="bg-accent/10 text-accent border-accent/20 flex items-center gap-1">
              <Crown className="w-3 h-3" />
              {franchiseInfo.tier}
            </Badge>
            <span className="text-xs text-muted-foreground">
              Member since {franchiseInfo.joinDate}
            </span>
          </div>
        </Card>
      </div>

      <div className="px-6 mt-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          <Card className="p-4 border-border/50 text-center">
            <p className="text-2xl font-bold text-primary mb-1">32</p>
            <p className="text-xs text-muted-foreground">Orders</p>
          </Card>
          <Card className="p-4 border-border/50 text-center">
            <p className="text-2xl font-bold text-secondary mb-1">8</p>
            <p className="text-xs text-muted-foreground">Completed</p>
          </Card>
          <Card className="p-4 border-border/50 text-center">
            <p className="text-2xl font-bold text-accent mb-1">4.8</p>
            <p className="text-xs text-muted-foreground">Rating</p>
          </Card>
        </div>

        {/* Menu Sections */}
        {menuSections.map((section, sectionIndex) => (
          <div key={sectionIndex}>
            <h3 className="text-sm font-semibold text-muted-foreground mb-3 px-1">
              {section.title}
            </h3>
            <Card className="divide-y divide-border/50 border-border/50">
              {section.items.map((item, itemIndex) => (
                <button
                  key={itemIndex}
                  onClick={item.action}
                  className="w-full px-4 py-4 flex items-center justify-between hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-muted rounded-lg">
                      <item.icon className="w-5 h-5 text-foreground" />
                    </div>
                    <span className="font-medium text-foreground">{item.label}</span>
                  </div>
                  {item.toggle ? (
                    <div className={`w-11 h-6 rounded-full transition-colors ${
                      item.value ? 'bg-primary' : 'bg-muted'
                    }`}>
                      <div className={`w-5 h-5 bg-white rounded-full transition-transform transform ${
                        item.value ? 'translate-x-5' : 'translate-x-0.5'
                      } mt-0.5`} />
                    </div>
                  ) : item.hasArrow ? (
                    <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  ) : null}
                </button>
              ))}
            </Card>
          </div>
        ))}

        {/* Logout Button */}
        <Button
          variant="outline"
          className="w-full border-destructive/50 text-destructive hover:bg-destructive/10 h-12"
        >
          <LogOut className="w-5 h-5 mr-2" />
          Logout
        </Button>
      </div>
    </div>
  );
};

export default ProfilePage;
