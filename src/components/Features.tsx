import { Wifi, Coffee, Printer, Shield, Users, Clock } from "lucide-react";

const features = [
  {
    icon: Wifi,
    title: "High-Speed WiFi",
    description: "Lightning-fast fiber optic internet with backup connections for uninterrupted work."
  },
  {
    icon: Coffee,
    title: "Free Refreshments",
    description: "Complimentary coffee, tea, and snacks available throughout the day."
  },
  {
    icon: Printer,
    title: "Office Equipment",
    description: "Access to printers, scanners, and other essential office equipment."
  },
  {
    icon: Shield,
    title: "Secure Access",
    description: "24/7 security with keycard access and monitored surveillance systems."
  },
  {
    icon: Users,
    title: "Community Events",
    description: "Regular networking events, workshops, and social gatherings."
  },
  {
    icon: Clock,
    title: "Flexible Hours",
    description: "Round-the-clock access to your workspace whenever inspiration strikes."
  }
];

export function Features() {
  return (
    <section id="features" className="py-16 sm:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-gray-900 mb-4">
            Everything You Need to Succeed
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We provide all the amenities and services you need to focus on what matters most – growing your business.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
