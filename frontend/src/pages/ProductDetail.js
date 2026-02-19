import React, { useState } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { ArrowLeft, Plus, Minus, ShoppingCart, Star, Package, Truck, Shield, Zap } from 'lucide-react';
import { toast } from 'sonner';

export const ProductDetail = ({ product, onBack, onAddToCart, onViewCart }) => {
  const [quantity, setQuantity] = useState(1);

  const handleQuantityChange = (delta) => {
    const newQuantity = quantity + delta;
    if (newQuantity >= 1 && newQuantity <= 99) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = () => {
    onAddToCart(product, quantity);
    toast.success(`Added ${quantity} ${product.name} to cart`);
    setQuantity(1);
  };

  const features = [
    {
      icon: Package,
      title: 'Quality Assured',
      description: 'Premium quality products',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      icon: Truck,
      title: 'Fast Delivery',
      description: '3-5 business days',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
    },
    {
      icon: Shield,
      title: 'Secure Payment',
      description: '100% safe transactions',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
    },
    {
      icon: Zap,
      title: 'Fresh Stock',
      description: 'Regularly updated',
      color: 'text-success',
      bgColor: 'bg-success/10',
    },
  ];

  return (
    <div className="min-h-screen pb-8">
      {/* Header */}
      <div className="px-6 pt-8 pb-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          className="-ml-2 mb-4 hover:bg-muted"
        >
          <ArrowLeft className="w-5 h-5 mr-1" />
          Back
        </Button>
      </div>

      {/* Product Image */}
      <div className="px-6 mb-6">
        <div className="aspect-square rounded-3xl overflow-hidden shadow-xl relative group image-overlay">
          <img 
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 right-4">
            <Badge 
              variant="outline" 
              className={`backdrop-blur-sm ${
                product.stock === 'Low Stock' 
                  ? 'bg-warning/90 border-warning text-warning-foreground' 
                  : 'bg-success/90 border-success text-success-foreground'
              }`}
            >
              {product.stock}
            </Badge>
          </div>
        </div>
      </div>

      {/* Product Info */}
      <div className="px-6 space-y-6">
        <div>
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-foreground mb-2">{product.name}</h1>
              <p className="text-muted-foreground text-sm">{product.description}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 mb-4">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
              ))}
              <span className="text-sm text-muted-foreground ml-1">(4.8)</span>
            </div>
          </div>
          
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold text-primary">₹{product.price}</span>
            <span className="text-muted-foreground text-sm">{product.unit}</span>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-2 gap-3">
          {features.map((feature, index) => (
            <Card key={index} className="p-4 border-border/50 hover-lift cursor-pointer group">
              <div className={`p-2 ${feature.bgColor} rounded-lg w-fit mb-2 group-hover:scale-110 transition-transform`}>
                <feature.icon className={`w-4 h-4 ${feature.color}`} />
              </div>
              <p className="text-sm font-medium text-foreground">{feature.title}</p>
              <p className="text-xs text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>

        {/* Quantity Selector */}
        <Card className="p-5 border-border/50 shadow-md">
          <h3 className="font-semibold text-foreground mb-4">Select Quantity</h3>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                size="icon"
                variant="outline"
                onClick={() => handleQuantityChange(-1)}
                disabled={quantity <= 1}
                className="border-border/50 hover:border-primary/50 hover:bg-primary/10 hover-scale"
              >
                <Minus className="w-4 h-4" />
              </Button>
              <span className="text-2xl font-bold text-foreground w-12 text-center">
                {quantity}
              </span>
              <Button
                size="icon"
                variant="outline"
                onClick={() => handleQuantityChange(1)}
                disabled={quantity >= 99}
                className="border-border/50 hover:border-primary/50 hover:bg-primary/10 hover-scale"
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground mb-1">Total</p>
              <p className="text-2xl font-bold text-primary">₹{product.price * quantity}</p>
            </div>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button
            onClick={handleAddToCart}
            className="flex-1 bg-primary hover:bg-primary-dark text-primary-foreground h-12 shadow-lg hover-glow"
          >
            <ShoppingCart className="w-5 h-5 mr-2" />
            Add to Cart
          </Button>
          <Button
            onClick={onViewCart}
            variant="outline"
            className="border-primary/50 text-primary hover:bg-primary/10 h-12 px-6 hover-scale"
          >
            View Cart
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
