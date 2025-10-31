import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Clients = () => {
  const testimonials = [
    {
      quote: "TechFlow transformed our digital presence with their innovative solutions. Their team's expertise and dedication exceeded all expectations.",
      author: "Sarah Johnson",
      position: "CTO, Global Financial Services",
      rating: 5,
    },
    {
      quote: "Working with TechFlow was a game-changer for our healthcare platform. They understood our complex requirements and delivered beyond our expectations.",
      author: "Dr. Michael Chen",
      position: "Chief Medical Officer, Healthcare Provider",
      rating: 5,
    },
    {
      quote: "The e-commerce platform TechFlow built for us has dramatically improved our online sales and customer satisfaction. Highly recommended!",
      author: "Emily Rodriguez",
      position: "VP of Digital, Multi-Brand Retailer",
      rating: 5,
    },
    {
      quote: "Their technical expertise and project management skills are outstanding. TechFlow delivered our project on time and within budget.",
      author: "David Kim",
      position: "CIO, Educational Institution",
      rating: 5,
    },
    {
      quote: "TechFlow's AI solutions have revolutionized our data analytics capabilities. The ROI has been exceptional.",
      author: "Lisa Anderson",
      position: "Director of Analytics, Tech Startup",
      rating: 5,
    },
    {
      quote: "From concept to deployment, TechFlow was the perfect partner. Their attention to detail and commitment to quality is unmatched.",
      author: "James Wilson",
      position: "CEO, Logistics Company",
      rating: 5,
    },
  ];

  const clientLogos = [
    { name: "Microsoft", industry: "Technology" },
    { name: "Amazon", industry: "E-commerce" },
    { name: "Google", industry: "Technology" },
    { name: "Apple", industry: "Technology" },
    { name: "Meta", industry: "Social Media" },
    { name: "Netflix", industry: "Entertainment" },
    { name: "Tesla", industry: "Automotive" },
    { name: "Uber", industry: "Transportation" },
    { name: "Airbnb", industry: "Hospitality" },
    { name: "Spotify", industry: "Music" },
    { name: "Adobe", industry: "Software" },
    { name: "Salesforce", industry: "CRM" },
  ];

  const industries = [
    { name: "Finance & Banking", count: 25 },
    { name: "Healthcare", count: 18 },
    { name: "Retail & E-commerce", count: 22 },
    { name: "Education", count: 15 },
    { name: "Technology", count: 30 },
    { name: "Manufacturing", count: 12 },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark/98 via-primary/95 to-accent/25">
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: `linear-gradient(hsl(195 100% 50% / 0.1) 1px, transparent 1px), linear-gradient(90deg, hsl(195 100% 50% / 0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }} />
        </div>
        <div className="relative container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in text-white">
            Our Clients
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-4xl mx-auto animate-fade-in-up leading-relaxed">
            Trusted by industry leaders worldwide to deliver exceptional software solutions that drive business growth
          </p>
        </div>
      </section>

      {/* Client Logos */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Companies We Work With</h2>
            <p className="text-lg text-muted-foreground">
              Partnering with industry leaders across various sectors
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {clientLogos.map((client, index) => (
              <div
                key={client.name}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-8 text-center">
                    <h3 className="text-xl font-bold text-foreground mb-2">{client.name}</h3>
                    <p className="text-sm text-muted-foreground">{client.industry}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Industries We Serve</h2>
            <p className="text-lg text-muted-foreground">
              Deep expertise across multiple sectors
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {industries.map((industry, index) => (
              <div
                key={industry.name}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-2 text-foreground">{industry.name}</h3>
                    <p className="text-accent font-bold">{industry.count}+ projects</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">What Our Clients Say</h2>
            <p className="text-lg text-muted-foreground">
              Real feedback from real clients
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.author}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 flex flex-col h-full">
                    <Quote className="w-10 h-10 text-accent mb-4" />
                    <div className="flex gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                      ))}
                    </div>
                    <p className="text-muted-foreground mb-4 italic flex-grow">"{testimonial.quote}"</p>
                    <div className="border-t border-border pt-4">
                      <p className="font-semibold text-foreground">{testimonial.author}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.position}</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "50+", label: "Global Clients" },
              { value: "200+", label: "Projects Delivered" },
              { value: "99%", label: "Satisfaction Rate" },
              { value: "15+", label: "Years in Business" },
            ].map((stat, index) => (
              <div key={stat.label} className="animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="text-4xl md:text-5xl font-bold text-accent mb-2">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Clients;
