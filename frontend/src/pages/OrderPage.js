import React, { useState } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { ShoppingCart, Leaf, Wrench, Package, Droplet, Palette, Search, Sparkles } from 'lucide-react';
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
      image: 'https://images.pexels.com/photos/30741643/pexels-photo-30741643.jpeg',
      description: 'High-yield premium kiwi plant variety',
    },
    {
      id: 2,
      name: 'Organic Kiwi Saplings',
      category: 'plants',
      price: 199,
      unit: 'per sapling',
      stock: 'In Stock',
      image: 'https://images.unsplash.com/photo-1679065103638-7360cb935fac?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzZ8MHwxfHNlYXJjaHwxfHxraXdpJTIwZnJ1aXR8ZW58MHx8fHwxNzcxNTMzMzYzfDA&ixlib=rb-4.1.0&q=85',
      description: 'Certified organic kiwi saplings',
    },
    {
      id: 3,
      name: 'Professional Pruning Shears',
      category: 'tools',
      price: 450,
      unit: 'per piece',
      stock: 'In Stock',
      image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzd8MHwxfHNlYXJjaHwxfHxmYXJtJTIwZnJlc2h8ZW58MHx8fHwxNzcxNTMzMzY3fDA&ixlib=rb-4.1.0&q=85',
      description: 'Heavy-duty pruning tool',
    },
    {
      id: 4,
      name: 'Garden Tool Set',
      category: 'tools',
      price: 1299,
      unit: 'per set',
      stock: 'In Stock',
      image: 'https://images.unsplash.com/photo-1657288649124-b80bdee3c17e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzd8MHwxfHNlYXJjaHwyfHxmYXJtJTIwZnJlc2h8ZW58MHx8fHwxNzcxNTMzMzY3fDA&ixlib=rb-4.1.0&q=85',
      description: 'Complete 12-piece tool set',
    },
    {
      id: 5,
      name: 'Eco-Friendly Packaging Bags',
      category: 'packaging',
      price: 149,
      unit: 'per 50 pcs',
      stock: 'In Stock',
      image: 'https://images.unsplash.com/photo-1610917040803-1fccf9623064?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzZ8MHwxfHNlYXJjaHwzfHxraXdpJTIwZnJ1aXR8ZW58MHx8fHwxNzcxNTMzMzYzfDA&ixlib=rb-4.1.0&q=85',
      description: 'Biodegradable packaging solution',
    },
    {
      id: 6,
      name: 'Premium Gift Boxes',
      category: 'packaging',
      price: 299,
      unit: 'per 25 pcs',
      stock: 'Low Stock',
      image: 'https://images.unsplash.com/photo-1736106588375-09587c892462?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzd8MHwxfHNlYXJjaHwyfHxraXdpJTIwZnJ1aXR8ZW58MHx8fHwxNzcxNTMzMzYzfDA&ixlib=rb-4.1.0&q=85',
      description: 'Luxury kiwi gift packaging',
    },
    {
      id: 7,
      name: 'Organic Fertilizer - 5kg',
      category: 'fertilizers',
      price: 399,
      unit: 'per bag',
      stock: 'In Stock',
      image: 'https://images.unsplash.com/photo-1657288089316-c0350003ca49?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzd8MHwxfHNlYXJjaHwzfHxmYXJtJTIwZnJlc2h8ZW58MHx8fHwxNzcxNTMzMzY3fDA&ixlib=rb-4.1.0&q=85',
      description: 'All-natural organic fertilizer',
    },
    {
      id: 8,
      name: 'Growth Booster Spray',
      category: 'fertilizers',
      price: 249,
      unit: 'per bottle',
      stock: 'In Stock',
      image: 'https://images.unsplash.com/photo-1665315302321-46989ca7829a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzd8MHwxfHNlYXJjaHw0fHxmYXJtJTIwZnJlc2h8ZW58MHx8fHwxNzcxNTMzMzY3fDA&ixlib=rb-4.1.0&q=85',
      description: 'Enhances plant growth naturally',
    },
    {
      id: 9,
      name: 'Branded Aprons',
      category: 'branding',
      price: 199,
      unit: 'per piece',
      stock: 'In Stock',
      image: 'https://images.unsplash.com/photo-1679065103638-7360cb935fac?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzZ8MHwxfHNlYXJjaHwxfHxraXdpJTIwZnJ1aXR8ZW58MHx8fHwxNzcxNTMzMzYzfDA&ixlib=rb-4.1.0&q=85',
      description: 'KKW branded staff aprons',
    },
    {
      id: 10,
      name: 'Signage Board Set',
      category: 'branding',
      price: 1999,
      unit: 'per set',
      stock: 'In Stock',
      image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzd8MHwxfHNlYXJjaHwxfHxmYXJtJTIwZnJlc2h8ZW58MHx8fHwxNzcxNTMzMzY3fDA&ixlib=rb-4.1.0&q=85',
      description: 'Professional store signage',
    },
  ];

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-secondary/10 via-primary/5 to-accent/5 px-6 pt-8 pb-6 rounded-b-3xl gradient-mesh">
        <div className="flex items-center justify-between mb-6">
          <div>
            <Badge className="bg-secondary/10 text-secondary border-0 backdrop-blur-sm mb-3">
              <Sparkles className="w-3 h-3 mr-1" />
              Shop Now
            </Badge>
            <h1 className="text-3xl font-bold text-foreground mb-1">Inventory</h1>
            <p className="text-muted-foreground text-sm">Order supplies for your franchise</p>
          </div>
          <Button
            onClick={onViewCart}
            className="relative bg-primary hover:bg-primary-dark text-primary-foreground shadow-lg hover-glow"
            size="icon"
          >
            <ShoppingCart className="w-5 h-5" />
            {cartItemsCount > 0 && (
              <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 bg-secondary text-xs pulse-glow">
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
            className="pl-10 bg-card/80 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-colors"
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
              className={`flex-shrink-0 hover-scale ${
                selectedCategory === category.id
                  ? 'bg-primary text-primary-foreground shadow-md'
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
          {filteredProducts.map((product, index) => (
            <Card
              key={product.id}
              className="p-0 border-border/50 hover-lift cursor-pointer overflow-hidden group"
              onClick={() => onSelectProduct(product)}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="aspect-square relative overflow-hidden image-overlay">
                <img 
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 right-2">
                  <Badge 
                    variant="outline" 
                    className={`text-xs backdrop-blur-sm ${
                      product.stock === 'Low Stock' 
                        ? 'bg-warning/90 border-warning text-warning-foreground' 
                        : 'bg-success/90 border-success text-success-foreground'
                    }`}
                  >
                    {product.stock}
                  </Badge>
                </div>
              </div>
              <div className="p-3">
                <h3 className="font-semibold text-sm text-foreground mb-1 line-clamp-2 group-hover:text-primary transition-colors">
                  {product.name}
                </h3>
                <p className="text-xs text-muted-foreground mb-2">{product.unit}</p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-primary">₹{product.price}</span>
                  <Button 
                    size="sm" 
                    className="bg-primary hover:bg-primary-dark text-primary-foreground h-8 px-3 hover-glow"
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
