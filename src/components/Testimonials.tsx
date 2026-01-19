import { Card, CardContent } from "./ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Freelance Designer",
    content: "CoSpace has transformed the way I work. The community is incredible, and the facilities are top-notch. I've made valuable connections and my productivity has skyrocketed.",
    rating: 5
  },
  {
    name: "Michael Chen",
    role: "Startup Founder",
    content: "Moving our team to CoSpace was the best decision we made. The flexible office options grew with us, and the professional environment helped us secure major clients.",
    rating: 5
  },
  {
    name: "Emily Rodriguez",
    role: "Marketing Consultant",
    content: "I love the flexibility of the hot desk option. The atmosphere is inspiring, and the networking events have led to several new business opportunities.",
    rating: 5
  }
];

export function Testimonials() {
  return (
    <section className="py-16 sm:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-gray-900 mb-4">
            What Our Members Say
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Join hundreds of satisfied members who have found their perfect workspace.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="bg-white">
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6">"{testimonial.content}"</p>
                <div>
                  <p className="text-gray-900">{testimonial.name}</p>
                  <p className="text-gray-500 text-sm">{testimonial.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
