import { useState } from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Calendar } from "../components/ui/calendar";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Check, X, Users, Monitor, Wifi, Coffee } from "lucide-react";
import { toast } from "sonner@2.0.3";

type SpaceType = "desk" | "room";
type SpaceStatus = "available" | "occupied" | "reserved";

interface Space {
  id: string;
  type: SpaceType;
  name: string;
  status: SpaceStatus;
  capacity?: number;
  amenities?: string[];
  position: { x: number; y: number; width: number; height: number };
}

const spaces: Space[] = [
  // Desks (Row 1)
  { id: "desk-1", type: "desk", name: "Desk 1", status: "available", position: { x: 50, y: 100, width: 60, height: 60 } },
  { id: "desk-2", type: "desk", name: "Desk 2", status: "occupied", position: { x: 130, y: 100, width: 60, height: 60 } },
  { id: "desk-3", type: "desk", name: "Desk 3", status: "available", position: { x: 210, y: 100, width: 60, height: 60 } },
  { id: "desk-4", type: "desk", name: "Desk 4", status: "reserved", position: { x: 290, y: 100, width: 60, height: 60 } },
  { id: "desk-5", type: "desk", name: "Desk 5", status: "available", position: { x: 370, y: 100, width: 60, height: 60 } },
  
  // Desks (Row 2)
  { id: "desk-6", type: "desk", name: "Desk 6", status: "available", position: { x: 50, y: 180, width: 60, height: 60 } },
  { id: "desk-7", type: "desk", name: "Desk 7", status: "available", position: { x: 130, y: 180, width: 60, height: 60 } },
  { id: "desk-8", type: "desk", name: "Desk 8", status: "occupied", position: { x: 210, y: 180, width: 60, height: 60 } },
  { id: "desk-9", type: "desk", name: "Desk 9", status: "available", position: { x: 290, y: 180, width: 60, height: 60 } },
  { id: "desk-10", type: "desk", name: "Desk 10", status: "available", position: { x: 370, y: 180, width: 60, height: 60 } },
  
  // Meeting Rooms
  { id: "room-1", type: "room", name: "Innovation Room", status: "available", capacity: 6, amenities: ["Monitor", "WiFi", "Whiteboard"], position: { x: 500, y: 100, width: 140, height: 100 } },
  { id: "room-2", type: "room", name: "Focus Pod", status: "occupied", capacity: 2, amenities: ["Monitor", "WiFi"], position: { x: 660, y: 100, width: 100, height: 100 } },
  { id: "room-3", type: "room", name: "Conference Hall", status: "available", capacity: 12, amenities: ["Monitor", "WiFi", "Coffee", "Projector"], position: { x: 500, y: 220, width: 260, height: 120 } },
  
  // Desks (Row 3 - back area)
  { id: "desk-11", type: "desk", name: "Desk 11", status: "available", position: { x: 50, y: 300, width: 60, height: 60 } },
  { id: "desk-12", type: "desk", name: "Desk 12", status: "occupied", position: { x: 130, y: 300, width: 60, height: 60 } },
  { id: "desk-13", type: "desk", name: "Desk 13", status: "available", position: { x: 210, y: 300, width: 60, height: 60 } },
  { id: "desk-14", type: "desk", name: "Desk 14", status: "available", position: { x: 290, y: 300, width: 60, height: 60 } },
  { id: "desk-15", type: "desk", name: "Desk 15", status: "reserved", position: { x: 370, y: 300, width: 60, height: 60 } },
];

