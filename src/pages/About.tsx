import { Card, CardContent } from "@/components/ui/card";
import { Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import teamCollab from "@/assets/team-collab.jpg";

const About = () => {
  const team = [
    {
      name: "Sarah Johnson",
      position: "CEO & Co-Founder",
      bio: "15+ years in software development and business strategy. Previously led engineering teams at Fortune 500 companies.",
      linkedin: "#",
      email: "sarah@techflow.com",
    },
    {
      name: "Michael Chen",
      position: "CTO & Co-Founder",
      bio: "Expert in cloud architecture and scalable systems. Former Principal Engineer at leading tech companies.",
      linkedin: "#",
      email: "michael@techflow.com",
    },
    {
      name: "Emily Rodriguez",
      position: "VP of Engineering",
      bio: "Passionate about building high-performing teams. 12 years of experience in full-stack development.",
      linkedin: "#",
      email: "emily@techflow.com",
    },
    {
      name: "David Kim",
      position: "Head of Design",
      bio: "Award-winning designer with focus on user experience. Creates interfaces that users love.",
      linkedin: "#",
      email: "david@techflow.com",
    },
    {
      name: "Lisa Anderson",
      position: "Head of AI/ML",
      bio: "PhD in Computer Science. Specializes in machine learning and artificial intelligence solutions.",
      linkedin: "#",
      email: "lisa@techflow.com",
    },
    {
      name: "James Wilson",
      position: "VP of Operations",
      bio: "Expert in project management and process optimization. Ensures projects are delivered on time.",
      linkedin: "#",
      email: "james@techflow.com",
    },
  ];

  const values = [
    {
      title: "Innovation First",
      description:
        "We embrace cutting-edge technologies and creative solutions to solve complex problems.",
    },
    {
      title: "Client Success",
      description:
        "Our success is measured by the success of our clients. We go above and beyond.",
    },
    {
      title: "Quality Excellence",
      description:
        "We maintain the highest standards in code quality, security, and performance.",
    },
    {
      title: "Collaborative Culture",
      description:
        "We believe in teamwork, open communication, and continuous learning.",
    },
  ];

  const milestones = [
    { year: "2010", event: "TechFlow founded by Sarah Johnson and Michael Chen" },
    { year: "2013", event: "Reached 50 successful projects and expanded team to 20" },
    { year: "2016", event: "Opened second office and launched AI/ML division" },
    { year: "2019", event: "Achieved 100+ projects milestone and Fortune 500 clients" },
    { year: "2022", event: "Expanded globally with offices in Europe and Asia" },
    { year: "2025", event: "200+ projects completed, 100+ team members worldwide" },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">About TechFlow</h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-3xl mx-auto animate-fade-in-up">
            Building exceptional software solutions since 2010
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-background">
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
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">Our Story</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                TechFlow was founded in 2010 with a simple mission: to help businesses leverage
                technology to achieve their goals. What started as a small team of passionate
                developers has grown into a global software development company serving clients
                across industries.
              </p>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Today, we're proud to have delivered over 200 successful projects, from
                enterprise-scale applications to innovative startups. Our team of 100+
                professionals combines technical expertise with business acumen to deliver
                solutions that drive real results.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We believe in the power of technology to transform businesses and improve lives.
                That's why we're committed to staying at the forefront of innovation, continuously
                learning, and delivering excellence in everything we do.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Our Values</h2>
            <p className="text-lg text-muted-foreground">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-3 text-foreground">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Our Journey</h2>
            <p className="text-lg text-muted-foreground">Key milestones in our story</p>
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
                    <div className="w-20 h-20 rounded-full bg-accent flex items-center justify-center">
                      <span className="text-accent-foreground font-bold text-lg">
                        {milestone.year}
                      </span>
                    </div>
                  </div>
                  <div className="flex-grow pt-4">
                    <Card>
                      <CardContent className="p-6">
                        <p className="text-lg text-muted-foreground">{milestone.event}</p>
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
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              Leadership Team
            </h2>
            <p className="text-lg text-muted-foreground">
              Meet the people leading TechFlow into the future
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div
                key={member.name}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-24 h-24 rounded-full bg-accent/20 flex items-center justify-center mb-4 mx-auto">
                      <span className="text-3xl font-bold text-accent">
                        {member.name.split(" ").map((n) => n[0]).join("")}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-center mb-2 text-foreground">
                      {member.name}
                    </h3>
                    <p className="text-sm text-accent text-center mb-4">{member.position}</p>
                    <p className="text-muted-foreground text-center mb-4">{member.bio}</p>
                    <div className="flex gap-3 justify-center">
                      <a
                        href={member.linkedin}
                        className="p-2 hover:bg-accent/10 rounded-full transition-colors"
                        aria-label="LinkedIn"
                      >
                        <Linkedin className="w-5 h-5 text-muted-foreground hover:text-accent" />
                      </a>
                      <a
                        href={`mailto:${member.email}`}
                        className="p-2 hover:bg-accent/10 rounded-full transition-colors"
                        aria-label="Email"
                      >
                        <Mail className="w-5 h-5 text-muted-foreground hover:text-accent" />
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
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Join Our Team</h2>
          <p className="text-xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
            We're always looking for talented individuals to join our growing team
          </p>
          <Button
            size="lg"
            variant="secondary"
            className="bg-accent hover:bg-accent/90 text-accent-foreground"
          >
            View Open Positions
          </Button>
        </div>
      </section>
    </div>
  );
};

export default About;
