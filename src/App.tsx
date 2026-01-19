import { useState, useEffect } from "react";
import { HomePage } from "./pages/HomePage";
import { BookingPage } from "./pages/BookingPage";
import { PricingPage } from "./pages/PricingPage";
import { DashboardPage } from "./pages/DashboardPage";
import { DefectManagementPage } from "./pages/DefectManagementPage";
import { MapReservationPage } from "./pages/MapReservationPage";
import { ReviewsPage } from "./pages/ReviewsPage";
import { ResourcesPage } from "./pages/ResourcesPage";
import { ConsumablesPage } from "./pages/ConsumablesPage";
import { TaskSelector, TaskType } from "./components/TaskSelector";
import { TaskGuide } from "./components/TaskGuide";
import { DefectReportButton } from "./components/DefectReportButton";
import { DefectBadge } from "./components/DefectBadge";
import { NavigationProvider } from "./context/NavigationContext";
import { Button } from "./components/ui/button";
import { Home, Calendar, DollarSign, LayoutDashboard, Target, AlertCircle, MapPin, Star, BookOpen, ShoppingCart } from "lucide-react";
import { toast } from "sonner@2.0.3";
import { Toaster } from "./components/ui/sonner";
import { initializeSampleDefects } from "./utils/sampleDefects";

type Page = "home" | "booking" | "pricing" | "dashboard" | "defects" | "map" | "reviews" | "resources" | "consumables";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [showTaskSelector, setShowTaskSelector] = useState(false);
  const [currentTask, setCurrentTask] = useState<TaskType>(null);
  const [completedTasks, setCompletedTasks] = useState<TaskType[]>([]);

  // Initialize sample defects on mount
  useEffect(() => {
    initializeSampleDefects();
  }, []);

  const handleSelectTask = (task: TaskType) => {
    setCurrentTask(task);
    setShowTaskSelector(false);
    
    // Navigate to appropriate page based on task
    if (task === "tour") {
      setCurrentPage("booking");
      toast.info("Task Started: Book a Tour");
    } else if (task === "purchase") {
      setCurrentPage("pricing");
      toast.info("Task Started: Compare & Purchase Plan");
    } else if (task === "checkin" || task === "meeting" || task === "account") {
      setCurrentPage("dashboard");
      if (task === "checkin") {
        toast.info("Task Started: Member Check-in");
      } else if (task === "meeting") {
        toast.info("Task Started: Book Meeting Room");
      } else {
        toast.info("Task Started: Review Account & Billing");
      }
    } else if (task === "defect") {
      setCurrentPage("defects");
      toast.info("Task Started: Report a Defect");
    } else {
      // Free exploration mode
      setCurrentPage("home");
    }
  };

  const handleCompleteTask = () => {
    if (currentTask && !completedTasks.includes(currentTask)) {
      setCompletedTasks([...completedTasks, currentTask]);
      toast.success("Task Completed! 🎉");
    }
    setCurrentTask(null);
    setShowTaskSelector(true);
  };

  const handleExitTask = () => {
    setCurrentTask(null);
    setShowTaskSelector(true);
    toast("Task exited");
  };

  const NavigationBar = () => (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 bg-white rounded-full shadow-xl border border-gray-200 px-4 py-3 max-w-[95vw] overflow-x-auto">
      <div className="flex items-center gap-1 flex-wrap justify-center">
        <Button
          size="sm"
          variant="ghost"
          onClick={() => setShowTaskSelector(true)}
          className="gap-2"
        >
          <Target className="h-4 w-4" />
          <span className="hidden sm:inline">Tasks</span>
        </Button>
        <div className="w-px h-6 bg-gray-300" />
        <Button
          size="sm"
          variant={currentPage === "home" ? "default" : "ghost"}
          onClick={() => setCurrentPage("home")}
          className="gap-2"
        >
          <Home className="h-4 w-4" />
          <span className="hidden sm:inline">Home</span>
        </Button>
        <Button
          size="sm"
          variant={currentPage === "booking" ? "default" : "ghost"}
          onClick={() => setCurrentPage("booking")}
          className="gap-2"
        >
          <Calendar className="h-4 w-4" />
          <span className="hidden sm:inline">Tours</span>
        </Button>
        <Button
          size="sm"
          variant={currentPage === "map" ? "default" : "ghost"}
          onClick={() => setCurrentPage("map")}
          className="gap-2"
        >
          <MapPin className="h-4 w-4" />
          <span className="hidden sm:inline">Reserve</span>
        </Button>
        <Button
          size="sm"
          variant={currentPage === "consumables" ? "default" : "ghost"}
          onClick={() => setCurrentPage("consumables")}
          className="gap-2"
        >
          <ShoppingCart className="h-4 w-4" />
          <span className="hidden sm:inline">Shop</span>
        </Button>
        <Button
          size="sm"
          variant={currentPage === "resources" ? "default" : "ghost"}
          onClick={() => setCurrentPage("resources")}
          className="gap-2"
        >
          <BookOpen className="h-4 w-4" />
          <span className="hidden sm:inline">Resources</span>
        </Button>
        <Button
          size="sm"
          variant={currentPage === "reviews" ? "default" : "ghost"}
          onClick={() => setCurrentPage("reviews")}
          className="gap-2"
        >
          <Star className="h-4 w-4" />
          <span className="hidden sm:inline">Reviews</span>
        </Button>
        <Button
          size="sm"
          variant={currentPage === "pricing" ? "default" : "ghost"}
          onClick={() => setCurrentPage("pricing")}
          className="gap-2"
        >
          <DollarSign className="h-4 w-4" />
          <span className="hidden sm:inline">Pricing</span>
        </Button>
        <Button
          size="sm"
          variant={currentPage === "dashboard" ? "default" : "ghost"}
          onClick={() => setCurrentPage("dashboard")}
          className="gap-2"
        >
          <LayoutDashboard className="h-4 w-4" />
          <span className="hidden sm:inline">Dashboard</span>
        </Button>
        <Button
          size="sm"
          variant={currentPage === "defects" ? "default" : "ghost"}
          onClick={() => setCurrentPage("defects")}
          className="gap-2 relative"
        >
          <AlertCircle className="h-4 w-4" />
          <span className="hidden sm:inline">Issues</span>
          <DefectBadge />
        </Button>
      </div>
    </div>
  );

  if (showTaskSelector) {
    return (
      <>
        <TaskSelector 
          onSelectTask={handleSelectTask} 
          completedTasks={completedTasks}
        />
        <Toaster />
      </>
    );
  }

  const navigationValue = {
    currentPage,
    navigateTo: setCurrentPage,
  };

  return (
    <NavigationProvider value={navigationValue}>
      {currentPage === "home" && <HomePage />}
      {currentPage === "booking" && <BookingPage />}
      {currentPage === "pricing" && <PricingPage />}
      {currentPage === "dashboard" && <DashboardPage />}
      {currentPage === "defects" && <DefectManagementPage />}
      {currentPage === "map" && <MapReservationPage />}
      {currentPage === "reviews" && <ReviewsPage />}
      {currentPage === "resources" && <ResourcesPage />}
      {currentPage === "consumables" && <ConsumablesPage />}
      
      <TaskGuide 
        task={currentTask} 
        onComplete={handleCompleteTask}
        onExit={handleExitTask}
      />
      
      <DefectReportButton />
      
      <NavigationBar />
      <Toaster />
    </NavigationProvider>
  );
}