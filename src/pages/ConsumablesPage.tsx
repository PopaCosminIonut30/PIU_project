import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { 
  Coffee, 
  Plus, 
  Minus, 
  ShoppingCart, 
  CreditCard,
  Package,
  Utensils,
  Droplet,
  Cookie,
  Check,
  X
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { Separator } from "../components/ui/separator";

interface Consumable {
  id: string;
  name: string;
  category: "beverages" | "snacks" | "meals" | "supplies";
  price: number;
  description: string;
  inStock: boolean;
  icon: string;
}

const consumables: Consumable[] = [
  // Beverages
  { id: "1", name: "Premium Coffee", category: "beverages", price: 3.50, description: "Freshly brewed artisan coffee", inStock: true, icon: "coffee" },
  { id: "2", name: "Espresso", category: "beverages", price: 2.50, description: "Single shot of rich espresso", inStock: true, icon: "coffee" },
  { id: "3", name: "Cappuccino", category: "beverages", price: 4.00, description: "Espresso with steamed milk foam", inStock: true, icon: "coffee" },
  { id: "4", name: "Cold Brew", category: "beverages", price: 4.50, description: "Smooth, cold-steeped coffee", inStock: true, icon: "coffee" },
  { id: "5", name: "Tea Selection", category: "beverages", price: 2.50, description: "Various herbal and black teas", inStock: true, icon: "coffee" },
  { id: "6", name: "Fresh Juice", category: "beverages", price: 5.00, description: "Organic pressed juice", inStock: true, icon: "droplet" },
  { id: "7", name: "Bottled Water", category: "beverages", price: 2.00, description: "Premium spring water", inStock: true, icon: "droplet" },
  { id: "8", name: "Energy Drink", category: "beverages", price: 3.00, description: "Natural energy boost", inStock: true, icon: "droplet" },
  
  // Snacks
  { id: "9", name: "Protein Bar", category: "snacks", price: 3.00, description: "High-protein energy bar", inStock: true, icon: "cookie" },
  { id: "10", name: "Granola Bar", category: "snacks", price: 2.50, description: "Organic granola with nuts", inStock: true, icon: "cookie" },
  { id: "11", name: "Fresh Fruit", category: "snacks", price: 2.00, description: "Seasonal fresh fruit", inStock: true, icon: "cookie" },
  { id: "12", name: "Mixed Nuts", category: "snacks", price: 4.00, description: "Premium roasted nuts", inStock: true, icon: "cookie" },
  { id: "13", name: "Yogurt Parfait", category: "snacks", price: 4.50, description: "Greek yogurt with granola", inStock: true, icon: "cookie" },
  { id: "14", name: "Cookies (Pack)", category: "snacks", price: 3.50, description: "Freshly baked cookies", inStock: false, icon: "cookie" },
  
  // Meals
  { id: "15", name: "Breakfast Sandwich", category: "meals", price: 6.50, description: "Egg, cheese & choice of protein", inStock: true, icon: "utensils" },
  { id: "16", name: "Salad Bowl", category: "meals", price: 8.00, description: "Fresh greens with protein", inStock: true, icon: "utensils" },
  { id: "17", name: "Sandwich", category: "meals", price: 7.50, description: "Gourmet deli sandwich", inStock: true, icon: "utensils" },
  { id: "18", name: "Pasta Bowl", category: "meals", price: 9.00, description: "Fresh pasta with sauce", inStock: true, icon: "utensils" },
  { id: "19", name: "Soup of the Day", category: "meals", price: 6.00, description: "Homemade daily soup", inStock: true, icon: "utensils" },
  { id: "20", name: "Wrap", category: "meals", price: 7.00, description: "Grilled chicken or veggie wrap", inStock: true, icon: "utensils" },
  
  // Supplies
  { id: "21", name: "Notebook", category: "supplies", price: 5.00, description: "Premium ruled notebook", inStock: true, icon: "package" },
  { id: "22", name: "Pen (Pack of 3)", category: "supplies", price: 4.00, description: "Quality ballpoint pens", inStock: true, icon: "package" },
  { id: "23", name: "Sticky Notes", category: "supplies", price: 3.00, description: "Colorful sticky note set", inStock: true, icon: "package" },
  { id: "24", name: "USB Cable", category: "supplies", price: 12.00, description: "USB-C charging cable", inStock: true, icon: "package" },
];

export function ConsumablesPage() {
  const [cart, setCart] = useState<{ [key: string]: number }>({});
  const [activeCategory, setActiveCategory] = useState<"all" | "beverages" | "snacks" | "meals" | "supplies">("all");

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "coffee":
        return <Coffee className="h-6 w-6" />;
      case "droplet":
        return <Droplet className="h-6 w-6" />;
      case "cookie":
        return <Cookie className="h-6 w-6" />;
      case "utensils":
        return <Utensils className="h-6 w-6" />;
      case "package":
        return <Package className="h-6 w-6" />;
      default:
        return <Package className="h-6 w-6" />;
    }
  };

  const addToCart = (id: string) => {
    setCart(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
    toast.success("Added to cart");
  };

  const removeFromCart = (id: string) => {
    setCart(prev => {
      const newCart = { ...prev };
      if (newCart[id] > 1) {
        newCart[id]--;
      } else {
        delete newCart[id];
      }
      return newCart;
    });
  };

  const clearCart = () => {
    setCart({});
    toast.success("Cart cleared");
  };

  const handleCheckout = () => {
    if (Object.keys(cart).length === 0) {
      toast.error("Your cart is empty");
      return;
    }
    toast.success("Order placed successfully! Pick up at the front desk.");
    setCart({});
  };

  const filteredConsumables = activeCategory === "all" 
    ? consumables 
    : consumables.filter(c => c.category === activeCategory);

  const cartItems = Object.entries(cart).map(([id, quantity]) => {
    const item = consumables.find(c => c.id === id)!;
    return { ...item, quantity };
  });

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <div className="min-h-screen bg-gray-50 py-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-gray-900 mb-2">Consumables & Supplies</h1>
          <p className="text-gray-600">Order refreshments and supplies for pickup at the front desk</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Product Listing */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Browse Products</CardTitle>
                <CardDescription>Select items to add to your cart</CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs value={activeCategory} onValueChange={(v) => setActiveCategory(v as any)}>
                  <TabsList className="mb-6 w-full grid grid-cols-5">
                    <TabsTrigger value="all">All</TabsTrigger>
                    <TabsTrigger value="beverages">Beverages</TabsTrigger>
                    <TabsTrigger value="snacks">Snacks</TabsTrigger>
                    <TabsTrigger value="meals">Meals</TabsTrigger>
                    <TabsTrigger value="supplies">Supplies</TabsTrigger>
                  </TabsList>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredConsumables.map((item) => (
                      <Card 
                        key={item.id} 
                        className={`${!item.inStock ? 'opacity-50' : 'hover:shadow-md'} transition-shadow`}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-start gap-4">
                            <div className="p-3 bg-blue-100 rounded-lg text-blue-600 flex-shrink-0">
                              {getIcon(item.icon)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between mb-1">
                                <h3 className="text-gray-900">{item.name}</h3>
                                {!item.inStock && (
                                  <Badge variant="secondary" className="text-xs">
                                    Out of Stock
                                  </Badge>
                                )}
                              </div>
                              <p className="text-sm text-gray-600 mb-2">{item.description}</p>
                              <div className="flex items-center justify-between">
                                <span className="text-gray-900">${item.price.toFixed(2)}</span>
                                {item.inStock && (
                                  <div className="flex items-center gap-2">
                                    {cart[item.id] > 0 ? (
                                      <div className="flex items-center gap-2">
                                        <Button
                                          size="sm"
                                          variant="outline"
                                          onClick={() => removeFromCart(item.id)}
                                          className="h-8 w-8 p-0"
                                        >
                                          <Minus className="h-3 w-3" />
                                        </Button>
                                        <span className="text-sm w-6 text-center">{cart[item.id]}</span>
                                        <Button
                                          size="sm"
                                          onClick={() => addToCart(item.id)}
                                          className="h-8 w-8 p-0"
                                        >
                                          <Plus className="h-3 w-3" />
                                        </Button>
                                      </div>
                                    ) : (
                                      <Button
                                        size="sm"
                                        onClick={() => addToCart(item.id)}
                                      >
                                        <Plus className="h-3 w-3 mr-1" />
                                        Add
                                      </Button>
                                    )}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Cart */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Your Cart</CardTitle>
                  <Badge variant="secondary">
                    {Object.values(cart).reduce((sum, qty) => sum + qty, 0)} items
                  </Badge>
                </div>
                <CardDescription>Review your order before checkout</CardDescription>
              </CardHeader>
              <CardContent>
                {cartItems.length > 0 ? (
                  <>
                    <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                      {cartItems.map((item) => (
                        <div key={item.id} className="flex items-start gap-3 pb-4 border-b last:border-b-0">
                          <div className="p-2 bg-gray-100 rounded text-gray-600 flex-shrink-0">
                            {getIcon(item.icon)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm text-gray-900 mb-1">{item.name}</h4>
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-gray-600">
                                ${item.price.toFixed(2)} × {item.quantity}
                              </span>
                              <span className="text-sm text-gray-900">
                                ${(item.price * item.quantity).toFixed(2)}
                              </span>
                            </div>
                          </div>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => {
                              const newCart = { ...cart };
                              delete newCart[item.id];
                              setCart(newCart);
                            }}
                            className="h-8 w-8 p-0 flex-shrink-0"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>

                    <Separator className="my-4" />

                    <div className="space-y-2 mb-6">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Subtotal</span>
                        <span className="text-gray-900">${subtotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Tax (8%)</span>
                        <span className="text-gray-900">${tax.toFixed(2)}</span>
                      </div>
                      <Separator className="my-2" />
                      <div className="flex justify-between">
                        <span className="text-gray-900">Total</span>
                        <span className="text-gray-900">${total.toFixed(2)}</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Button className="w-full" onClick={handleCheckout}>
                        <CreditCard className="h-4 w-4 mr-2" />
                        Checkout
                      </Button>
                      <Button variant="outline" className="w-full" onClick={clearCart}>
                        Clear Cart
                      </Button>
                    </div>

                    <div className="mt-4 p-3 bg-blue-50 rounded-lg text-sm text-blue-800">
                      <div className="flex items-start gap-2">
                        <ShoppingCart className="h-4 w-4 mt-0.5 flex-shrink-0" />
                        <p>
                          Orders will be charged to your member account. Pick up at the front desk within 15 minutes.
                        </p>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-12 text-gray-500">
                    <ShoppingCart className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                    <p>Your cart is empty</p>
                    <p className="text-sm mt-2">Add items to get started</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Quick Info */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="text-lg">How It Works</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <div className="p-1.5 bg-blue-100 rounded-full text-blue-600 flex-shrink-0">
                    <Check className="h-3 w-3" />
                  </div>
                  <p className="text-gray-600">Browse and add items to your cart</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-1.5 bg-blue-100 rounded-full text-blue-600 flex-shrink-0">
                    <Check className="h-3 w-3" />
                  </div>
                  <p className="text-gray-600">Checkout and confirm your order</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-1.5 bg-blue-100 rounded-full text-blue-600 flex-shrink-0">
                    <Check className="h-3 w-3" />
                  </div>
                  <p className="text-gray-600">Pick up at front desk within 15 mins</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-1.5 bg-blue-100 rounded-full text-blue-600 flex-shrink-0">
                    <Check className="h-3 w-3" />
                  </div>
                  <p className="text-gray-600">Charges added to monthly statement</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
