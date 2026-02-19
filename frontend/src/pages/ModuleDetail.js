import React from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import { Badge } from '../components/ui/badge';
import { ArrowLeft, PlayCircle, CheckCircle, Lock, Clock } from 'lucide-react';

export const ModuleDetail = ({ module, onBack }) => {
  const courses = [
    {
      id: 1,
      title: 'Introduction to ' + module.title,
      description: 'Overview of operations and business model',
      duration: '45 min',
      progress: 100,
      status: 'completed',
    },
    {
      id: 2,
      title: 'Setting Up Your Space',
      description: 'Location selection and setup requirements',
      duration: '60 min',
      progress: 100,
      status: 'completed',
    },
    {
      id: 3,
      title: 'Inventory Management Basics',
      description: 'Stock control and ordering systems',
      duration: '50 min',
      progress: 75,
      status: 'in-progress',
    },
    {
      id: 4,
      title: 'Customer Service Excellence',
      description: 'Building relationships and handling queries',
      duration: '40 min',
      progress: 50,
      status: 'in-progress',
    },
    {
      id: 5,
      title: 'Product Quality Standards',
      description: 'Quality checks and freshness management',
      duration: '55 min',
      progress: 0,
      status: 'locked',
    },
    {
      id: 6,
      title: 'Pricing and Profit Margins',
      description: 'Setting competitive prices and tracking profits',
      duration: '45 min',
      progress: 0,
      status: 'locked',
    },
    {
      id: 7,
      title: 'Marketing Your Business',
      description: 'Local marketing strategies and promotions',
      duration: '50 min',
      progress: 0,
      status: 'locked',
    },
    {
      id: 8,
      title: 'Digital Tools and POS Systems',
      description: 'Using technology for better operations',
      duration: '55 min',
      progress: 0,
      status: 'locked',
    },
    {
      id: 9,
      title: 'Health and Safety Compliance',
      description: 'Meeting regulatory requirements',
      duration: '40 min',
      progress: 0,
      status: 'locked',
    },
    {
      id: 10,
      title: 'Scaling Your Operations',
      description: 'Growth strategies and expansion planning',
      duration: '60 min',
      progress: 0,
      status: 'locked',
    },
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-success" />;
      case 'in-progress':
        return <PlayCircle className="w-5 h-5 text-primary" />;
      case 'locked':
        return <Lock className="w-5 h-5 text-muted-foreground" />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className={`${module.bgColor} px-6 pt-8 pb-6 rounded-b-3xl`}>
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          className="mb-4 -ml-2 hover:bg-background/10"
        >
          <ArrowLeft className="w-5 h-5 mr-1" />
          Back
        </Button>
        
        <div className="flex items-start gap-4 mb-6">
          <div className={`p-4 bg-card rounded-xl shadow-md`}>
            <module.icon className={`w-8 h-8 ${module.textColor}`} />
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-foreground mb-1">{module.title}</h1>
            <p className="text-sm text-muted-foreground">{module.description}</p>
          </div>
        </div>
        
        <div className="bg-card/80 backdrop-blur-sm rounded-xl p-4 border border-border/50">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Overall Progress</span>
            <span className={`text-sm font-semibold ${module.textColor}`}>
              {module.completion}%
            </span>
          </div>
          <Progress value={module.completion} className="h-2" />
          <div className="flex items-center justify-between mt-3 text-xs text-muted-foreground">
            <span>{courses.filter(c => c.status === 'completed').length} of {courses.length} completed</span>
            <span>{module.duration} total</span>
          </div>
        </div>
      </div>

      <div className="px-6 mt-6 pb-8">
        <h2 className="text-xl font-semibold text-foreground mb-4">Course Curriculum</h2>
        
        <div className="space-y-3">
          {courses.map((course, index) => (
            <Card
              key={course.id}
              className={`p-4 border-border/50 transition-all duration-300 ${
                course.status === 'locked'
                  ? 'opacity-60'
                  : 'hover:border-primary/30 cursor-pointer hover:shadow-md'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-muted text-muted-foreground font-semibold text-sm">
                    {index + 1}
                  </div>
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="font-semibold text-foreground text-sm pr-2">
                      {course.title}
                    </h3>
                    {getStatusIcon(course.status)}
                  </div>
                  
                  <p className="text-xs text-muted-foreground mb-3">
                    {course.description}
                  </p>
                  
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{course.duration}</span>
                    </div>
                    {course.status !== 'locked' && course.progress > 0 && (
                      <Badge variant="outline" className="text-xs border-primary/50 text-primary">
                        {course.progress}%
                      </Badge>
                    )}
                  </div>
                  
                  {course.status === 'in-progress' && course.progress > 0 && (
                    <Progress value={course.progress} className="h-1.5 mt-3" />
                  )}
                  
                  {course.status !== 'locked' && (
                    <Button
                      size="sm"
                      className={`mt-3 ${module.textColor} border ${module.textColor.replace('text-', 'border-')} hover:${module.bgColor}`}
                      variant="outline"
                    >
                      {course.status === 'completed' ? 'Review' : course.progress > 0 ? 'Continue' : 'Start Course'}
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ModuleDetail;
