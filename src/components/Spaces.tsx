import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Check } from "lucide-react";
import { useNavigation } from "../context/NavigationContext";

const spaces = [
  {
    title: "Hot Desk",
    image: "https://images.unsplash.com/photo-1623679072629-3aaa0192a391?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjB3b3Jrc3BhY2UlMjBkZXNrfGVufDF8fHx8MTc2MjcwOTI0NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Flexible workspace for freelancers and remote workers",
    features: [
      "Access to shared desks",
      "High-speed internet",
      "Common area access",
      "Free refreshments"
    ],
    price: "$199/month"
  },
  {
    title: "Dedicated Desk",
    image: "https://images.unsplash.com/photo-1637665662134-db459c1bbb46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWV0aW5nJTIwcm9vbSUyMG9mZmljZXxlbnwxfHx8fDE3NjI3MTkyMTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Your own desk in a shared office environment",
    features: [
      "Reserved desk space",
      "Personal storage locker",
      "Meeting room credits",
      "Mail handling service"
    ],
    price: "$349/month",
    popular: true
  },
  {
    title: "Private Office",
    image: "https://images.unsplash.com/photo-1716703435698-031227389c1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcml2YXRlJTIwb2ZmaWNlJTIwc3BhY2V8ZW58MXx8fHwxNzYyODEyMTQwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Secure private office for teams of 1-10 people",
    features: [
      "Lockable private office",
      "Customizable workspace",
      "Unlimited meeting rooms",
      "Dedicated phone line"
    ],
    price: "$799/month"
  }
];

export function Spaces() {
  const { navigateTo } = useNavigation();

  return (
    <section id="spaces" className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-gray-900 mb-4">
            Choose Your Perfect Workspace
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            From flexible hot desks to private offices, we have the perfect solution for your needs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {spaces.map((space) => (
            <Card key={space.title} className={`relative ${space.popular ? 'border-blue-600 border-2' : ''}`}>
              {space.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-sm">
                  Most Popular
                </div>
              )}
              <div className="aspect-[4/3] overflow-hidden rounded-t-lg">
                <ImageWithFallback
                  src={space.image}
                  alt={space.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader>
                <CardTitle>{space.title}</CardTitle>
                <CardDescription>{space.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className="text-gray-900 mb-1">{space.price}</div>
                  <p className="text-gray-500 text-sm">per person</p>
                </div>
                
                <ul className="space-y-3">
                  {space.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button className="w-full" variant={space.popular ? "default" : "outline"} onClick={() => navigateTo("pricing")}>
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}