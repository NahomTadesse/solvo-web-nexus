import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, CheckCircle, Zap, Users, TrendingUp, Award } from "lucide-react";
import teamCollab from "@/assets/team-collab.jpg";
import caseFintech from "@/assets/case-fintech.jpg";

const ServiceDetail = () => {
  const { slug } = useParams();

  const services: Record<string, any> = {
    "custom-software-development": {
      title: "Custom Software Development",
      tagline: "Enterprise-Grade Solutions Tailored to Your Business",
      description: "We build scalable, maintainable applications using cutting-edge technologies and industry best practices. From concept to deployment, our full-stack development team delivers software that drives business growth.",
      image: caseFintech,
      features: [
        {
          icon: Zap,
          title: "Rapid Development",
          description: "Agile methodologies enable us to deliver MVP in 8-12 weeks with continuous iteration based on user feedback."
        },
        {
          icon: Users,
          title: "Expert Team",
          description: "Senior engineers with 10+ years experience in enterprise software development and modern architectures."
        },
        {
          icon: TrendingUp,
          title: "Scalable Architecture",
          description: "Cloud-native solutions designed to grow from 100 to 10M users without performance degradation."
        },
        {
          icon: Award,
          title: "Quality Assurance",
          description: "Test-driven development, code reviews, and automated testing ensure 99.9% uptime and bug-free releases."
        }
      ],
      process: [
        {
          phase: "Discovery & Planning",
          duration: "1-2 Weeks",
          activities: [
            "Stakeholder interviews and requirements gathering",
            "Technical feasibility analysis",
            "Architecture design and technology selection",
            "Project roadmap and sprint planning"
          ]
        },
        {
          phase: "Design & Prototyping",
          duration: "2-3 Weeks",
          activities: [
            "User experience research and persona development",
            "Wireframing and interactive prototypes",
            "UI design system creation",
            "Usability testing with target users"
          ]
        },
        {
          phase: "Development",
          duration: "8-16 Weeks",
          activities: [
            "Agile sprints with 2-week iterations",
            "Continuous integration and deployment",
            "Code reviews and quality assurance",
            "Regular client demos and feedback sessions"
          ]
        },
        {
          phase: "Launch & Support",
          duration: "Ongoing",
          activities: [
            "Production deployment with zero downtime",
            "Performance monitoring and optimization",
            "24/7 support and maintenance",
            "Feature enhancements and updates"
          ]
        }
      ],
      technologies: {
        "Frontend": ["React", "Vue.js", "Angular", "Next.js", "TypeScript", "Tailwind CSS"],
        "Backend": ["Node.js", "Python", "Java", "Go", ".NET", "Ruby on Rails"],
        "Database": ["PostgreSQL", "MongoDB", "Redis", "Elasticsearch"],
        "Cloud": ["AWS", "Azure", "Google Cloud", "Docker", "Kubernetes"]
      },
      caseStudies: [
        {
          title: "FinTech Trading Platform",
          description: "Built real-time trading platform processing 10M+ transactions daily",
          link: "/work/fintech-platform"
        },
        {
          title: "Healthcare Portal",
          description: "HIPAA-compliant patient portal serving 50K+ users",
          link: "/work/healthcare-app"
        }
      ],
      pricing: {
        starting: "$25,000",
        typical: "$50,000 - $200,000",
        enterprise: "Custom Pricing"
      },
      deliverables: [
        "Full source code and documentation",
        "Cloud infrastructure setup",
        "Admin dashboard and analytics",
        "API documentation",
        "Training and knowledge transfer",
        "3 months post-launch support"
      ]
    },
    "web-mobile-applications": {
      title: "Web & Mobile Applications",
      tagline: "Beautiful, Fast, and User-Centric Digital Products",
      description: "Cross-platform mobile apps and responsive web applications that deliver exceptional experiences. We build products users love, combining stunning design with powerful functionality.",
      image: teamCollab,
      features: [
        {
          icon: Zap,
          title: "Cross-Platform",
          description: "Single codebase for iOS, Android, and web, reducing development time by 60% while maintaining native performance."
        },
        {
          icon: Users,
          title: "User-Centric Design",
          description: "Research-driven UX design ensures intuitive interfaces that drive engagement and retention."
        },
        {
          icon: TrendingUp,
          title: "Performance Optimized",
          description: "Lightning-fast load times, smooth animations, and offline functionality for exceptional user experience."
        },
        {
          icon: Award,
          title: "App Store Ready",
          description: "Complete app store submission support including ASO optimization, screenshots, and compliance."
        }
      ],
      process: [
        {
          phase: "Research & Strategy",
          duration: "1-2 Weeks",
          activities: [
            "Market research and competitor analysis",
            "User persona development",
            "Feature prioritization and MVP scope",
            "Platform selection (native vs cross-platform)"
          ]
        },
        {
          phase: "Design",
          duration: "3-4 Weeks",
          activities: [
            "User flow mapping and information architecture",
            "Low-fidelity wireframes",
            "High-fidelity UI design",
            "Interactive prototypes and user testing"
          ]
        },
        {
          phase: "Development",
          duration: "10-20 Weeks",
          activities: [
            "Agile development in 2-week sprints",
            "Native and web app development",
            "Backend API development",
            "Third-party integrations"
          ]
        },
        {
          phase: "Testing & Launch",
          duration: "2-3 Weeks",
          activities: [
            "QA testing across devices",
            "Beta testing with real users",
            "App store submission",
            "Production deployment"
          ]
        }
      ],
      technologies: {
        "Mobile": ["React Native", "Flutter", "iOS (Swift)", "Android (Kotlin)"],
        "Web": ["React", "Next.js", "Vue.js", "Progressive Web Apps"],
        "Backend": ["Node.js", "Python", "GraphQL", "REST APIs"],
        "Tools": ["Firebase", "AWS Amplify", "App Center", "Fastlane"]
      },
      caseStudies: [
        {
          title: "E-Commerce Platform",
          description: "Omnichannel shopping app with 2M+ monthly active users",
          link: "/work/retail-platform"
        }
      ],
      pricing: {
        starting: "$30,000",
        typical: "$60,000 - $250,000",
        enterprise: "Custom Pricing"
      },
      deliverables: [
        "iOS and Android apps (or web app)",
        "Backend infrastructure",
        "Admin panel",
        "Analytics integration",
        "App store assets and submission",
        "User documentation and training"
      ]
    },
    "cloud-devops": {
      title: "Cloud & DevOps Solutions",
      tagline: "Modern Infrastructure That Scales With Your Business",
      description: "Cloud infrastructure setup, migration, and optimization services. We help you leverage the power of AWS, Azure, and Google Cloud with automated deployments and continuous delivery.",
      image: caseFintech,
      features: [
        {
          icon: Zap,
          title: "Automated Deployments",
          description: "CI/CD pipelines that deploy code to production in minutes with zero downtime and automatic rollback."
        },
        {
          icon: Users,
          title: "Infrastructure as Code",
          description: "Version-controlled infrastructure using Terraform, CloudFormation, and Kubernetes for reproducible environments."
        },
        {
          icon: TrendingUp,
          title: "Cost Optimization",
          description: "Reduce cloud costs by 40-60% through right-sizing, auto-scaling, and serverless architectures."
        },
        {
          icon: Award,
          title: "Security First",
          description: "Enterprise-grade security with encryption, VPCs, IAM policies, and compliance monitoring."
        }
      ],
      process: [
        {
          phase: "Assessment",
          duration: "1 Week",
          activities: [
            "Current infrastructure audit",
            "Security and compliance review",
            "Cost analysis and optimization opportunities",
            "Migration strategy development"
          ]
        },
        {
          phase: "Architecture Design",
          duration: "1-2 Weeks",
          activities: [
            "Cloud architecture design",
            "High availability and disaster recovery planning",
            "Network and security configuration",
            "Technology stack selection"
          ]
        },
        {
          phase: "Implementation",
          duration: "4-8 Weeks",
          activities: [
            "Infrastructure provisioning",
            "CI/CD pipeline setup",
            "Migration execution",
            "Monitoring and alerting configuration"
          ]
        },
        {
          phase: "Optimization",
          duration: "Ongoing",
          activities: [
            "Performance monitoring",
            "Cost optimization",
            "Security updates",
            "Scaling and capacity planning"
          ]
        }
      ],
      technologies: {
        "Cloud Platforms": ["AWS", "Azure", "Google Cloud", "DigitalOcean"],
        "Container Orchestration": ["Kubernetes", "Docker", "ECS", "EKS"],
        "CI/CD": ["Jenkins", "GitLab CI", "GitHub Actions", "CircleCI"],
        "Infrastructure as Code": ["Terraform", "Ansible", "CloudFormation", "Pulumi"],
        "Monitoring": ["Prometheus", "Grafana", "DataDog", "New Relic"]
      },
      caseStudies: [
        {
          title: "E-Commerce Migration",
          description: "Migrated legacy infrastructure to AWS, reducing costs by 45%",
          link: "/work/retail-platform"
        }
      ],
      pricing: {
        starting: "$15,000",
        typical: "$30,000 - $150,000",
        enterprise: "Custom Pricing"
      },
      deliverables: [
        "Cloud infrastructure setup",
        "CI/CD pipelines",
        "Monitoring and alerting",
        "Documentation and runbooks",
        "Team training",
        "Ongoing support and optimization"
      ]
    }
  };

  const service = services[slug || ""];

  if (!service) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4 text-foreground">Service Not Found</h1>
          <Link to="/services">
            <Button variant="premium">
              <ArrowLeft className="mr-2 w-4 h-4" /> Back to Services
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-primary-dark/95 via-primary/90 to-accent/30">
            <div className="absolute inset-0 opacity-10" style={{
              backgroundImage: `linear-gradient(hsl(195 100% 50% / 0.1) 1px, transparent 1px), linear-gradient(90deg, hsl(195 100% 50% / 0.1) 1px, transparent 1px)`,
              backgroundSize: '50px 50px'
            }} />
          </div>
        </div>
        <div className="relative container mx-auto px-4">
          <Link to="/services">
            <Button variant="ghost" className="text-white hover:text-accent mb-8">
              <ArrowLeft className="mr-2 w-4 h-4" /> Back to Services
            </Button>
          </Link>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 animate-fade-in">
            {service.title}
          </h1>
          <p className="text-2xl md:text-3xl text-white/90 mb-8 max-w-3xl animate-fade-in-up">
            {service.tagline}
          </p>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl leading-relaxed animate-fade-in-up">
            {service.description}
          </p>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center text-foreground">Key Features & Benefits</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {service.features.map((feature: any, index: number) => (
              <Card key={feature.title} className="hover:shadow-lg transition-all duration-300 animate-fade-in-up border-border hover:border-accent" style={{ animationDelay: `${index * 100}ms` }}>
                <CardContent className="p-8">
                  <div className="w-14 h-14 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                    <feature.icon className="w-7 h-7 text-accent" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-foreground">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Development Process */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center text-foreground">Our Development Process</h2>
          <div className="max-w-5xl mx-auto space-y-8">
            {service.process.map((phase: any, index: number) => (
              <Card key={phase.phase} className="hover:shadow-lg transition-all duration-300 animate-fade-in-up border-border" style={{ animationDelay: `${index * 100}ms` }}>
                <CardContent className="p-8">
                  <div className="flex items-start gap-6">
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent to-accent-light flex items-center justify-center text-white font-bold text-xl">
                        {index + 1}
                      </div>
                    </div>
                    <div className="flex-grow">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-2xl font-bold text-foreground">{phase.phase}</h3>
                        <Badge className="bg-accent/10 text-accent">{phase.duration}</Badge>
                      </div>
                      <ul className="space-y-2">
                        {phase.activities.map((activity: string) => (
                          <li key={activity} className="flex items-start gap-2">
                            <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                            <span className="text-muted-foreground">{activity}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center text-foreground">Technology Stack</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {Object.entries(service.technologies).map(([category, techs]: [string, any], index: number) => (
              <Card key={category} className="hover:shadow-lg transition-all duration-300 animate-fade-in-up border-border hover:border-accent" style={{ animationDelay: `${index * 100}ms` }}>
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold mb-4 text-foreground">{category}</h3>
                  <div className="space-y-2">
                    {techs.map((tech: string) => (
                      <div key={tech} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                        <span className="text-sm text-muted-foreground">{tech}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables & Pricing */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <Card className="hover:shadow-lg transition-shadow border-border">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6 text-foreground">What You'll Get</h3>
                <ul className="space-y-3">
                  {service.deliverables.map((item: string) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-border">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6 text-foreground">Investment Range</h3>
                <div className="space-y-4">
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Starting Price</div>
                    <div className="text-3xl font-bold text-accent">{service.pricing.starting}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Typical Project</div>
                    <div className="text-2xl font-bold text-foreground">{service.pricing.typical}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Enterprise Solutions</div>
                    <div className="text-xl font-semibold text-foreground">{service.pricing.enterprise}</div>
                  </div>
                  <p className="text-sm text-muted-foreground pt-4 border-t border-border">
                    Final pricing depends on project scope, complexity, and timeline. Schedule a free consultation for a detailed quote.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Related Case Studies */}
      {service.caseStudies && service.caseStudies.length > 0 && (
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center text-foreground">Success Stories</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {service.caseStudies.map((study: any, index: number) => (
                <Link key={study.title} to={study.link}>
                  <Card className="h-full hover:shadow-lg transition-all duration-300 animate-fade-in-up border-border hover:border-accent group" style={{ animationDelay: `${index * 100}ms` }}>
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold mb-2 text-foreground group-hover:text-accent transition-colors">{study.title}</h3>
                      <p className="text-muted-foreground">{study.description}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark/98 via-primary/95 to-accent/25">
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: `linear-gradient(hsl(195 100% 50% / 0.1) 1px, transparent 1px), linear-gradient(90deg, hsl(195 100% 50% / 0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }} />
        </div>
        <div className="relative container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">Ready to Get Started?</h2>
          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto leading-relaxed">
            Schedule a free consultation to discuss your project and get a detailed proposal
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 shadow-md hover:shadow-lg font-bold">
                Schedule Consultation
              </Button>
            </Link>
            <Link to="/work">
              <Button size="lg" className="border-2 border-white/90 bg-transparent text-white hover:bg-white hover:text-primary shadow-sm hover:shadow-md backdrop-blur-sm">
                View Case Studies
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetail;
