import { Button } from "./ui/button";
import { Menu } from "lucide-react";
import { useState } from "react";
import { useNavigation } from "../context/NavigationContext";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { navigateTo } = useNavigation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 cursor-pointer" onClick={() => navigateTo("home")}>
            <h1 className="text-blue-600">CoSpace</h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <button onClick={() => navigateTo("booking")} className="text-gray-700 hover:text-blue-600 transition-colors">
              Tours
            </button>
            <button onClick={() => navigateTo("map")} className="text-gray-700 hover:text-blue-600 transition-colors">
              Reserve
            </button>
            <button onClick={() => navigateTo("resources")} className="text-gray-700 hover:text-blue-600 transition-colors">
              Resources
            </button>
            <button onClick={() => navigateTo("reviews")} className="text-gray-700 hover:text-blue-600 transition-colors">
              Reviews
            </button>
            <button onClick={() => navigateTo("pricing")} className="text-gray-700 hover:text-blue-600 transition-colors">
              Pricing
            </button>
            <Button variant="default" onClick={() => navigateTo("dashboard")}>Member Login</Button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu className="h-6 w-6 text-gray-700" />
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-4">
            <button
              onClick={() => { navigateTo("booking"); setMobileMenuOpen(false); }}
              className="block w-full text-left text-gray-700 hover:text-blue-600 transition-colors"
            >
              Tours
            </button>
            <button
              onClick={() => { navigateTo("map"); setMobileMenuOpen(false); }}
              className="block w-full text-left text-gray-700 hover:text-blue-600 transition-colors"
            >
              Reserve Space
            </button>
            <button
              onClick={() => { navigateTo("resources"); setMobileMenuOpen(false); }}
              className="block w-full text-left text-gray-700 hover:text-blue-600 transition-colors"
            >
              Resources
            </button>
            <button
              onClick={() => { navigateTo("reviews"); setMobileMenuOpen(false); }}
              className="block w-full text-left text-gray-700 hover:text-blue-600 transition-colors"
            >
              Reviews
            </button>
            <button
              onClick={() => { navigateTo("pricing"); setMobileMenuOpen(false); }}
              className="block w-full text-left text-gray-700 hover:text-blue-600 transition-colors"
            >
              Pricing
            </button>
            <Button variant="default" className="w-full" onClick={() => { navigateTo("dashboard"); setMobileMenuOpen(false); }}>
              Member Login
            </Button>
          </div>
        )}
      </nav>
    </header>
  );
}