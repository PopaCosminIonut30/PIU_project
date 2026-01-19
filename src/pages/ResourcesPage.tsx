import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { 
  BookOpen, 
  Video, 
  FileText, 
  Link as LinkIcon, 
  Download, 
  Calendar,
  Users,
  Briefcase,
  Heart,
  Search,
  Filter,
  Clock
} from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";

type ResourceType = "guide" | "video" | "template" | "event" | "link";
type ResourceCategory = "onboarding" | "productivity" | "networking" | "wellness" | "business";

interface Resource {
  id: string;
  title: string;
  description: string;
  type: ResourceType;
  category: ResourceCategory;
  date: string;
  author?: string;
  duration?: string;
  downloads?: number;
  featured?: boolean;
  tags: string[];
}

const resources: Resource[] = [
  {
    id: "1",
    title: "New Member Welcome Guide",
    description: "Everything you need to know to get started at our coworking spaces. From Wi-Fi access to community events.",
    type: "guide",
    category: "onboarding",
    date: "2025-11-01",
    author: "Community Team",
    downloads: 342,
    featured: true,
    tags: ["Getting Started", "Essential", "New Members"]
  },
  {
    id: "2",
    title: "Maximizing Productivity in Coworking Spaces",
    description: "Learn techniques and strategies to stay focused and productive in a shared workspace environment.",
    type: "video",
    category: "productivity",
    date: "2025-10-28",
    author: "Sarah Chen",
    duration: "12 min",
    featured: true,
    tags: ["Productivity", "Focus", "Tips"]
  },
  {
    id: "3",
    title: "Meeting Room Booking Template",
    description: "Standard template for booking and managing meeting room reservations efficiently.",
    type: "template",
    category: "productivity",
    date: "2025-10-25",
    author: "Operations Team",
    downloads: 156,
    tags: ["Templates", "Meetings", "Organization"]
  },
  {
    id: "4",
    title: "Monthly Networking Mixer",
    description: "Join fellow members for casual networking, refreshments, and community building. Every first Friday!",
    type: "event",
    category: "networking",
    date: "2025-12-06",
    author: "Events Team",
    featured: true,
    tags: ["Networking", "Social", "Community"]
  },
  {
    id: "5",
    title: "Wellness & Work-Life Balance Workshop",
    description: "Interactive workshop on maintaining healthy boundaries and preventing burnout while working remotely.",
    type: "event",
    category: "wellness",
    date: "2025-11-20",
    author: "Dr. Emily Roberts",
    duration: "90 min",
    tags: ["Wellness", "Mental Health", "Workshop"]
  },
  {
    id: "6",
    title: "Business Pitch Deck Template",
    description: "Professional pitch deck template used by successful startups. Includes examples and best practices.",
    type: "template",
    category: "business",
    date: "2025-10-20",
    author: "Startup Mentors",
    downloads: 287,
    featured: true,
    tags: ["Startups", "Fundraising", "Templates"]
  },
  {
    id: "7",
    title: "Community Slack Best Practices",
    description: "Guidelines for using our community Slack workspace effectively and professionally.",
    type: "guide",
    category: "onboarding",
    date: "2025-10-15",
    author: "Community Team",
    downloads: 198,
    tags: ["Communication", "Community", "Guidelines"]
  },
  {
    id: "8",
    title: "Time Management for Entrepreneurs",
    description: "Expert tips on managing your schedule, prioritizing tasks, and avoiding common time-wasting pitfalls.",
    type: "video",
    category: "productivity",
    date: "2025-10-10",
    author: "Michael Torres",
    duration: "18 min",
    tags: ["Time Management", "Productivity", "Entrepreneurs"]
  },
  {
    id: "9",
    title: "Member Directory & Collaboration Board",
    description: "Access our member directory to find potential collaborators, partners, and service providers.",
    type: "link",
    category: "networking",
    date: "2025-10-05",
    author: "Community Team",
    tags: ["Directory", "Collaboration", "Members"]
  },
  {
    id: "10",
    title: "Mindfulness & Meditation Sessions",
    description: "Weekly guided meditation sessions to reduce stress and improve focus. Open to all members.",
    type: "event",
    category: "wellness",
    date: "2025-11-15",
    author: "Wellness Coach",
    duration: "30 min",
    tags: ["Meditation", "Wellness", "Weekly"]
  }
];

