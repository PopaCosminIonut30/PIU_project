import { useState } from "react";
import { Calendar } from "../components/ui/calendar";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Progress } from "../components/ui/progress";
import { ArrowLeft, ArrowRight, Check, Clock, MapPin } from "lucide-react";

const locations = [
  { id: "downtown", name: "Downtown Hub", address: "123 Innovation St" },
  { id: "tech", name: "Tech District", address: "456 Silicon Ave" },
  { id: "creative", name: "Creative Quarter", address: "789 Design Blvd" }
];

const timeSlots = [
  "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"
];

export function BookingPage() {
  const [step, setStep] = useState(1);
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: ""
  });

  const progress = (step / 4) * 100;

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = () => {
    alert("Tour booked successfully! (This is a prototype - no actual booking created)");
    // Reset form
    setStep(1);
    setSelectedLocation("");
    setSelectedDate(undefined);
    setSelectedTime("");
    setFormData({ name: "", email: "", phone: "", company: "" });
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return selectedLocation !== "";
      case 2:
        return selectedDate !== undefined;
      case 3:
        return selectedTime !== "";
      case 4:
        return formData.name && formData.email && formData.phone;
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-gray-900 mb-2">Book Your Tour</h1>
          <p className="text-gray-600">Schedule a visit to explore our coworking spaces</p>
        </div>

        <div className="mb-8">
          <Progress value={progress} className="h-2" />
          <div className="flex justify-between mt-4">
            <div className={`text-sm ${step >= 1 ? 'text-blue-600' : 'text-gray-400'}`}>
              Location
            </div>
            <div className={`text-sm ${step >= 2 ? 'text-blue-600' : 'text-gray-400'}`}>
              Date
            </div>
            <div className={`text-sm ${step >= 3 ? 'text-blue-600' : 'text-gray-400'}`}>
              Time
            </div>
            <div className={`text-sm ${step >= 4 ? 'text-blue-600' : 'text-gray-400'}`}>
              Details
            </div>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>
              Step {step} of 4: {
                step === 1 ? "Choose Location" :
                step === 2 ? "Select Date" :
                step === 3 ? "Pick Time" :
                "Your Information"
              }
            </CardTitle>
            <CardDescription>
              {step === 1 && "Select which location you'd like to visit"}
              {step === 2 && "Choose your preferred tour date"}
              {step === 3 && "Select a convenient time slot"}
              {step === 4 && "Tell us a bit about yourself"}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Step 1: Location Selection */}
            {step === 1 && (
              <div className="space-y-4">
                {locations.map((location) => (
                  <Card
                    key={location.id}
                    className={`cursor-pointer transition-all ${
                      selectedLocation === location.id
                        ? 'border-blue-600 border-2 bg-blue-50'
                        : 'hover:border-gray-400'
                    }`}
                    onClick={() => setSelectedLocation(location.id)}
                  >
                    <CardContent className="flex items-start gap-4 pt-6">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <MapPin className="h-5 w-5 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-gray-900 mb-1">{location.name}</h3>
                        <p className="text-gray-600">{location.address}</p>
                      </div>
                      {selectedLocation === location.id && (
                        <Check className="h-6 w-6 text-blue-600" />
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {/* Step 2: Date Selection */}
            {step === 2 && (
              <div className="flex justify-center">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  disabled={(date) => date < new Date()}
                  className="rounded-md border"
                />
              </div>
            )}

            {/* Step 3: Time Selection */}
            {step === 3 && (
              <div className="grid grid-cols-3 gap-3">
                {timeSlots.map((time) => (
                  <Button
                    key={time}
                    variant={selectedTime === time ? "default" : "outline"}
                    className="h-auto py-4"
                    onClick={() => setSelectedTime(time)}
                  >
                    <Clock className="h-4 w-4 mr-2" />
                    {time}
                  </Button>
                ))}
              </div>
            )}

            {/* Step 4: Contact Information */}
            {step === 4 && (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="(555) 123-4567"
                  />
                </div>
                <div>
                  <Label htmlFor="company">Company (Optional)</Label>
                  <Input
                    id="company"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="Acme Inc."
                  />
                </div>

                {/* Summary */}
                <Card className="bg-gray-50">
                  <CardHeader>
                    <CardTitle className="text-lg">Tour Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Location:</span>
                      <span className="text-gray-900">
                        {locations.find(l => l.id === selectedLocation)?.name}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Date:</span>
                      <span className="text-gray-900">
                        {selectedDate?.toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Time:</span>
                      <span className="text-gray-900">{selectedTime}</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-6">
              <Button
                variant="outline"
                onClick={handleBack}
                disabled={step === 1}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              
              {step < 4 ? (
                <Button
                  onClick={handleNext}
                  disabled={!canProceed()}
                >
                  Next
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  disabled={!canProceed()}
                >
                  <Check className="h-4 w-4 mr-2" />
                  Confirm Booking
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}