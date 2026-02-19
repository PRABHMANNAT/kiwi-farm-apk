import React from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import { Badge } from '../components/ui/badge';
import { Store, ShoppingCart, Coffee, Gift, ChevronRight, Clock, Award, Sparkles } from 'lucide-react';

export const LearnPage = ({ onSelectModule }) => {
  const modules = [
    {
      id: 1,
      title: 'Kiwi Store',
      description: 'Master retail operations and customer service',
      icon: Store,
      courses: 10,
      completion: 68,
      duration: '8 hours',
      color: 'primary',
      bgColor: 'bg-primary/10',
      textColor: 'text-primary',
      image: 'https://images.unsplash.com/photo-1610917040803-1fccf9623064?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzZ8MHwxfHNlYXJjaHwzfHxraXdpJTIwZnJ1aXR8ZW58MHx8fHwxNzcxNTMzMzYzfDA&ixlib=rb-4.1.0&q=85',
    },
    {
      id: 2,
      title: 'Fruits & Vegetable Cart',
      description: 'Learn mobile vending and inventory management',
      icon: ShoppingCart,
      courses: 10,
      completion: 45,
      duration: '6 hours',
      color: 'secondary',
      bgColor: 'bg-secondary/10',
      textColor: 'text-secondary',
      image: 'https://images.unsplash.com/photo-1657288089316-c0350003ca49?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzd8MHwxfHNlYXJjaHwzfHxmYXJtJTIwZnJlc2h8ZW58MHx8fHwxNzcxNTMzMzY3fDA&ixlib=rb-4.1.0&q=85',
    },
    {
      id: 3,
      title: 'Salads & Juice Bar',
      description: 'Food preparation, hygiene, and bar operations',
      icon: Coffee,
      courses: 10,
      completion: 20,
      duration: '7 hours',
      color: 'accent',
      bgColor: 'bg-accent/10',
      textColor: 'text-accent',
      image: 'https://images.unsplash.com/photo-1736106588375-09587c892462?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzd8MHwxfHNlYXJjaHwyfHxraXdpJTIwZnJ1aXR8ZW58MHx8fHwxNzcxNTMzMzYzfDA&ixlib=rb-4.1.0&q=85',
    },
    {
      id: 4,
      title: 'Gift Bharat Ki Khoj Khane Se',
      description: 'Cultural products and gift packaging excellence',
      icon: Gift,
      courses: 10,
      completion: 0,
      duration: '5 hours',
      color: 'success',
      bgColor: 'bg-success/10',
      textColor: 'text-success',
      image: 'https://images.unsplash.com/photo-1665315302321-46989ca7829a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzd8MHwxfHNlYXJjaHw0fHxmYXJtJTIwZnJlc2h8ZW58MHx8fHwxNzcxNTMzMzY3fDA&ixlib=rb-4.1.0&q=85',
    },
  ];

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary/10 via-accent/5 to-secondary/5 px-6 pt-8 pb-6 rounded-b-3xl gradient-mesh">
        <div className="mb-6">
          <Badge className="bg-primary/10 text-primary border-0 backdrop-blur-sm mb-3">
            <Sparkles className="w-3 h-3 mr-1" />
            LMS Platform
          </Badge>
          <h1 className="text-3xl font-bold text-foreground mb-2">Learning Center</h1>
          <p className="text-muted-foreground">Master your franchise operations</p>
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          <Card className="p-3 bg-card/80 backdrop-blur-sm border-border/50 hover-scale cursor-pointer">
            <div className="text-primary mb-1">
              <Award className="w-5 h-5" />
            </div>
            <p className="text-2xl font-bold text-foreground">2</p>
            <p className="text-[10px] text-muted-foreground">Completed</p>
          </Card>
          <Card className="p-3 bg-card/80 backdrop-blur-sm border-border/50 hover-scale cursor-pointer">
            <div className="text-secondary mb-1">
              <Clock className="w-5 h-5" />
            </div>
            <p className="text-2xl font-bold text-foreground">26</p>
            <p className="text-[10px] text-muted-foreground">Hours Total</p>
          </Card>
          <Card className="p-3 bg-card/80 backdrop-blur-sm border-border/50 hover-scale cursor-pointer">
            <div className="text-accent mb-1">
              <Store className="w-5 h-5" />
            </div>
            <p className="text-2xl font-bold text-foreground">4</p>
            <p className="text-[10px] text-muted-foreground">Modules</p>
          </Card>
        </div>
      </div>

      <div className="px-6 mt-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-foreground">Franchise Modules</h2>
          <Badge variant="outline" className="border-primary/50 text-primary">
            4 Available
          </Badge>
        </div>

        <div className="space-y-4">
          {modules.map((module, index) => (
            <Card
              key={module.id}
              className="p-0 border-border/50 hover-lift cursor-pointer group overflow-hidden"
              onClick={() => onSelectModule(module)}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Module Image Header */}
              <div className="relative h-32 overflow-hidden image-overlay">
                <img 
                  src={module.image}
                  alt={module.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
                <div className="absolute top-3 right-3">
                  <Badge className={`${module.bgColor} ${module.textColor} border-0 backdrop-blur-sm`}>
                    {module.completion}%
                  </Badge>
                </div>
                <div className="absolute bottom-3 left-3 flex items-center gap-2">
                  <div className={`p-2 bg-card/90 backdrop-blur-sm rounded-lg group-hover:scale-110 transition-transform`}>
                    <module.icon className={`w-5 h-5 ${module.textColor}`} />
                  </div>
                </div>
              </div>
              
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-1">{module.title}</h3>
                    <p className="text-sm text-muted-foreground">{module.description}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </div>
                
                <div className="flex items-center gap-4 mt-3 mb-3">
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Store className="w-3.5 h-3.5" />
                    <span>{module.courses} courses</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{module.duration}</span>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Progress</span>
                    <span className={`text-xs font-semibold ${module.textColor}`}>
                      {module.completion}%
                    </span>
                  </div>
                  <Progress value={module.completion} className="h-2" />
                </div>
                
                <Button 
                  className={`w-full mt-4 ${module.textColor} border ${module.textColor.replace('text-', 'border-')} hover:${module.bgColor} hover-glow`}
                  variant="outline"
                >
                  {module.completion > 0 ? 'Continue' : 'Start Module'}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LearnPage;
