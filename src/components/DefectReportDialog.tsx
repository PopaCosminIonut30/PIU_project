import { useState, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Camera, Upload, X } from "lucide-react";
import { toast } from "sonner@2.0.3";

type DefectType = "bug" | "ui" | "functionality" | "performance" | "suggestion";
type DefectPriority = "low" | "medium" | "high" | "critical";

interface DefectReportDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface DefectReport {
  id: string;
  type: DefectType;
  priority: DefectPriority;
  title: string;
  description: string;
  location: string;
  stepsToReproduce: string;
  expectedBehavior: string;
  actualBehavior: string;
  screenshot?: string;
  reporterName: string;
  reporterEmail: string;
  timestamp: string;
  status: "open" | "in-progress" | "resolved" | "closed";
}

export function DefectReportDialog({ isOpen, onClose }: DefectReportDialogProps) {
  const [type, setType] = useState<DefectType>("bug");
  const [priority, setPriority] = useState<DefectPriority>("medium");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [stepsToReproduce, setStepsToReproduce] = useState("");
  const [expectedBehavior, setExpectedBehavior] = useState("");
  const [actualBehavior, setActualBehavior] = useState("");
  const [screenshot, setScreenshot] = useState<string | null>(null);
  const [reporterName, setReporterName] = useState("");
  const [reporterEmail, setReporterEmail] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setScreenshot(reader.result as string);
      };
      reader.readAsDataURL(file);
      toast.success("Screenshot uploaded");
    }
  };

  const handleScreenshot = async () => {
    toast.info("Screenshot feature would capture current screen in production");
    // In a real implementation, this would capture the screen
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const report: DefectReport = {
      id: `DEF-${Date.now()}`,
      type,
      priority,
      title,
      description,
      location,
      stepsToReproduce,
      expectedBehavior,
      actualBehavior,
      screenshot: screenshot || undefined,
      reporterName,
      reporterEmail,
      timestamp: new Date().toISOString(),
      status: "open",
    };

    // Store in localStorage for the prototype
    const existingReports = JSON.parse(localStorage.getItem("defectReports") || "[]");
    localStorage.setItem("defectReports", JSON.stringify([...existingReports, report]));

    toast.success(`Issue ${report.id} reported successfully!`);
    
    // Reset form
    setType("bug");
    setPriority("medium");
    setTitle("");
    setDescription("");
    setLocation("");
    setStepsToReproduce("");
    setExpectedBehavior("");
    setActualBehavior("");
    setScreenshot(null);
    setReporterName("");
    setReporterEmail("");
    
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Report an Issue</DialogTitle>
          <DialogDescription>
            Help us improve by reporting bugs, issues, or suggestions
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Issue Type */}
          <div className="space-y-2">
            <Label htmlFor="type">Issue Type *</Label>
            <Select value={type} onValueChange={(value) => setType(value as DefectType)}>
              <SelectTrigger id="type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="bug">🐛 Bug / Error</SelectItem>
                <SelectItem value="ui">🎨 UI / Design Issue</SelectItem>
                <SelectItem value="functionality">⚙️ Functionality Problem</SelectItem>
                <SelectItem value="performance">⚡ Performance Issue</SelectItem>
                <SelectItem value="suggestion">💡 Suggestion / Improvement</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Priority */}
          <div className="space-y-2">
            <Label>Priority *</Label>
            <RadioGroup value={priority} onValueChange={(value) => setPriority(value as DefectPriority)}>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="low" id="low" />
                  <Label htmlFor="low" className="cursor-pointer">
                    Low - Minor issue
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="medium" id="medium" />
                  <Label htmlFor="medium" className="cursor-pointer">
                    Medium - Noticeable
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="high" id="high" />
                  <Label htmlFor="high" className="cursor-pointer">
                    High - Significant
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="critical" id="critical" />
                  <Label htmlFor="critical" className="cursor-pointer">
                    Critical - Blocking
                  </Label>
                </div>
              </div>
            </RadioGroup>
          </div>

          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title">Issue Title *</Label>
            <Input
              id="title"
              placeholder="Brief description of the issue"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          {/* Location */}
          <div className="space-y-2">
            <Label htmlFor="location">Where did this occur? *</Label>
            <Select value={location} onValueChange={setLocation} required>
              <SelectTrigger id="location">
                <SelectValue placeholder="Select page/feature" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="home">Home Page</SelectItem>
                <SelectItem value="booking">Booking Page</SelectItem>
                <SelectItem value="pricing">Pricing Page</SelectItem>
                <SelectItem value="dashboard">Member Dashboard</SelectItem>
                <SelectItem value="navigation">Navigation</SelectItem>
                <SelectItem value="forms">Forms</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              placeholder="Detailed description of the issue"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              required
            />
          </div>

          {/* Steps to Reproduce */}
          <div className="space-y-2">
            <Label htmlFor="steps">Steps to Reproduce</Label>
            <Textarea
              id="steps"
              placeholder="1. Go to...&#10;2. Click on...&#10;3. See error..."
              value={stepsToReproduce}
              onChange={(e) => setStepsToReproduce(e.target.value)}
              rows={3}
            />
          </div>

          {/* Expected vs Actual */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="expected">Expected Behavior</Label>
              <Textarea
                id="expected"
                placeholder="What should happen"
                value={expectedBehavior}
                onChange={(e) => setExpectedBehavior(e.target.value)}
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="actual">Actual Behavior</Label>
              <Textarea
                id="actual"
                placeholder="What actually happens"
                value={actualBehavior}
                onChange={(e) => setActualBehavior(e.target.value)}
                rows={3}
              />
            </div>
          </div>

          {/* Screenshot */}
          <div className="space-y-2">
            <Label>Screenshot (Optional)</Label>
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => fileInputRef.current?.click()}
                className="flex-1"
              >
                <Upload className="h-4 w-4 mr-2" />
                Upload Image
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={handleScreenshot}
                className="flex-1"
              >
                <Camera className="h-4 w-4 mr-2" />
                Capture Screen
              </Button>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />
            {screenshot && (
              <div className="relative mt-2">
                <img
                  src={screenshot}
                  alt="Screenshot"
                  className="w-full h-48 object-cover rounded-lg border"
                />
                <Button
                  type="button"
                  variant="destructive"
                  size="icon"
                  className="absolute top-2 right-2"
                  onClick={() => setScreenshot(null)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>

          {/* Reporter Info */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Your Name *</Label>
              <Input
                id="name"
                placeholder="John Doe"
                value={reporterName}
                onChange={(e) => setReporterName(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Your Email *</Label>
              <Input
                id="email"
                type="email"
                placeholder="john@example.com"
                value={reporterEmail}
                onChange={(e) => setReporterEmail(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 justify-end pt-4 border-t">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">Submit Report</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
