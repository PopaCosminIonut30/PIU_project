import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Star, ThumbsUp, MessageSquare, TrendingUp, Filter } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { toast } from "sonner@2.0.3";

interface Review {
  id: string;
  author: string;
  rating: number;
  location: string;
  date: string;
  title: string;
  content: string;
  helpful: number;
  verified: boolean;
  category: "space" | "amenities" | "community" | "service";
}

const reviews: Review[] = [
  {
    id: "1",
    author: "Sarah Johnson",
    rating: 5,
    location: "Downtown Hub",
    date: "2025-11-10",
    title: "Perfect space for productivity!",
    content: "I've been working from the Downtown Hub for 3 months now and it's been amazing. The wifi is fast, the coffee is great, and the community is super friendly. Highly recommend!",
    helpful: 24,
    verified: true,
    category: "space"
  },
  {
    id: "2",
    author: "Michael Chen",
    rating: 4,
    location: "Tech District",
    date: "2025-11-08",
    title: "Great amenities, minor noise issues",
    content: "The meeting rooms are top-notch and the location is convenient. Only downside is it can get a bit noisy during peak hours, but overall a solid choice.",
    helpful: 15,
    verified: true,
    category: "amenities"
  },
  {
    id: "3",
    author: "Emily Rodriguez",
    rating: 5,
    location: "Creative Quarter",
    date: "2025-11-05",
    title: "Best coworking community I've found",
    content: "What sets this place apart is the community. Regular networking events, collaborative atmosphere, and genuinely helpful staff. Worth every penny!",
    helpful: 31,
    verified: true,
    category: "community"
  },
  {
    id: "4",
    author: "David Kim",
    rating: 3,
    location: "Downtown Hub",
    date: "2025-11-02",
    title: "Good but could be better",
    content: "The space is nice but I wish there were more private phone booths. The open plan is great for collaboration but not ideal for calls.",
    helpful: 8,
    verified: false,
    category: "space"
  },
  {
    id: "5",
    author: "Lisa Anderson",
    rating: 5,
    location: "Tech District",
    date: "2025-10-28",
    title: "Outstanding service and support",
    content: "The staff here goes above and beyond. Had an issue with my desk reservation and they fixed it immediately. Customer service is truly exceptional.",
    helpful: 19,
    verified: true,
    category: "service"
  }
];

const ratingDistribution = [
  { stars: 5, count: 156, percentage: 68 },
  { stars: 4, count: 45, percentage: 20 },
  { stars: 3, count: 18, percentage: 8 },
  { stars: 2, count: 6, percentage: 3 },
  { stars: 1, count: 4, percentage: 2 },
];

