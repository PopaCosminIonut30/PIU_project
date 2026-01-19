import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Progress } from "../components/ui/progress";
import {
  AlertCircle,
  Bug,
  Palette,
  Settings as SettingsIcon,
  Zap,
  Lightbulb,
  Search,
  Filter,
  Download,
  Calendar,
  User,
  CheckCircle2,
  Clock,
  XCircle,
  Bell,
  Settings,
} from "lucide-react";
import { DefectReport } from "../components/DefectReportDialog";

const typeIcons = {
  bug: Bug,
  ui: Palette,
  functionality: SettingsIcon,
  performance: Zap,
  suggestion: Lightbulb,
};

const priorityColors = {
  low: "bg-gray-500",
  medium: "bg-blue-500",
  high: "bg-orange-500",
  critical: "bg-red-600",
};

const statusColors = {
  open: "bg-red-100 text-red-700 border-red-200",
  "in-progress": "bg-blue-100 text-blue-700 border-blue-200",
  resolved: "bg-green-100 text-green-700 border-green-200",
  closed: "bg-gray-100 text-gray-700 border-gray-200",
};

const statusIcons = {
  open: AlertCircle,
  "in-progress": Clock,
  resolved: CheckCircle2,
  closed: XCircle,
};

export function DefectManagementPage() {
  const [reports, setReports] = useState<DefectReport[]>([]);
  const [filteredReports, setFilteredReports] = useState<DefectReport[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterPriority, setFilterPriority] = useState<string>("all");
  const [selectedReport, setSelectedReport] = useState<DefectReport | null>(null);

  useEffect(() => {
    // Load reports from localStorage
    const storedReports = JSON.parse(localStorage.getItem("defectReports") || "[]");
    setReports(storedReports);
    setFilteredReports(storedReports);
  }, []);

  useEffect(() => {
    // Apply filters
    let filtered = [...reports];

    if (searchQuery) {
      filtered = filtered.filter(
        (report) =>
          report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          report.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          report.id.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (filterType !== "all") {
      filtered = filtered.filter((report) => report.type === filterType);
    }

    if (filterStatus !== "all") {
      filtered = filtered.filter((report) => report.status === filterStatus);
    }

    if (filterPriority !== "all") {
      filtered = filtered.filter((report) => report.priority === filterPriority);
    }

    setFilteredReports(filtered);
  }, [searchQuery, filterType, filterStatus, filterPriority, reports]);

  const updateReportStatus = (reportId: string, newStatus: DefectReport["status"]) => {
    const updatedReports = reports.map((report) =>
      report.id === reportId ? { ...report, status: newStatus } : report
    );
    setReports(updatedReports);
    localStorage.setItem("defectReports", JSON.stringify(updatedReports));
    if (selectedReport?.id === reportId) {
      setSelectedReport({ ...selectedReport, status: newStatus });
    }
  };

  const stats = {
    total: reports.length,
    open: reports.filter((r) => r.status === "open").length,
    inProgress: reports.filter((r) => r.status === "in-progress").length,
    resolved: reports.filter((r) => r.status === "resolved").length,
    critical: reports.filter((r) => r.priority === "critical").length,
  };

  const exportReports = () => {
    const dataStr = JSON.stringify(filteredReports, null, 2);
    const dataUri = "data:application/json;charset=utf-8," + encodeURIComponent(dataStr);
    const exportFileDefaultName = `defect-reports-${new Date().toISOString().split("T")[0]}.json`;
    const linkElement = document.createElement("a");
    linkElement.setAttribute("href", dataUri);
    linkElement.setAttribute("download", exportFileDefaultName);
    linkElement.click();
  };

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
                  <p className="text-xs text-gray-500">Admin</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Title */}
        <div className="mb-8">
          <h2 className="text-gray-900 mb-2">Issue & Defect Management</h2>
          <p className="text-gray-600">Track and manage reported issues and defects</p>
        </div>

        {/* Stats Overview */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-gray-600">Total Reports</p>
                <AlertCircle className="h-5 w-5 text-gray-600" />
              </div>
              <p className="text-gray-900">{stats.total}</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-gray-600">Open</p>
                <AlertCircle className="h-5 w-5 text-red-600" />
              </div>
              <p className="text-gray-900">{stats.open}</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-gray-600">In Progress</p>
                <Clock className="h-5 w-5 text-blue-600" />
              </div>
              <p className="text-gray-900">{stats.inProgress}</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-gray-600">Resolved</p>
                <CheckCircle2 className="h-5 w-5 text-green-600" />
              </div>
              <p className="text-gray-900">{stats.resolved}</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-gray-600">Critical</p>
                <AlertCircle className="h-5 w-5 text-red-600" />
              </div>
              <p className="text-gray-900">{stats.critical}</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search by ID, title, or description..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger className="w-full md:w-[180px]">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="bug">Bug</SelectItem>
                  <SelectItem value="ui">UI Issue</SelectItem>
                  <SelectItem value="functionality">Functionality</SelectItem>
                  <SelectItem value="performance">Performance</SelectItem>
                  <SelectItem value="suggestion">Suggestion</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-full md:w-[180px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="open">Open</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                  <SelectItem value="closed">Closed</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterPriority} onValueChange={setFilterPriority}>
                <SelectTrigger className="w-full md:w-[180px]">
                  <SelectValue placeholder="Priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priorities</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" onClick={exportReports}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Reports List */}
        <Card>
          <CardHeader>
            <CardTitle>Reported Issues ({filteredReports.length})</CardTitle>
            <CardDescription>
              {filteredReports.length === 0
                ? "No issues found matching your filters"
                : "Click on any issue to view details"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {filteredReports.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <AlertCircle className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                <p>No issues reported yet</p>
                <p className="text-sm mt-2">
                  Use the red report button to submit your first issue
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredReports.map((report) => {
                  const TypeIcon = typeIcons[report.type];
                  const StatusIcon = statusIcons[report.status];
                  return (
                    <div
                      key={report.id}
                      onClick={() => setSelectedReport(report)}
                      className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex gap-4 flex-1">
                          <div
                            className={`w-10 h-10 ${priorityColors[report.priority]} rounded-lg flex items-center justify-center flex-shrink-0`}
                          >
                            <TypeIcon className="h-5 w-5 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1 flex-wrap">
                              <span className="text-sm text-gray-500">{report.id}</span>
                              <Badge
                                variant="outline"
                                className={statusColors[report.status]}
                              >
                                <StatusIcon className="h-3 w-3 mr-1" />
                                {report.status}
                              </Badge>
                              <Badge variant="outline">{report.priority}</Badge>
                            </div>
                            <h3 className="text-gray-900 mb-1">{report.title}</h3>
                            <p className="text-sm text-gray-600 line-clamp-2">
                              {report.description}
                            </p>
                            <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                              <span className="flex items-center gap-1">
                                <User className="h-3 w-3" />
                                {report.reporterName}
                              </span>
                              <span className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                {new Date(report.timestamp).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                        </div>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedReport(report);
                          }}
                        >
                          View Details
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Detail Dialog */}
      <Dialog open={!!selectedReport} onOpenChange={() => setSelectedReport(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          {selectedReport && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  {selectedReport.id}: {selectedReport.title}
                </DialogTitle>
                <DialogDescription>
                  Reported on {new Date(selectedReport.timestamp).toLocaleString()}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6">
                {/* Status Update */}
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <Label className="text-sm mb-2 block">Update Status</Label>
                    <Select
                      value={selectedReport.status}
                      onValueChange={(value) =>
                        updateReportStatus(
                          selectedReport.id,
                          value as DefectReport["status"]
                        )
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="open">Open</SelectItem>
                        <SelectItem value="in-progress">In Progress</SelectItem>
                        <SelectItem value="resolved">Resolved</SelectItem>
                        <SelectItem value="closed">Closed</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex gap-2">
                    <Badge variant="outline">{selectedReport.type}</Badge>
                    <Badge variant="outline">{selectedReport.priority}</Badge>
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm text-gray-500">Reporter</Label>
                    <p className="text-gray-900">{selectedReport.reporterName}</p>
                    <p className="text-sm text-gray-600">{selectedReport.reporterEmail}</p>
                  </div>
                  <div>
                    <Label className="text-sm text-gray-500">Location</Label>
                    <p className="text-gray-900 capitalize">{selectedReport.location}</p>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <Label className="text-sm text-gray-500 mb-2 block">Description</Label>
                  <p className="text-gray-900 whitespace-pre-wrap">
                    {selectedReport.description}
                  </p>
                </div>

                {/* Steps to Reproduce */}
                {selectedReport.stepsToReproduce && (
                  <div>
                    <Label className="text-sm text-gray-500 mb-2 block">
                      Steps to Reproduce
                    </Label>
                    <p className="text-gray-900 whitespace-pre-wrap">
                      {selectedReport.stepsToReproduce}
                    </p>
                  </div>
                )}

                {/* Expected vs Actual */}
                {(selectedReport.expectedBehavior || selectedReport.actualBehavior) && (
                  <div className="grid md:grid-cols-2 gap-4">
                    {selectedReport.expectedBehavior && (
                      <div>
                        <Label className="text-sm text-gray-500 mb-2 block">
                          Expected Behavior
                        </Label>
                        <p className="text-gray-900 whitespace-pre-wrap">
                          {selectedReport.expectedBehavior}
                        </p>
                      </div>
                    )}
                    {selectedReport.actualBehavior && (
                      <div>
                        <Label className="text-sm text-gray-500 mb-2 block">
                          Actual Behavior
                        </Label>
                        <p className="text-gray-900 whitespace-pre-wrap">
                          {selectedReport.actualBehavior}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* Screenshot */}
                {selectedReport.screenshot && (
                  <div>
                    <Label className="text-sm text-gray-500 mb-2 block">Screenshot</Label>
                    <img
                      src={selectedReport.screenshot}
                      alt="Issue screenshot"
                      className="w-full rounded-lg border"
                    />
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Label({ children, className, ...props }: React.ComponentProps<"label">) {
  return (
    <label className={`font-medium ${className || ""}`} {...props}>
      {children}
    </label>
  );
}