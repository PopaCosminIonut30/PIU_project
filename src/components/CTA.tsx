import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { MapPin, Phone, Mail } from "lucide-react";
import { useNavigation } from "../context/NavigationContext";
import { toast } from "sonner@2.0.3";

export function CTA() {
  const { navigateTo } = useNavigation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Tour request submitted! We'll contact you shortly.");
    navigateTo("booking");
  };

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div>
              <h2 className="text-gray-900 mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-gray-600">
                Schedule a tour of our space and experience the CoSpace difference. We'll show you around and help you find the perfect workspace solution.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-gray-900">Visit Us</p>
                  <p className="text-gray-600">123 Innovation Street, Tech District, CA 94102</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-gray-900">Call Us</p>
                  <p className="text-gray-600">(555) 123-4567</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-gray-900">Email Us</p>
                  <p className="text-gray-600">hello@cospace.com</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-8 rounded-2xl">
            <h3 className="text-gray-900 mb-6">Book Your Free Tour</h3>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="block text-gray-700 mb-2" htmlFor="name">
                  Full Name
                </label>
                <Input id="name" placeholder="John Doe" />
              </div>

              <div>
                <label className="block text-gray-700 mb-2" htmlFor="email">
                  Email Address
                </label>
                <Input id="email" type="email" placeholder="john@example.com" />
              </div>

              <div>
                <label className="block text-gray-700 mb-2" htmlFor="phone">
                  Phone Number
                </label>
                <Input id="phone" type="tel" placeholder="(555) 123-4567" />
              </div>

              <div>
                <label className="block text-gray-700 mb-2" htmlFor="workspace">
                  Interested In
                </label>
                <select
                  id="workspace"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option>Hot Desk</option>
                  <option>Dedicated Desk</option>
                  <option>Private Office</option>
                </select>
              </div>

              <Button type="submit" className="w-full">
                Schedule Tour
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}