export function MapReservationPage() {
  const [selectedSpace, setSelectedSpace] = useState<Space | null>(null);
  const [reservationType, setReservationType] = useState<"hourly" | "daily">("hourly");
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [duration, setDuration] = useState<string>("1");
  const [activeFilter, setActiveFilter] = useState<SpaceType | "all">("all");

  const getStatusColor = (status: SpaceStatus) => {
    switch (status) {
      case "available":
        return "fill-green-500 stroke-green-600";
      case "occupied":
        return "fill-red-500 stroke-red-600";
      case "reserved":
        return "fill-yellow-500 stroke-yellow-600";
    }
  };

  const handleSpaceClick = (space: Space) => {
    if (space.status === "available") {
      setSelectedSpace(space);
    } else {
      toast.error(`${space.name} is currently ${space.status}`);
    }
  };

  const handleReservation = () => {
    if (!selectedSpace || !selectedDate || !selectedTime) {
      toast.error("Please complete all fields");
      return;
    }

    toast.success(`${selectedSpace.name} reserved successfully for ${selectedDate.toLocaleDateString()} at ${selectedTime}`);
    setSelectedSpace(null);
    setSelectedTime("");
  };

  const filteredSpaces = activeFilter === "all" 
    ? spaces 
    : spaces.filter(s => s.type === activeFilter);

  const availableCount = spaces.filter(s => s.status === "available").length;
  const occupiedCount = spaces.filter(s => s.status === "occupied").length;

  return (
    <div className="min-h-screen bg-gray-50 py-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-gray-900 mb-2">Reserve Your Space</h1>
          <p className="text-gray-600">Select a desk or meeting room on the map below</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Map View */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Floor Plan - Downtown Hub</CardTitle>
                    <CardDescription>Click on an available space to reserve</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant={activeFilter === "all" ? "default" : "outline"}
                      onClick={() => setActiveFilter("all")}
                    >
                      All
                    </Button>
                    <Button
                      size="sm"
                      variant={activeFilter === "desk" ? "default" : "outline"}
                      onClick={() => setActiveFilter("desk")}
                    >
                      Desks
                    </Button>
                    <Button
                      size="sm"
                      variant={activeFilter === "room" ? "default" : "outline"}
                      onClick={() => setActiveFilter("room")}
                    >
                      Rooms
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {/* Legend */}
                <div className="flex gap-6 mb-6 pb-4 border-b">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-green-500 rounded"></div>
                    <span className="text-sm text-gray-600">Available ({availableCount})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-red-500 rounded"></div>
                    <span className="text-sm text-gray-600">Occupied ({occupiedCount})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-yellow-500 rounded"></div>
                    <span className="text-sm text-gray-600">Reserved</span>
                  </div>
                </div>

                {/* Interactive Map */}
                <div className="relative w-full h-[500px] bg-gray-100 rounded-lg border-2 border-gray-300 overflow-auto">
                  <svg width="800" height="400" className="w-full h-full">
                    {/* Background elements */}
                    <rect x="20" y="20" width="760" height="360" fill="#f9fafb" stroke="#e5e7eb" strokeWidth="2" />
                    
                    {/* Entrance */}
                    <rect x="350" y="20" width="100" height="10" fill="#3b82f6" />
                    <text x="400" y="15" textAnchor="middle" className="text-xs" fill="#6b7280">Entrance</text>
                    
                    {/* Spaces */}
                    {filteredSpaces.map((space) => (
                      <g
                        key={space.id}
                        onClick={() => handleSpaceClick(space)}
                        className={space.status === "available" ? "cursor-pointer" : "cursor-not-allowed"}
                      >
                        <rect
                          x={space.position.x}
                          y={space.position.y}
                          width={space.position.width}
                          height={space.position.height}
                          className={`${getStatusColor(space.status)} transition-all hover:opacity-80`}
                          rx="4"
                          strokeWidth="2"
                        />
                        {space.type === "desk" && (
                          <circle
                            cx={space.position.x + space.position.width / 2}
                            cy={space.position.y + space.position.height / 2}
                            r="15"
                            fill="white"
                            opacity="0.8"
                          />
                        )}
                        {space.type === "room" && space.capacity && (
                          <g>
                            <rect
                              x={space.position.x + 10}
                              y={space.position.y + 10}
                              width="30"
                              height="20"
                              fill="white"
                              opacity="0.9"
                              rx="2"
                            />
                            <text
                              x={space.position.x + 25}
                              y={space.position.y + 24}
                              textAnchor="middle"
                              className="text-xs"
                              fill="#374151"
                            >
                              {space.capacity}
                            </text>
                          </g>
                        )}
                        <text
                          x={space.position.x + space.position.width / 2}
                          y={space.position.y + space.position.height + 15}
                          textAnchor="middle"
                          className="text-xs"
                          fill="#374151"
                        >
                          {space.name}
                        </text>
                        {selectedSpace?.id === space.id && (
                          <rect
                            x={space.position.x - 4}
                            y={space.position.y - 4}
                            width={space.position.width + 8}
                            height={space.position.height + 8}
                            fill="none"
                            stroke="#2563eb"
                            strokeWidth="3"
                            rx="6"
                          />
                        )}
                      </g>
                    ))}
                  </svg>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Reservation Panel */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle>Reservation Details</CardTitle>
                <CardDescription>
                  {selectedSpace ? `Configure your reservation for ${selectedSpace.name}` : "Select a space to begin"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {selectedSpace ? (
                  <>
                    {/* Space Info */}
                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-gray-900">{selectedSpace.name}</h3>
                        <Badge variant="secondary">
                          {selectedSpace.type === "desk" ? "Desk" : "Room"}
                        </Badge>
                      </div>
                      {selectedSpace.capacity && (
                        <div className="flex items-center gap-2 text-gray-600 text-sm mb-2">
                          <Users className="h-4 w-4" />
                          Capacity: {selectedSpace.capacity} people
                        </div>
                      )}
                      {selectedSpace.amenities && (
                        <div className="flex flex-wrap gap-2 mt-3">
                          {selectedSpace.amenities.map((amenity) => (
                            <Badge key={amenity} variant="outline" className="text-xs">
                              {amenity === "Monitor" && <Monitor className="h-3 w-3 mr-1" />}
                              {amenity === "WiFi" && <Wifi className="h-3 w-3 mr-1" />}
                              {amenity === "Coffee" && <Coffee className="h-3 w-3 mr-1" />}
                              {amenity}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Reservation Type */}
                    <Tabs value={reservationType} onValueChange={(v) => setReservationType(v as "hourly" | "daily")}>
                      <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="hourly">Hourly</TabsTrigger>
                        <TabsTrigger value="daily">Daily</TabsTrigger>
                      </TabsList>
                    </Tabs>

                    {/* Date Selection */}
                    <div>
                      <Label>Select Date</Label>
                      <div className="mt-2 flex justify-center">
                        <Calendar
                          mode="single"
                          selected={selectedDate}
                          onSelect={setSelectedDate}
                          disabled={(date) => date < new Date()}
                          className="rounded-md border"
                        />
                      </div>
                    </div>

                    {/* Time Selection */}
                    {reservationType === "hourly" && (
                      <>
                        <div>
                          <Label htmlFor="time">Start Time</Label>
                          <Select value={selectedTime} onValueChange={setSelectedTime}>
                            <SelectTrigger id="time">
                              <SelectValue placeholder="Select time" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="09:00">9:00 AM</SelectItem>
                              <SelectItem value="10:00">10:00 AM</SelectItem>
                              <SelectItem value="11:00">11:00 AM</SelectItem>
                              <SelectItem value="12:00">12:00 PM</SelectItem>
                              <SelectItem value="13:00">1:00 PM</SelectItem>
                              <SelectItem value="14:00">2:00 PM</SelectItem>
                              <SelectItem value="15:00">3:00 PM</SelectItem>
                              <SelectItem value="16:00">4:00 PM</SelectItem>
                              <SelectItem value="17:00">5:00 PM</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div>
                          <Label htmlFor="duration">Duration (hours)</Label>
                          <Select value={duration} onValueChange={setDuration}>
                            <SelectTrigger id="duration">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="1">1 hour</SelectItem>
                              <SelectItem value="2">2 hours</SelectItem>
                              <SelectItem value="3">3 hours</SelectItem>
                              <SelectItem value="4">4 hours</SelectItem>
                              <SelectItem value="8">Full day</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </>
                    )}

                    {/* Action Buttons */}
                    <div className="flex gap-2 pt-4">
                      <Button
                        variant="outline"
                        className="flex-1"
                        onClick={() => setSelectedSpace(null)}
                      >
                        <X className="h-4 w-4 mr-2" />
                        Cancel
                      </Button>
                      <Button
                        className="flex-1"
                        onClick={handleReservation}
                        disabled={!selectedDate || (reservationType === "hourly" && !selectedTime)}
                      >
                        <Check className="h-4 w-4 mr-2" />
                        Reserve
                      </Button>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-12 text-gray-500">
                    <p>Click on an available space on the map to start your reservation</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
