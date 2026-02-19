import React, { useState } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { ShoppingCart, Leaf, Wrench, Package, Droplet, Palette, Search } from 'lucide-react';
import { Input } from '../components/ui/input';

export const OrderPage = ({ onSelectProduct, onViewCart, cartItemsCount }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All', icon: Package },
    { id: 'plants', label: 'Kiwi Plants', icon: Leaf },
    { id: 'tools', label: 'Tools', icon: Wrench },
    { id: 'packaging', label: 'Packaging', icon: Package },
    { id: 'fertilizers', label: 'Fertilizers', icon: Droplet },
    { id: 'branding', label: 'Branding', icon: Palette },
  ];

  const products = [
    {
      id: 1,
      name: 'Kiwi Plant - Premium Variety',
      category: 'plants',
      price: 299,
      unit: 'per plant',
      stock: 'In Stock',
      image: '🌱',
      description: 'High-yield premium kiwi plant variety',
    },
    {
      id: 2,
      name: 'Organic Kiwi Saplings',
      category: 'plants',
      price: 199,
      unit: 'per sapling',
      stock: 'In Stock',
      image: '🌿',
      description: 'Certified organic kiwi saplings',
    },
    {
      id: 3,
      name: 'Professional Pruning Shears',
      category: 'tools',
      price: 450,
      unit: 'per piece',
      stock: 'In Stock',
      image: '✂️',
      description: 'Heavy-duty pruning tool',
    },
    {
      id: 4,
      name: 'Garden Tool Set',
      category: 'tools',
      price: 1299,
      unit: 'per set',
      stock: 'In Stock',
      image: '🛠️',
      description: 'Complete 12-piece tool set',
    },
    {
      id: 5,
      name: 'Eco-Friendly Packaging Bags',
      category: 'packaging',
      price: 149,
      unit: 'per 50 pcs',
      stock: 'In Stock',
      image: '📦',
      description: 'Biodegradable packaging solution',
    },
    {
      id: 6,
      name: 'Premium Gift Boxes',
      category: 'packaging',
      price: 299,
      unit: 'per 25 pcs',
      stock: 'Low Stock',
      image: '🎁',
      description: 'Luxury kiwi gift packaging',
    },
    {
      id: 7,
      name: 'Organic Fertilizer - 5kg',
      category: 'fertilizers',
      price: 399,
      unit: 'per bag',
      stock: 'In Stock',
      image: '🌾',
      description: 'All-natural organic fertilizer',
    },
    {
      id: 8,
      name: 'Growth Booster Spray',
      category: 'fertilizers',
      price: 249,
      unit: 'per bottle',
      stock: 'In Stock',
      image: '💧',
      description: 'Enhances plant growth naturally',
    },
    {
      id: 9,
      name: 'Branded Aprons',
      category: 'branding',
      price: 199,
      unit: 'per piece',
      stock: 'In Stock',
      image: '👔',
      description: 'KKW branded staff aprons',
    },
    {
      id: 10,
      name: 'Signage Board Set',
      category: 'branding',
      price: 1999,
      unit: 'per set',
      stock: 'In Stock',
      image: '🪧',
      description: 'Professional store signage',
    },
  ];

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-secondary/10 via-primary/5 to-accent/5 px-6 pt-8 pb-6 rounded-b-3xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-1">Inventory</h1>
            <p className="text-muted-foreground text-sm">Order supplies for your franchise</p>
          </div>
          <Button
            onClick={onViewCart}
            className="relative bg-primary hover:bg-primary-dark text-primary-foreground"
            size="icon"
          >
            <ShoppingCart className="w-5 h-5" />
            {cartItemsCount > 0 && (
              <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 bg-secondary text-xs">
                {cartItemsCount}
              </Badge>
            )}
          </Button>
        </div>
        
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search products..."
            className="pl-10 bg-card border-border/50"
          />
        </div>
      </div>

      <div className="px-6 mt-6">
        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-4 hide-scrollbar mb-6">
          {categories.map((category) => (
            <Button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              variant={selectedCategory === category.id ? 'default' : 'outline'}
              className={`flex-shrink-0 ${
                selectedCategory === category.id
                  ? 'bg-primary text-primary-foreground'
                  : 'border-border/50 hover:border-primary/50'
              }`}
              size="sm"
            >
              <category.icon className="w-4 h-4 mr-1.5" />
              {category.label}
            </Button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 gap-4 pb-8">
          {filteredProducts.map((product) => (
            <Card
              key={product.id}
              className="p-0 border-border/50 hover:border-primary/30 transition-all duration-300 cursor-pointer overflow-hidden group hover:shadow-lg"
              onClick={() => onSelectProduct(product)}
            >
              <div className="aspect-square bg-gradient-to-br from-muted/50 to-muted flex items-center justify-center text-5xl group-hover:scale-110 transition-transform">
                {product.image}
              </div>
              <div className="p-3">
                <Badge 
                  variant="outline" 
                  className={`mb-2 text-xs ${
                    product.stock === 'Low Stock' 
                      ? 'border-warning/50 text-warning' 
                      : 'border-success/50 text-success'
                  }`}
                >
                  {product.stock}
                </Badge>
                <h3 className="font-semibold text-sm text-foreground mb-1 line-clamp-2">
                  {product.name}
                </h3>
                <p className="text-xs text-muted-foreground mb-2">{product.unit}</p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-primary">₹{product.price}</span>
                  <Button 
                    size="sm" 
                    className="bg-primary hover:bg-primary-dark text-primary-foreground h-8 px-3"
                  >
                    View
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

export default OrderPage;
