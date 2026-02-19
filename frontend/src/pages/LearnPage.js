import React from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import { Badge } from '../components/ui/badge';
import { Store, ShoppingCart, Coffee, Gift, ChevronRight, Clock, Award } from 'lucide-react';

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
    },
  ];

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary/10 via-accent/5 to-secondary/5 px-6 pt-8 pb-6 rounded-b-3xl">
        <h1 className="text-3xl font-bold text-foreground mb-2">Learning Center</h1>
        <p className="text-muted-foreground">Master your franchise operations</p>
        
        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mt-6">
          <Card className="p-3 bg-card/80 backdrop-blur-sm border-border/50">
            <div className="text-primary mb-1">
              <Award className="w-5 h-5" />
            </div>
            <p className="text-2xl font-bold text-foreground">2</p>
            <p className="text-[10px] text-muted-foreground">Completed</p>
          </Card>
          <Card className="p-3 bg-card/80 backdrop-blur-sm border-border/50">
            <div className="text-secondary mb-1">
              <Clock className="w-5 h-5" />
            </div>
            <p className="text-2xl font-bold text-foreground">26</p>
            <p className="text-[10px] text-muted-foreground">Hours Total</p>
          </Card>
          <Card className="p-3 bg-card/80 backdrop-blur-sm border-border/50">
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
          {modules.map((module) => (
            <Card
              key={module.id}
              className="p-5 border-border/50 hover:border-primary/30 transition-all duration-300 cursor-pointer group hover:shadow-md"
              onClick={() => onSelectModule(module)}
            >
              <div className="flex items-start gap-4">
                <div className={`p-3 ${module.bgColor} rounded-xl group-hover:scale-110 transition-transform`}>
                  <module.icon className={`w-6 h-6 ${module.textColor}`} />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">{module.title}</h3>
                      <p className="text-sm text-muted-foreground">{module.description}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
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
                    className={`w-full mt-4 ${module.textColor} border ${module.textColor.replace('text-', 'border-')} hover:${module.bgColor}`}
                    variant="outline"
                  >
                    {module.completion > 0 ? 'Continue' : 'Start Module'}
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LearnPage;
