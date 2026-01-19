import { useState } from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Switch } from "../components/ui/switch";
import { Label } from "../components/ui/label";
import { Check, X, Info } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../components/ui/tooltip";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

const plans = [
  {
    id: "hot-desk",
    name: "Hot Desk",
    description: "Flexible workspace for freelancers",
    monthlyPrice: 199,
    yearlyPrice: 1990,
    features: [
      { name: "Access to shared desks", included: true },
      { name: "High-speed internet", included: true },
      { name: "Common area access", included: true },
      { name: "Free refreshments", included: true },
      { name: "Mail handling", included: false },
      { name: "Meeting room credits", included: false, info: "5 hours/month" },
      { name: "Private office", included: false },
      { name: "Dedicated phone line", included: false }
    ]
  },
  {
    id: "dedicated",
    name: "Dedicated Desk",
    description: "Your own desk in shared space",
    monthlyPrice: 349,
    yearlyPrice: 3490,
    popular: true,
    features: [
      { name: "Access to shared desks", included: true },
      { name: "High-speed internet", included: true },
      { name: "Common area access", included: true },
      { name: "Free refreshments", included: true },
      { name: "Mail handling", included: true },
      { name: "Meeting room credits", included: true, info: "10 hours/month" },
      { name: "Private office", included: false },
      { name: "Dedicated phone line", included: false }
    ]
  },
  {
    id: "private",
    name: "Private Office",
    description: "Secure office for teams",
    monthlyPrice: 799,
    yearlyPrice: 7990,
    features: [
      { name: "Access to shared desks", included: true },
      { name: "High-speed internet", included: true },
      { name: "Common area access", included: true },
      { name: "Free refreshments", included: true },
      { name: "Mail handling", included: true },
      { name: "Meeting room credits", included: true, info: "Unlimited" },
      { name: "Private office", included: true },
      { name: "Dedicated phone line", included: true }
    ]
  }
];

const addons = [
  { id: "parking", name: "Reserved Parking", price: 50 },
  { id: "locker", name: "Storage Locker", price: 30 },
  { id: "printing", name: "Printing Package", price: 25 },
  { id: "meeting", name: "Extra Meeting Hours", price: 100 }
];

