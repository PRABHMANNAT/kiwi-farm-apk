import React, { useState } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { ArrowLeft, Plus, Minus, ShoppingCart, Star, Package, Truck } from 'lucide-react';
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

  return (
    <div className="min-h-screen pb-8">
      {/* Header */}
      <div className="px-6 pt-8 pb-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          className="-ml-2 mb-4"
        >
          <ArrowLeft className="w-5 h-5 mr-1" />
          Back
        </Button>
      </div>

      {/* Product Image */}
      <div className="px-6 mb-6">
        <div className="aspect-square bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/5 rounded-3xl flex items-center justify-center text-9xl shadow-lg">
          {product.image}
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
            <Badge 
              variant="outline" 
              className={`${
                product.stock === 'Low Stock' 
                  ? 'border-warning/50 text-warning bg-warning/5' 
                  : 'border-success/50 text-success bg-success/5'
              }`}
            >
              {product.stock}
            </Badge>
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

        {/* Features */}
        <Card className="p-4 border-border/50">
          <h3 className="font-semibold text-foreground mb-3">Product Details</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Package className="w-4 h-4 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Quality Assured</p>
                <p className="text-xs text-muted-foreground">Premium quality products</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-secondary/10 rounded-lg">
                <Truck className="w-4 h-4 text-secondary" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Fast Delivery</p>
                <p className="text-xs text-muted-foreground">3-5 business days</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Quantity Selector */}
        <Card className="p-5 border-border/50">
          <h3 className="font-semibold text-foreground mb-4">Select Quantity</h3>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                size="icon"
                variant="outline"
                onClick={() => handleQuantityChange(-1)}
                disabled={quantity <= 1}
                className="border-border/50 hover:border-primary/50"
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
                className="border-border/50 hover:border-primary/50"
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
            className="flex-1 bg-primary hover:bg-primary-dark text-primary-foreground h-12"
          >
            <ShoppingCart className="w-5 h-5 mr-2" />
            Add to Cart
          </Button>
          <Button
            onClick={onViewCart}
            variant="outline"
            className="border-primary/50 text-primary hover:bg-primary/10 h-12 px-6"
          >
            View Cart
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
