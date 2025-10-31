import { Card, CardContent } from "@/components/ui/card";
import { Linkedin, Mail, Award, Users, Globe, Target, Heart, Zap, Shield, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import teamCollab from "@/assets/team-collab.jpg";

const About = () => {
  const team = [
    {
      name: "Sarah Johnson",
      position: "CEO & Co-Founder",
      bio: "15+ years in software development and business strategy. Previously led engineering teams at Fortune 500 companies. Specializes in digital transformation and enterprise architecture. MIT graduate with MBA from Stanford.",
      linkedin: "#",
      email: "sarah@techflow.com",
    },
    {
      name: "Michael Chen",
      position: "CTO & Co-Founder",
      bio: "Expert in cloud architecture and scalable systems. Former Principal Engineer at Google and Amazon. Led teams building systems serving billions of users. PhD in Computer Science from Carnegie Mellon.",
      linkedin: "#",
      email: "michael@techflow.com",
    },
    {
      name: "Emily Rodriguez",
      position: "VP of Engineering",
      bio: "Passionate about building high-performing teams and delivering quality software. 12 years of experience in full-stack development. Previously at Microsoft and Salesforce. Strong advocate for clean code and best practices.",
      linkedin: "#",
      email: "emily@techflow.com",
    },
    {
      name: "David Kim",
      position: "Head of Design",
      bio: "Award-winning designer with focus on user experience and interface design. 10+ years creating interfaces that users love. Previously Design Director at Apple. Multiple Red Dot and UX awards.",
      linkedin: "#",
      email: "david@techflow.com",
    },
    {
      name: "Dr. Lisa Anderson",
      position: "Head of AI/ML",
      bio: "PhD in Computer Science from MIT specializing in machine learning and artificial intelligence. Published researcher with 20+ papers. Previously Senior Scientist at DeepMind. Expert in neural networks and NLP.",
      linkedin: "#",
      email: "lisa@techflow.com",
    },
    {
      name: "James Wilson",
      position: "VP of Operations",
      bio: "Expert in project management and process optimization with 15 years experience. Certified PMP and Scrum Master. Previously at McKinsey & Company. Ensures projects are delivered on time and exceed expectations.",
      linkedin: "#",
      email: "james@techflow.com",
    },
  ];

  const values = [
    {
      icon: Target,
      title: "Innovation First",
      description: "We embrace cutting-edge technologies and creative solutions to solve complex problems. Continuous learning and experimentation are in our DNA."
    },
    {
      icon: Heart,
      title: "Client Success",
      description: "Our success is measured by the success of our clients. We go above and beyond to ensure every project delivers exceptional value and ROI."
    },
    {
      icon: Shield,
      title: "Quality Excellence",
      description: "We maintain the highest standards in code quality, security, and performance. Every line of code is reviewed, tested, and optimized."
    },
    {
      icon: Users,
      title: "Collaborative Culture",
      description: "We believe in teamwork, open communication, and continuous learning. Our diverse team brings unique perspectives to every challenge."
    },
    {
      icon: Zap,
      title: "Speed & Agility",
      description: "We deliver fast without compromising quality. Agile methodologies and modern DevOps practices enable rapid iteration and deployment."
    },
    {
      icon: Globe,
      title: "Global Mindset",
      description: "With offices and clients worldwide, we understand diverse markets and build solutions that work globally while respecting local needs."
    },
  ];

  const milestones = [
    { year: "2010", event: "TechFlow founded by Sarah Johnson and Michael Chen with a vision to transform businesses through technology" },
    { year: "2012", event: "Reached 20 employees and delivered 50+ successful projects for startups and SMBs" },
    { year: "2014", event: "Opened second office in London and launched dedicated AI/ML division with Dr. Lisa Anderson" },
    { year: "2016", event: "Achieved 100+ projects milestone and secured first Fortune 500 clients including major financial institutions" },
    { year: "2018", event: "Expanded to Asia-Pacific with offices in Singapore. Won Best Software Development Company award" },
    { year: "2020", event: "Reached 100+ team members globally. Launched specialized teams for healthcare, fintech, and e-commerce" },
    { year: "2022", event: "Delivered 300+ projects. Opened R&D center focused on AI, blockchain, and quantum computing" },
    { year: "2025", event: "500+ projects completed, 200+ team members worldwide, serving clients in 40+ countries" },
  ];

  const stats = [
    { icon: Users, value: "200+", label: "Team Members" },
    { icon: Globe, value: "40+", label: "Countries Served" },
    { icon: Award, value: "50+", label: "Industry Awards" },
    { icon: TrendingUp, value: "95%", label: "Client Retention" },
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
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in text-white">About TechFlow</h1>
          <p className="text-xl md:text-2xl lg:text-3xl text-white/90 max-w-4xl mx-auto animate-fade-in-up leading-relaxed">
            Building exceptional software solutions since 2010. 
            We're not just developers—we're strategic partners invested in your success.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-background border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={stat.label} className="text-center animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
                    <stat.icon className="w-8 h-8 text-accent" />
                  </div>
                </div>
                <div className="text-4xl md:text-5xl font-bold text-foreground mb-2">{stat.value}</div>
                <div className="text-muted-foreground font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <img
                src={teamCollab}
                alt="Team collaboration"
                className="rounded-lg shadow-lg w-full h-auto"
              />
            </div>
            <div className="animate-fade-in-up">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground">Our Story</h2>
              <p className="text-lg md:text-xl text-muted-foreground mb-6 leading-relaxed">
                TechFlow was founded in 2010 with a simple yet powerful mission: to help businesses leverage
                technology to achieve their most ambitious goals. What started as a small team of passionate
                developers working from a garage has grown into a global software development powerhouse serving 
                clients across six continents.
              </p>
              <p className="text-lg md:text-xl text-muted-foreground mb-6 leading-relaxed">
                Today, we're proud to have delivered over 500 successful projects, from
                enterprise-scale applications serving millions of users to innovative startup MVPs that 
                secured Series A funding. Our team of 200+ professionals combines deep technical expertise 
                with business acumen to deliver solutions that drive real, measurable results.
              </p>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                We believe in the transformative power of technology to improve businesses and lives.
                That's why we're committed to staying at the forefront of innovation, continuously
                learning new technologies, and delivering excellence in everything we do. Our 95% client 
                retention rate speaks to our unwavering commitment to client success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground">Our Values</h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              The core principles that guide our decisions, shape our culture, and define who we are as a company
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Card className="h-full hover:shadow-lg transition-all duration-300 border-border hover:border-accent">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                      <value.icon className="w-6 h-6 text-accent" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3 text-foreground">{value.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground">Our Journey</h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              From a small startup to a global software development leader—key milestones that shaped our story
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div
                  key={milestone.year}
                  className="flex gap-6 animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex-shrink-0">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-accent to-accent-light flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-lg">
                        {milestone.year}
                      </span>
                    </div>
                  </div>
                  <div className="flex-grow pt-4">
                    <Card className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <p className="text-lg text-muted-foreground leading-relaxed">{milestone.event}</p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground">
              Leadership Team
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Meet the experienced leaders driving TechFlow's vision and guiding our mission to deliver 
              world-class software solutions
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div
                key={member.name}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Card className="h-full hover:shadow-lg transition-all duration-300 border-border hover:border-accent">
                  <CardContent className="p-6">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-accent/20 to-accent/10 flex items-center justify-center mb-4 mx-auto">
                      <span className="text-3xl font-bold text-accent">
                        {member.name.split(" ").map((n) => n[0]).join("")}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-center mb-2 text-foreground">
                      {member.name}
                    </h3>
                    <p className="text-sm text-accent text-center mb-4 font-semibold">{member.position}</p>
                    <p className="text-muted-foreground text-center mb-4 leading-relaxed">{member.bio}</p>
                    <div className="flex gap-3 justify-center pt-4 border-t border-border">
                      <a
                        href={member.linkedin}
                        className="p-2 hover:bg-accent/10 rounded-full transition-colors"
                        aria-label="LinkedIn"
                      >
                        <Linkedin className="w-5 h-5 text-muted-foreground hover:text-accent transition-colors" />
                      </a>
                      <a
                        href={`mailto:${member.email}`}
                        className="p-2 hover:bg-accent/10 rounded-full transition-colors"
                        aria-label="Email"
                      >
                        <Mail className="w-5 h-5 text-muted-foreground hover:text-accent transition-colors" />
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark/98 via-primary/95 to-accent/25">
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: `linear-gradient(hsl(195 100% 50% / 0.1) 1px, transparent 1px), linear-gradient(90deg, hsl(195 100% 50% / 0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }} />
        </div>
        <div className="relative container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">Join Our Growing Team</h2>
          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto leading-relaxed">
            We're always looking for talented, passionate individuals to join our team and help us build 
            the future of software. Work on exciting projects, learn from industry experts, and grow your career.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="border-2 border-white/90 bg-transparent text-white hover:bg-white hover:text-primary shadow-sm hover:shadow-md backdrop-blur-sm">
              View Open Positions
            </Button>
            <Link to="/contact">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 shadow-md hover:shadow-lg font-bold">
                Get in Touch
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
