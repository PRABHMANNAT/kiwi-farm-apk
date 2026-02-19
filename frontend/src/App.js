import React, { useState } from 'react';
import { Home, BookOpen, ShoppingCart, User } from 'lucide-react';
import HomePage from './pages/HomePage';
import LearnPage from './pages/LearnPage';
import OrderPage from './pages/OrderPage';
import ProfilePage from './pages/ProfilePage';
import ModuleDetail from './pages/ModuleDetail';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import { Toaster } from './components/ui/sonner';

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedModule, setSelectedModule] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product, quantity) => {
    const existingItem = cartItems.find(item => item.id === product.id);
    if (existingItem) {
      setCartItems(cartItems.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + quantity }
          : item
      ));
    } else {
      setCartItems([...cartItems, { ...product, quantity }]);
    }
  };

  const updateCartQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      setCartItems(cartItems.filter(item => item.id !== productId));
    } else {
      setCartItems(cartItems.map(item => 
        item.id === productId ? { ...item, quantity } : item
      ));
    }
  };

  const removeFromCart = (productId) => {
    setCartItems(cartItems.filter(item => item.id !== productId));
  };

  const renderPage = () => {
    if (selectedModule) {
      return (
        <ModuleDetail 
          module={selectedModule} 
          onBack={() => setSelectedModule(null)} 
        />
      );
    }
    
    if (selectedProduct) {
      return (
        <ProductDetail 
          product={selectedProduct} 
          onBack={() => setSelectedProduct(null)}
          onAddToCart={addToCart}
          onViewCart={() => setCurrentPage('cart')}
        />
      );
    }

    if (currentPage === 'cart') {
      return (
        <Cart 
          items={cartItems}
          onBack={() => setCurrentPage('order')}
          onUpdateQuantity={updateCartQuantity}
          onRemoveItem={removeFromCart}
        />
      );
    }

    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'learn':
        return <LearnPage onSelectModule={setSelectedModule} />;
      case 'order':
        return (
          <OrderPage 
            onSelectProduct={setSelectedProduct}
            onViewCart={() => setCurrentPage('cart')}
            cartItemsCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
          />
        );
      case 'profile':
        return <ProfilePage />;
      default:
        return <HomePage />;
    }
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'learn', label: 'Learn', icon: BookOpen },
    { id: 'order', label: 'Order', icon: ShoppingCart },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  const showBottomNav = !selectedModule && !selectedProduct && currentPage !== 'cart';

  return (
    <div className="mobile-container bg-gradient-to-b from-muted/30 to-background">
      <div className="safe-bottom">
        {renderPage()}
      </div>
      
      {showBottomNav && (
        <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50">
          <div className="max-w-[480px] mx-auto px-2 py-2">
            <div className="flex items-center justify-around">
              {navItems.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setCurrentPage(id)}
                  className={`flex flex-col items-center justify-center px-4 py-2 rounded-lg transition-all duration-300 ${
                    currentPage === id
                      ? 'text-primary'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Icon 
                    className={`w-6 h-6 mb-1 transition-transform ${
                      currentPage === id ? 'scale-110' : ''
                    }`} 
                  />
                  <span className="text-xs font-medium">{label}</span>
                  {currentPage === id && (
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary rounded-full" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </nav>
      )}
      
      <Toaster richColors closeButton position="top-center" />
    </div>
  );
};

export default App;
