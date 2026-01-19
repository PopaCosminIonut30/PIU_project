import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { MapPin, Star, BookOpen, ShoppingCart, Calendar, ArrowRight } from "lucide-react";
import { useNavigation } from "../context/NavigationContext";

const quickLinks = [
  {
    icon: Calendar,
    title: "Book a Tour",
    description: "Schedule a visit to explore our coworking spaces",
    page: "booking" as const,
    color: "blue"
  },
  {
    icon: MapPin,
    title: "Reserve a Space",
    description: "Interactive map to reserve desks and meeting rooms",
    page: "map" as const,
    color: "green"
  },
  {
    icon: ShoppingCart,
    title: "Order Consumables",
    description: "Browse and order refreshments and supplies",
    page: "consumables" as const,
    color: "purple"
  },
  {
    icon: BookOpen,
    title: "Resource Library",
    description: "Access guides, templates, events, and more",
    page: "resources" as const,
    color: "orange"
  },
  {
    icon: Star,
    title: "Member Reviews",
    description: "Read reviews and share your experience",
    page: "reviews" as const,
    color: "yellow"
  }
];

export function QuickLinks() {
  const { navigateTo } = useNavigation();

  const getColorClasses = (color: string) => {
    switch (color) {
      case "blue":
        return "bg-blue-100 text-blue-600";
      case "green":
        return "bg-green-100 text-green-600";
      case "purple":
        return "bg-purple-100 text-purple-600";
      case "orange":
        return "bg-orange-100 text-orange-600";
      case "yellow":
        return "bg-yellow-100 text-yellow-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-gray-900 mb-4">
            Explore Our Services
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Everything you need in one place - from booking tours to ordering supplies
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {quickLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Card 
                key={link.title}
                className="hover:shadow-lg transition-shadow cursor-pointer group"
                onClick={() => navigateTo(link.page)}
              >
                <CardHeader>
                  <div className={`w-12 h-12 ${getColorClasses(link.color)} rounded-lg flex items-center justify-center mb-3`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-lg">{link.title}</CardTitle>
                  <CardDescription>{link.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button 
                    variant="ghost" 
                    className="w-full justify-between group-hover:bg-gray-100"
                  >
                    Learn More
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
