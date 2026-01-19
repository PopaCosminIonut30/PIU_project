import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ArrowRight } from "lucide-react";
import { useNavigation } from "../context/NavigationContext";

export function Hero() {
  const { navigateTo } = useNavigation();

  return (
    <section className="relative pt-24 pb-16 sm:pt-32 sm:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-gray-900">
                Your Workspace,<br />Reimagined
              </h1>
              <p className="text-gray-600 max-w-lg">
                Join a vibrant community of innovators, creators, and entrepreneurs in our premium coworking spaces designed to inspire productivity and collaboration.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="group" onClick={() => navigateTo("booking")}>
                Book a Tour
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigateTo("pricing")}>
                View Pricing
              </Button>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div>
                <div className="text-gray-900">500+</div>
                <div className="text-gray-600">Active Members</div>
              </div>
              <div className="h-12 w-px bg-gray-300" />
              <div>
                <div className="text-gray-900">5 Locations</div>
                <div className="text-gray-600">Across the City</div>
              </div>
              <div className="h-12 w-px bg-gray-300" />
              <div>
                <div className="text-gray-900">24/7 Access</div>
                <div className="text-gray-600">Always Open</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1626187777040-ffb7cb2c5450?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjb3dvcmtpbmclMjBzcGFjZXxlbnwxfHx8fDE3NjI3OTk4MjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Modern coworking space"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-blue-600 text-white p-6 rounded-xl shadow-xl max-w-xs">
              <p className="text-sm opacity-90">New Member Offer</p>
              <p>First Month 50% Off</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}