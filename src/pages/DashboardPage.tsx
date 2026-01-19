import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Calendar } from "../components/ui/calendar";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Progress } from "../components/ui/progress";
import {
  CreditCard,
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  Users,
  Bell,
  Settings,
  Download,
  TrendingUp,
  AlertCircle
} from "lucide-react";

const upcomingBookings = [
  {
    id: 1,
    type: "Meeting Room",
    room: "Conference Room A",
    date: "Nov 12, 2025",
    time: "2:00 PM - 3:30 PM",
    attendees: 6
  },
  {
    id: 2,
    type: "Meeting Room",
    room: "Phone Booth 2",
    date: "Nov 14, 2025",
    time: "10:00 AM - 10:30 AM",
    attendees: 1
  }
];

const recentActivity = [
  { action: "Checked in", location: "Downtown Hub", time: "2 hours ago" },
  { action: "Booked meeting room", location: "Conference Room A", time: "Yesterday" },
  { action: "Updated profile", location: "Account Settings", time: "3 days ago" },
  { action: "Checked out", location: "Downtown Hub", time: "5 days ago" }
];

const usageStats = {
  meetingHours: { used: 7, total: 10 },
  checkIns: 18,
  networkingEvents: 3
};

export function DashboardPage() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-blue-600">CoSpace</h1>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon">
                <Bell className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <Settings className="h-5 w-5" />
              </Button>
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                <div className="hidden sm:block">
                  <p className="text-sm text-gray-900">John Doe</p>
                  <p className="text-xs text-gray-500">Dedicated Desk</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-gray-900 mb-2">Welcome back, John!</h2>
          <p className="text-gray-600">Here's what's happening with your workspace</p>
        </div>

        {/* Stats Overview */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-gray-600">Check-ins</p>
                <TrendingUp className="h-5 w-5 text-green-600" />
              </div>
              <p className="text-gray-900">18 this month</p>
              <p className="text-sm text-gray-500 mt-1">+3 from last month</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-gray-600">Meeting Hours</p>
                <Clock className="h-5 w-5 text-blue-600" />
              </div>
              <p className="text-gray-900">{usageStats.meetingHours.used}/{usageStats.meetingHours.total} hours</p>
              <Progress
                value={(usageStats.meetingHours.used / usageStats.meetingHours.total) * 100}
                className="mt-2 h-2"
              />
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-gray-600">Events Attended</p>
                <Users className="h-5 w-5 text-purple-600" />
              </div>
              <p className="text-gray-900">{usageStats.networkingEvents} events</p>
              <p className="text-sm text-gray-500 mt-1">This month</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-gray-600">Next Billing</p>
                <CreditCard className="h-5 w-5 text-orange-600" />
              </div>
              <p className="text-gray-900">Dec 1, 2025</p>
              <p className="text-sm text-gray-500 mt-1">$349.00</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Upcoming Bookings */}
            <Card>
              <CardHeader>
                <CardTitle>Upcoming Bookings</CardTitle>
                <CardDescription>Your scheduled meeting rooms and spaces</CardDescription>
              </CardHeader>
              <CardContent>
                {upcomingBookings.length > 0 ? (
                  <div className="space-y-4">
                    {upcomingBookings.map((booking) => (
                      <div
                        key={booking.id}
                        className="flex items-start justify-between p-4 bg-gray-50 rounded-lg"
                      >
                        <div className="flex gap-4">
                          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                            <CalendarIcon className="h-6 w-6 text-blue-600" />
                          </div>
                          <div>
                            <h3 className="text-gray-900 mb-1">{booking.room}</h3>
                            <p className="text-sm text-gray-600">{booking.date}</p>
                            <p className="text-sm text-gray-600">{booking.time}</p>
                            <div className="flex items-center gap-1 mt-2">
                              <Users className="h-4 w-4 text-gray-400" />
                              <span className="text-sm text-gray-600">
                                {booking.attendees} {booking.attendees === 1 ? 'person' : 'people'}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">Edit</Button>
                          <Button variant="ghost" size="sm">Cancel</Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    No upcoming bookings
                  </div>
                )}
                <Button className="w-full mt-4">Book a Meeting Room</Button>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Your workspace activity history</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-start gap-4 pb-4 border-b last:border-0">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                      <div className="flex-1">
                        <p className="text-gray-900">{activity.action}</p>
                        <p className="text-sm text-gray-600">{activity.location}</p>
                      </div>
                      <span className="text-sm text-gray-500">{activity.time}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-8">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start" variant="outline">
                  <MapPin className="h-4 w-4 mr-2" />
                  Check In Now
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <CalendarIcon className="h-4 w-4 mr-2" />
                  Book Meeting Room
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Download Invoice
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <CreditCard className="h-4 w-4 mr-2" />
                  Update Payment
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <AlertCircle className="h-4 w-4 mr-2" />
                  Report an Issue
                </Button>
              </CardContent>
            </Card>

            {/* Calendar */}
            <Card>
              <CardHeader>
                <CardTitle>Calendar</CardTitle>
              </CardHeader>
              <CardContent>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  className="rounded-md border-0"
                />
              </CardContent>
            </Card>

            {/* Membership Info */}
            <Card>
              <CardHeader>
                <CardTitle>Membership</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-600">Current Plan</span>
                    <Badge>Dedicated Desk</Badge>
                  </div>
                  <p className="text-sm text-gray-600">
                    Active since Jan 1, 2025
                  </p>
                </div>
                <div>
                  <p className="text-gray-600 mb-1">Location</p>
                  <p className="text-gray-900">Downtown Hub</p>
                </div>
                <Button variant="outline" className="w-full">
                  Upgrade Plan
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}