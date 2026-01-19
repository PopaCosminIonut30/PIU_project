import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Calendar, CreditCard, MapPin, Users, FileText, CheckCircle } from "lucide-react";

export type TaskType = "tour" | "purchase" | "checkin" | "meeting" | "account" | null;

interface Task {
  id: TaskType;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  steps: string[];
  color: string;
}

const tasks: Task[] = [
  {
    id: "tour",
    title: "Book a Tour",
    description: "New visitor scheduling their first visit",
    icon: Calendar,
    steps: ["Select location", "Choose date & time", "Enter contact info"],
    color: "bg-blue-100 text-blue-600"
  },
  {
    id: "purchase",
    title: "Compare & Purchase Plan",
    description: "User exploring pricing and selecting membership",
    icon: CreditCard,
    steps: ["Compare plans", "Toggle monthly/yearly", "Select add-ons", "Calculate total"],
    color: "bg-green-100 text-green-600"
  },
  {
    id: "checkin",
    title: "Member Check-in",
    description: "Active member checking into workspace",
    icon: MapPin,
    steps: ["View dashboard", "Check usage stats", "Quick check-in action"],
    color: "bg-purple-100 text-purple-600"
  },
  {
    id: "meeting",
    title: "Book Meeting Room",
    description: "Member reserving a meeting space",
    icon: Users,
    steps: ["View upcoming bookings", "Book new meeting room", "Manage reservations"],
    color: "bg-orange-100 text-orange-600"
  },
  {
    id: "account",
    title: "Review Account & Billing",
    description: "Member checking usage and payment details",
    icon: FileText,
    steps: ["View statistics", "Check billing info", "Review membership details"],
    color: "bg-pink-100 text-pink-600"
  }
];

interface TaskSelectorProps {
  onSelectTask: (task: TaskType) => void;
  completedTasks: TaskType[];
}

export function TaskSelector({ onSelectTask, completedTasks }: TaskSelectorProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-gray-900 mb-4">CoSpace Prototype</h1>
          <p className="text-gray-600 mb-2">
            Test 5 different user scenarios and workflows
          </p>
          <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <span>{completedTasks.length} of {tasks.length} tasks completed</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {tasks.map((task) => {
            const Icon = task.icon;
            const isCompleted = completedTasks.includes(task.id);
            
            return (
              <Card 
                key={task.id} 
                className={`relative cursor-pointer transition-all hover:shadow-lg ${
                  isCompleted ? 'border-green-500 border-2' : ''
                }`}
                onClick={() => onSelectTask(task.id)}
              >
                {isCompleted && (
                  <div className="absolute -top-2 -right-2 bg-green-500 text-white rounded-full p-1">
                    <CheckCircle className="h-5 w-5" />
                  </div>
                )}
                <CardHeader>
                  <div className="flex items-start gap-4 mb-2">
                    <div className={`w-12 h-12 ${task.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="mb-1">{task.title}</CardTitle>
                      <CardDescription>{task.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 mb-4">
                    <p className="text-sm text-gray-600">Steps to complete:</p>
                    <ul className="space-y-1">
                      {task.steps.map((step, index) => (
                        <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                          <span className="text-gray-400">{index + 1}.</span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Button className="w-full">
                    {isCompleted ? "Try Again" : "Start Task"}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {completedTasks.length === tasks.length && (
          <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
            <CardContent className="pt-6 text-center">
              <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-gray-900 mb-2">All Tasks Completed! 🎉</h3>
              <p className="text-gray-600 mb-4">
                You've successfully tested all user flows in the CoSpace prototype.
              </p>
              <Button onClick={() => window.location.reload()}>
                Reset All Tasks
              </Button>
            </CardContent>
          </Card>
        )}

        <div className="mt-8 text-center">
          <Button variant="outline" onClick={() => onSelectTask(null)}>
            Free Exploration Mode
          </Button>
        </div>
      </div>
    </div>
  );
}
