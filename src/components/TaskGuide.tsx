import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { CheckCircle, X, Lightbulb } from "lucide-react";
import { TaskType } from "./TaskSelector";

interface TaskGuideProps {
  task: TaskType;
  onComplete: () => void;
  onExit: () => void;
}

const taskGuides = {
  tour: {
    title: "Task: Book a Tour",
    objective: "Schedule a tour as a new visitor interested in the space",
    tips: [
      "Navigate to the Booking page",
      "Select a location from the 3 available options",
      "Choose a future date from the calendar",
      "Pick a time slot that works for you",
      "Fill in your contact information",
      "Complete the booking confirmation"
    ]
  },
  purchase: {
    title: "Task: Compare & Purchase Plan",
    objective: "Explore pricing options and select the best membership",
    tips: [
      "Go to the Pricing page",
      "Toggle between Monthly and Yearly billing",
      "Compare the 3 different membership tiers",
      "Use the Compare Features tab to see differences",
      "Select a plan that fits your needs",
      "Add optional add-ons to enhance your membership",
      "Review the total calculated price"
    ]
  },
  checkin: {
    title: "Task: Member Check-in",
    objective: "Log in as a member and check into the workspace",
    tips: [
      "Navigate to the Dashboard page",
      "Review your usage statistics",
      "Check your check-in count for the month",
      "Look at your meeting hours usage",
      "Use the Quick Check-in action button"
    ]
  },
  meeting: {
    title: "Task: Book Meeting Room",
    objective: "Reserve a meeting room for an upcoming event",
    tips: [
      "Go to the Dashboard page",
      "View your upcoming bookings section",
      "Review existing meeting room reservations",
      "Try editing or managing a booking",
      "Click 'Book a Meeting Room' to create new reservation"
    ]
  },
  account: {
    title: "Task: Review Account & Billing",
    objective: "Check your membership details and billing information",
    tips: [
      "Access the Dashboard page",
      "Review the 4 stat cards at the top",
      "Check your next billing date and amount",
      "View your membership plan details in the sidebar",
      "Explore the quick actions for account management",
      "Review recent activity history"
    ]
  }
};

export function TaskGuide({ task, onComplete, onExit }: TaskGuideProps) {
  if (!task) return null;

  const guide = taskGuides[task];

  return (
    <div className="fixed top-4 right-4 z-50 w-80">
      <Card className="shadow-xl border-2 border-blue-500">
        <CardContent className="pt-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-yellow-500" />
              <h3 className="text-gray-900">Task Guide</h3>
            </div>
            <button
              onClick={onExit}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mb-4">
            <p className="text-sm text-gray-900 mb-2">{guide.title}</p>
            <p className="text-sm text-gray-600 mb-4">{guide.objective}</p>
          </div>

          <div className="mb-4">
            <p className="text-sm text-gray-700 mb-2">Steps:</p>
            <ul className="space-y-2">
              {guide.tips.map((tip, index) => (
                <li key={index} className="text-sm text-gray-600 flex items-start gap-2">
                  <span className="text-blue-600 flex-shrink-0">{index + 1}.</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          <Button
            className="w-full"
            onClick={onComplete}
          >
            <CheckCircle className="h-4 w-4 mr-2" />
            Mark as Complete
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