export function PricingPage() {
  const [isYearly, setIsYearly] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("");
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  const calculateTotal = () => {
    if (!selectedPlan) return 0;
    const plan = plans.find(p => p.id === selectedPlan);
    if (!plan) return 0;

    const planPrice = isYearly ? plan.yearlyPrice / 12 : plan.monthlyPrice;
    const addonsPrice = selectedAddons.reduce((sum, addonId) => {
      const addon = addons.find(a => a.id === addonId);
      return sum + (addon?.price || 0);
    }, 0);

    return planPrice + addonsPrice;
  };

  const toggleAddon = (addonId: string) => {
    setSelectedAddons(prev =>
      prev.includes(addonId)
        ? prev.filter(id => id !== addonId)
        : [...prev, addonId]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-gray-900 mb-4">Choose Your Plan</h1>
          <p className="text-gray-600 mb-8">
            Flexible pricing to match your needs
          </p>

          <div className="flex items-center justify-center gap-4">
            <Label htmlFor="billing-toggle" className={!isYearly ? '' : 'text-gray-500'}>
              Monthly
            </Label>
            <Switch
              id="billing-toggle"
              checked={isYearly}
              onCheckedChange={setIsYearly}
            />
            <Label htmlFor="billing-toggle" className={isYearly ? '' : 'text-gray-500'}>
              Yearly
            </Label>
            {isYearly && (
              <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                Save 17%
              </span>
            )}
          </div>
        </div>

        <Tabs defaultValue="plans" className="mb-8">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
            <TabsTrigger value="plans">Plans</TabsTrigger>
            <TabsTrigger value="compare">Compare Features</TabsTrigger>
          </TabsList>

          <TabsContent value="plans">
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {plans.map((plan) => (
                <Card
                  key={plan.id}
                  className={`relative cursor-pointer transition-all ${
                    selectedPlan === plan.id
                      ? 'border-blue-600 border-2 shadow-lg'
                      : plan.popular
                      ? 'border-blue-600 border-2'
                      : ''
                  }`}
                  onClick={() => setSelectedPlan(plan.id)}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-sm">
                      Most Popular
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle>{plan.name}</CardTitle>
                    <CardDescription>{plan.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-6">
                      <div className="flex items-baseline">
                        <span className="text-gray-900">
                          ${isYearly ? Math.round(plan.yearlyPrice / 12) : plan.monthlyPrice}
                        </span>
                        <span className="text-gray-600 ml-2">/month</span>
                      </div>
                      {isYearly && (
                        <p className="text-sm text-gray-500 mt-1">
                          Billed ${plan.yearlyPrice} annually
                        </p>
                      )}
                    </div>

                    <Button
                      className="w-full mb-6"
                      variant={selectedPlan === plan.id ? "default" : "outline"}
                    >
                      {selectedPlan === plan.id ? "Selected" : "Select Plan"}
                    </Button>

                    <ul className="space-y-3">
                      {plan.features.map((feature) => (
                        <li key={feature.name} className="flex items-start gap-3">
                          {feature.included ? (
                            <Check className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                          ) : (
                            <X className="h-5 w-5 text-gray-300 flex-shrink-0 mt-0.5" />
                          )}
                          <span className={feature.included ? 'text-gray-900' : 'text-gray-400'}>
                            {feature.name}
                          </span>
                          {feature.info && (
                            <TooltipProvider>
                              <Tooltip>
                                <TooltipTrigger>
                                  <Info className="h-4 w-4 text-gray-400" />
                                </TooltipTrigger>
                                <TooltipContent>
                                  <p>{feature.info}</p>
                                </TooltipContent>
                              </Tooltip>
                            </TooltipProvider>
                          )}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="compare">
            <Card>
              <CardContent className="pt-6">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-4 px-4">Feature</th>
                        {plans.map(plan => (
                          <th key={plan.id} className="text-center py-4 px-4">
                            {plan.name}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {plans[0].features.map((_, index) => (
                        <tr key={index} className="border-b">
                          <td className="py-4 px-4 text-gray-900">
                            {plans[0].features[index].name}
                          </td>
                          {plans.map(plan => (
                            <td key={plan.id} className="text-center py-4 px-4">
                              {plan.features[index].included ? (
                                <Check className="h-5 w-5 text-green-600 mx-auto" />
                              ) : (
                                <X className="h-5 w-5 text-gray-300 mx-auto" />
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {selectedPlan && (
          <Card>
            <CardHeader>
              <CardTitle>Add-ons</CardTitle>
              <CardDescription>Enhance your membership with optional extras</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                {addons.map((addon) => (
                  <Card
                    key={addon.id}
                    className={`cursor-pointer transition-all ${
                      selectedAddons.includes(addon.id)
                        ? 'border-blue-600 border-2 bg-blue-50'
                        : 'hover:border-gray-400'
                    }`}
                    onClick={() => toggleAddon(addon.id)}
                  >
                    <CardContent className="flex items-center justify-between pt-6">
                      <div>
                        <h3 className="text-gray-900">{addon.name}</h3>
                        <p className="text-gray-600">${addon.price}/month</p>
                      </div>
                      {selectedAddons.includes(addon.id) && (
                        <Check className="h-6 w-6 text-blue-600" />
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600">Plan:</span>
                  <span className="text-gray-900">
                    ${isYearly
                      ? Math.round(plans.find(p => p.id === selectedPlan)?.yearlyPrice! / 12)
                      : plans.find(p => p.id === selectedPlan)?.monthlyPrice}/month
                  </span>
                </div>
                {selectedAddons.length > 0 && (
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-600">Add-ons:</span>
                    <span className="text-gray-900">
                      ${selectedAddons.reduce((sum, id) => sum + (addons.find(a => a.id === id)?.price || 0), 0)}/month
                    </span>
                  </div>
                )}
                <div className="border-t pt-4 mt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-900">Total per month:</span>
                    <span className="text-gray-900">${calculateTotal()}</span>
                  </div>
                </div>
                <Button className="w-full mt-6">
                  Continue to Checkout
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}