export function ResourcesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<ResourceCategory | "all">("all");
  const [selectedType, setSelectedType] = useState<ResourceType | "all">("all");
  const [sortBy, setSortBy] = useState("recent");

  const getTypeIcon = (type: ResourceType) => {
    switch (type) {
      case "guide":
        return <BookOpen className="h-5 w-5" />;
      case "video":
        return <Video className="h-5 w-5" />;
      case "template":
        return <FileText className="h-5 w-5" />;
      case "event":
        return <Calendar className="h-5 w-5" />;
      case "link":
        return <LinkIcon className="h-5 w-5" />;
    }
  };

  const getCategoryIcon = (category: ResourceCategory) => {
    switch (category) {
      case "onboarding":
        return <Users className="h-5 w-5" />;
      case "productivity":
        return <Briefcase className="h-5 w-5" />;
      case "networking":
        return <Users className="h-5 w-5" />;
      case "wellness":
        return <Heart className="h-5 w-5" />;
      case "business":
        return <Briefcase className="h-5 w-5" />;
    }
  };

  const getTypeColor = (type: ResourceType) => {
    switch (type) {
      case "guide":
        return "bg-blue-100 text-blue-700";
      case "video":
        return "bg-purple-100 text-purple-700";
      case "template":
        return "bg-green-100 text-green-700";
      case "event":
        return "bg-orange-100 text-orange-700";
      case "link":
        return "bg-gray-100 text-gray-700";
    }
  };

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         resource.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === "all" || resource.category === selectedCategory;
    const matchesType = selectedType === "all" || resource.type === selectedType;
    
    return matchesSearch && matchesCategory && matchesType;
  });

  const sortedResources = [...filteredResources].sort((a, b) => {
    if (sortBy === "recent") return new Date(b.date).getTime() - new Date(a.date).getTime();
    if (sortBy === "popular") return (b.downloads || 0) - (a.downloads || 0);
    if (sortBy === "title") return a.title.localeCompare(b.title);
    return 0;
  });

  const featuredResources = resources.filter(r => r.featured);
  const upcomingEvents = resources.filter(r => r.type === "event" && new Date(r.date) > new Date()).slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50 py-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-gray-900 mb-2">Resource Library</h1>
          <p className="text-gray-600">Guides, templates, events, and more to help you succeed</p>
        </div>

        {/* Featured Resources */}
        <div className="mb-8">
          <h2 className="text-gray-900 mb-4">Featured Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredResources.map((resource) => (
              <Card key={resource.id} className="border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-purple-50">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div className={`p-2 rounded-lg ${getTypeColor(resource.type)}`}>
                      {getTypeIcon(resource.type)}
                    </div>
                    <Badge variant="secondary">Featured</Badge>
                  </div>
                  <CardTitle className="text-lg">{resource.title}</CardTitle>
                  <CardDescription>{resource.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                    {resource.duration && (
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {resource.duration}
                      </div>
                    )}
                    {resource.downloads && (
                      <div className="flex items-center gap-1">
                        <Download className="h-4 w-4" />
                        {resource.downloads}
                      </div>
                    )}
                  </div>
                  <Button className="w-full">
                    {resource.type === "event" ? "Register" : resource.type === "link" ? "Visit" : "Access"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Search */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Search</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search resources..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Filters */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Filters</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-sm mb-2 block">Category</Label>
                  <Select value={selectedCategory} onValueChange={(v) => setSelectedCategory(v as ResourceCategory | "all")}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="onboarding">Onboarding</SelectItem>
                      <SelectItem value="productivity">Productivity</SelectItem>
                      <SelectItem value="networking">Networking</SelectItem>
                      <SelectItem value="wellness">Wellness</SelectItem>
                      <SelectItem value="business">Business</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-sm mb-2 block">Type</Label>
                  <Select value={selectedType} onValueChange={(v) => setSelectedType(v as ResourceType | "all")}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="guide">Guides</SelectItem>
                      <SelectItem value="video">Videos</SelectItem>
                      <SelectItem value="template">Templates</SelectItem>
                      <SelectItem value="event">Events</SelectItem>
                      <SelectItem value="link">Links</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-sm mb-2 block">Sort By</Label>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="recent">Most Recent</SelectItem>
                      <SelectItem value="popular">Most Popular</SelectItem>
                      <SelectItem value="title">Title A-Z</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("all");
                    setSelectedType("all");
                    setSortBy("recent");
                  }}
                >
                  <Filter className="h-4 w-4 mr-2" />
                  Clear Filters
                </Button>
              </CardContent>
            </Card>

            {/* Upcoming Events */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Upcoming Events</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {upcomingEvents.map((event) => (
                  <div key={event.id} className="p-3 bg-gray-50 rounded-lg">
                    <div className="text-sm mb-1">{event.title}</div>
                    <div className="text-xs text-gray-600 flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(event.date).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>All Resources</CardTitle>
                    <CardDescription>{sortedResources.length} resources found</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="grid" className="w-full">
                  <TabsList className="mb-6">
                    <TabsTrigger value="grid">Grid View</TabsTrigger>
                    <TabsTrigger value="list">List View</TabsTrigger>
                  </TabsList>

                  <TabsContent value="grid">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {sortedResources.map((resource) => (
                        <Card key={resource.id} className="hover:shadow-lg transition-shadow">
                          <CardHeader>
                            <div className="flex items-start justify-between mb-2">
                              <div className={`p-2 rounded-lg ${getTypeColor(resource.type)}`}>
                                {getTypeIcon(resource.type)}
                              </div>
                              <Badge variant="outline" className="capitalize">
                                {resource.type}
                              </Badge>
                            </div>
                            <CardTitle className="text-lg">{resource.title}</CardTitle>
                            <CardDescription>{resource.description}</CardDescription>
                          </CardHeader>
                          <CardContent>
                            <div className="flex flex-wrap gap-2 mb-4">
                              {resource.tags.slice(0, 3).map((tag) => (
                                <Badge key={tag} variant="secondary" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                            <div className="flex items-center justify-between">
                              <div className="text-sm text-gray-600">
                                {resource.duration && `${resource.duration} • `}
                                {new Date(resource.date).toLocaleDateString()}
                              </div>
                              <Button size="sm">
                                {resource.type === "event" ? "Register" : "View"}
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="list">
                    <div className="space-y-4">
                      {sortedResources.map((resource) => (
                        <Card key={resource.id} className="hover:shadow-md transition-shadow">
                          <CardContent className="flex items-center gap-4 p-6">
                            <div className={`p-3 rounded-lg ${getTypeColor(resource.type)} flex-shrink-0`}>
                              {getTypeIcon(resource.type)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-3 mb-1">
                                <h3 className="text-gray-900 truncate">{resource.title}</h3>
                                <Badge variant="outline" className="capitalize flex-shrink-0">
                                  {resource.type}
                                </Badge>
                              </div>
                              <p className="text-gray-600 text-sm line-clamp-2 mb-2">{resource.description}</p>
                              <div className="flex items-center gap-4 text-sm text-gray-500">
                                {resource.author && <span>{resource.author}</span>}
                                <span>{new Date(resource.date).toLocaleDateString()}</span>
                                {resource.duration && <span>{resource.duration}</span>}
                                {resource.downloads && (
                                  <span className="flex items-center gap-1">
                                    <Download className="h-3 w-3" />
                                    {resource.downloads}
                                  </span>
                                )}
                              </div>
                            </div>
                            <Button className="flex-shrink-0">
                              {resource.type === "event" ? "Register" : "View"}
                            </Button>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </TabsContent>
                </Tabs>

                {sortedResources.length === 0 && (
                  <div className="text-center py-12 text-gray-500">
                    <Search className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                    <p>No resources found matching your criteria</p>
                    <Button 
                      variant="outline" 
                      className="mt-4"
                      onClick={() => {
                        setSearchQuery("");
                        setSelectedCategory("all");
                        setSelectedType("all");
                      }}
                    >
                      Clear Filters
                    </Button>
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

function Label({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={`text-sm text-gray-700 ${className || ""}`}>{children}</div>;
}
