import React from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { ArrowLeft, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { toast } from 'sonner';

export const Cart = ({ items, onBack, onUpdateQuantity, onRemoveItem }) => {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const delivery = 50;
  const total = subtotal + delivery;

  const handleCheckout = () => {
    toast.success('Order placed successfully!');
    // In a real app, this would process the order
  };

  return (
    <div className="min-h-screen pb-8">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/5 px-6 pt-8 pb-6 rounded-b-3xl">
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          className="-ml-2 mb-4 hover:bg-background/10"
        >
          <ArrowLeft className="w-5 h-5 mr-1" />
          Back
        </Button>
        
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-1">Shopping Cart</h1>
            <p className="text-muted-foreground text-sm">{items.length} items</p>
          </div>
          <div className="p-4 bg-card rounded-xl shadow-md">
            <ShoppingBag className="w-8 h-8 text-primary" />
          </div>
        </div>
      </div>

      <div className="px-6 mt-6">
        {items.length === 0 ? (
          <Card className="p-12 border-border/50 text-center">
            <div className="mb-4 flex justify-center">
              <div className="p-6 bg-muted rounded-full">
                <ShoppingBag className="w-12 h-12 text-muted-foreground" />
              </div>
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">Your cart is empty</h3>
            <p className="text-muted-foreground mb-6">Add some products to get started</p>
            <Button 
              onClick={onBack}
              className="bg-primary hover:bg-primary-dark text-primary-foreground"
            >
              Browse Products
            </Button>
          </Card>
        ) : (
          <>
            {/* Cart Items */}
            <div className="space-y-4 mb-6">
              {items.map((item) => (
                <Card key={item.id} className="p-4 border-border/50">
                  <div className="flex gap-4">
                    <div className="w-20 h-20 bg-gradient-to-br from-muted/50 to-muted rounded-xl flex items-center justify-center text-3xl flex-shrink-0">
                      {item.image}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1 pr-2">
                          <h3 className="font-semibold text-foreground text-sm mb-1">
                            {item.name}
                          </h3>
                          <p className="text-xs text-muted-foreground">{item.unit}</p>
                        </div>
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => {
                            onRemoveItem(item.id);
                            toast.success('Item removed from cart');
                          }}
                          className="text-destructive hover:text-destructive hover:bg-destructive/10 h-8 w-8"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Button
                            size="icon"
                            variant="outline"
                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                            className="h-7 w-7 border-border/50"
                          >
                            <Minus className="w-3 h-3" />
                          </Button>
                          <span className="text-sm font-semibold text-foreground w-8 text-center">
                            {item.quantity}
                          </span>
                          <Button
                            size="icon"
                            variant="outline"
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            className="h-7 w-7 border-border/50"
                          >
                            <Plus className="w-3 h-3" />
                          </Button>
                        </div>
                        <span className="text-lg font-bold text-primary">
                          ₹{item.price * item.quantity}
                        </span>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Order Summary */}
            <Card className="p-5 border-border/50 mb-6">
              <h3 className="font-semibold text-foreground mb-4">Order Summary</h3>
              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-semibold text-foreground">₹{subtotal}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Delivery</span>
                  <span className="font-semibold text-foreground">₹{delivery}</span>
                </div>
                <div className="h-px bg-border" />
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-foreground">Total</span>
                  <span className="text-2xl font-bold text-primary">₹{total}</span>
                </div>
              </div>
            </Card>

            {/* Checkout Button */}
            <Button
              onClick={handleCheckout}
              className="w-full bg-primary hover:bg-primary-dark text-primary-foreground h-12 text-base font-semibold"
            >
              Proceed to Checkout
            </Button>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