export function ReviewsPage() {
  const [activeTab, setActiveTab] = useState("all");
  const [filterLocation, setFilterLocation] = useState("all");
  const [filterRating, setFilterRating] = useState("all");
  const [sortBy, setSortBy] = useState("recent");
  const [showWriteReview, setShowWriteReview] = useState(false);
  const [newReview, setNewReview] = useState({
    title: "",
    content: "",
    rating: 5,
    location: "",
    category: "space"
  });

  const averageRating = 4.5;
  const totalReviews = 229;

  const StarRating = ({ rating, size = "default" }: { rating: number; size?: "default" | "large" }) => {
    const starSize = size === "large" ? "h-6 w-6" : "h-4 w-4";
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`${starSize} ${
              star <= rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
            }`}
          />
        ))}
      </div>
    );
  };

  const handleSubmitReview = () => {
    if (!newReview.title || !newReview.content || !newReview.location) {
      toast.error("Please fill in all required fields");
      return;
    }
    
    toast.success("Thank you for your review! It will be published after moderation.");
    setShowWriteReview(false);
    setNewReview({
      title: "",
      content: "",
      rating: 5,
      location: "",
      category: "space"
    });
  };

  const filteredReviews = reviews.filter(review => {
    if (activeTab !== "all" && review.category !== activeTab) return false;
    if (filterLocation !== "all" && review.location !== filterLocation) return false;
    if (filterRating !== "all" && review.rating !== parseInt(filterRating)) return false;
    return true;
  });

  const sortedReviews = [...filteredReviews].sort((a, b) => {
    if (sortBy === "recent") return new Date(b.date).getTime() - new Date(a.date).getTime();
    if (sortBy === "helpful") return b.helpful - a.helpful;
    if (sortBy === "rating-high") return b.rating - a.rating;
    if (sortBy === "rating-low") return a.rating - b.rating;
    return 0;
  });

  return (
    <div className="min-h-screen bg-gray-50 py-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-gray-900 mb-2">Member Reviews</h1>
          <p className="text-gray-600">See what our community has to say about their experience</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Overall Rating Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Overall Rating</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center mb-6">
                <div className="text-5xl mb-2">{averageRating}</div>
                <StarRating rating={averageRating} size="large" />
                <p className="text-gray-600 mt-2">{totalReviews} reviews</p>
              </div>

              <div className="space-y-3">
                {ratingDistribution.map((dist) => (
                  <div key={dist.stars} className="flex items-center gap-3">
                    <span className="text-sm text-gray-600 w-12">{dist.stars} star</span>
                    <Progress value={dist.percentage} className="flex-1 h-2" />
                    <span className="text-sm text-gray-600 w-12 text-right">{dist.count}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Review Highlights</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <TrendingUp className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Trending Up</div>
                    <div className="text-gray-900">+12% this month</div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <ThumbsUp className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Most Helpful</div>
                    <div className="text-gray-900">356 votes today</div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <MessageSquare className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Active Discussion</div>
                    <div className="text-gray-900">89 comments</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Write Review CTA */}
          <Card className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
            <CardHeader>
              <CardTitle className="text-white">Share Your Experience</CardTitle>
              <CardDescription className="text-blue-100">
                Help others make informed decisions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="mb-6 text-blue-50">
                Your feedback helps us improve and assists others in finding their perfect workspace.
              </p>
              <Button 
                variant="secondary" 
                className="w-full"
                onClick={() => setShowWriteReview(!showWriteReview)}
              >
                <MessageSquare className="h-4 w-4 mr-2" />
                Write a Review
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Write Review Form */}
        {showWriteReview && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Write Your Review</CardTitle>
              <CardDescription>Share your thoughts and experiences with our community</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="review-location">Location *</Label>
                  <Select value={newReview.location} onValueChange={(v) => setNewReview({ ...newReview, location: v })}>
                    <SelectTrigger id="review-location">
                      <SelectValue placeholder="Select location" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Downtown Hub">Downtown Hub</SelectItem>
                      <SelectItem value="Tech District">Tech District</SelectItem>
                      <SelectItem value="Creative Quarter">Creative Quarter</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="review-category">Category *</Label>
                  <Select value={newReview.category} onValueChange={(v) => setNewReview({ ...newReview, category: v })}>
                    <SelectTrigger id="review-category">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="space">Space & Environment</SelectItem>
                      <SelectItem value="amenities">Amenities</SelectItem>
                      <SelectItem value="community">Community</SelectItem>
                      <SelectItem value="service">Service</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label>Your Rating *</Label>
                <div className="flex gap-2 mt-2">
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <button
                      key={rating}
                      type="button"
                      onClick={() => setNewReview({ ...newReview, rating })}
                      className="focus:outline-none"
                    >
                      <Star
                        className={`h-8 w-8 transition-colors ${
                          rating <= newReview.rating
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-300 hover:text-yellow-400"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <Label htmlFor="review-title">Review Title *</Label>
                <Input
                  id="review-title"
                  value={newReview.title}
                  onChange={(e) => setNewReview({ ...newReview, title: e.target.value })}
                  placeholder="Summarize your experience"
                />
              </div>

              <div>
                <Label htmlFor="review-content">Your Review *</Label>
                <Textarea
                  id="review-content"
                  value={newReview.content}
                  onChange={(e) => setNewReview({ ...newReview, content: e.target.value })}
                  placeholder="Tell us about your experience..."
                  rows={6}
                />
              </div>

              <div className="flex gap-3">
                <Button onClick={handleSubmitReview}>Submit Review</Button>
                <Button variant="outline" onClick={() => setShowWriteReview(false)}>Cancel</Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Reviews Section */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Reviews</CardTitle>
              <div className="flex gap-2">
                <Select value={filterLocation} onValueChange={setFilterLocation}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="All Locations" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Locations</SelectItem>
                    <SelectItem value="Downtown Hub">Downtown Hub</SelectItem>
                    <SelectItem value="Tech District">Tech District</SelectItem>
                    <SelectItem value="Creative Quarter">Creative Quarter</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={filterRating} onValueChange={setFilterRating}>
                  <SelectTrigger className="w-36">
                    <SelectValue placeholder="All Ratings" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Ratings</SelectItem>
                    <SelectItem value="5">5 Stars</SelectItem>
                    <SelectItem value="4">4 Stars</SelectItem>
                    <SelectItem value="3">3 Stars</SelectItem>
                    <SelectItem value="2">2 Stars</SelectItem>
                    <SelectItem value="1">1 Star</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-36">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="recent">Most Recent</SelectItem>
                    <SelectItem value="helpful">Most Helpful</SelectItem>
                    <SelectItem value="rating-high">Highest Rating</SelectItem>
                    <SelectItem value="rating-low">Lowest Rating</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="mb-6">
                <TabsTrigger value="all">All Reviews</TabsTrigger>
                <TabsTrigger value="space">Space</TabsTrigger>
                <TabsTrigger value="amenities">Amenities</TabsTrigger>
                <TabsTrigger value="community">Community</TabsTrigger>
                <TabsTrigger value="service">Service</TabsTrigger>
              </TabsList>

              <div className="space-y-6">
                {sortedReviews.map((review) => (
                  <div key={review.id} className="border-b pb-6 last:border-b-0">
                    <div className="flex items-start gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarFallback>
                          {review.author.split(" ").map(n => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>

                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-gray-900">{review.author}</h3>
                          {review.verified && (
                            <Badge variant="secondary" className="text-xs">
                              Verified Member
                            </Badge>
                          )}
                        </div>

                        <div className="flex items-center gap-4 mb-3">
                          <StarRating rating={review.rating} />
                          <span className="text-sm text-gray-500">{review.location}</span>
                          <span className="text-sm text-gray-500">
                            {new Date(review.date).toLocaleDateString()}
                          </span>
                        </div>

                        <h4 className="text-gray-900 mb-2">{review.title}</h4>
                        <p className="text-gray-600 mb-4">{review.content}</p>

                        <div className="flex items-center gap-4">
                          <Button variant="ghost" size="sm" className="gap-2">
                            <ThumbsUp className="h-4 w-4" />
                            Helpful ({review.helpful})
                          </Button>
                          <Button variant="ghost" size="sm" className="gap-2">
                            <MessageSquare className="h-4 w-4" />
                            Reply
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {sortedReviews.length === 0 && (
                  <div className="text-center py-12 text-gray-500">
                    <Filter className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                    <p>No reviews match your filters</p>
                  </div>
                )}
              </div>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
