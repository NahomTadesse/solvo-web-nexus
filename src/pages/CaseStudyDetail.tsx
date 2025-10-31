import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ExternalLink, CheckCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import caseFintech from "@/assets/case-fintech.jpg";
import caseHealthcare from "@/assets/case-healthcare.jpg";
import caseRetail from "@/assets/case-retail.jpg";

const CaseStudyDetail = () => {
  const { id } = useParams();

  const caseStudies: Record<string, any> = {
    "fintech-platform": {
      title: "FinTech Trading Platform",
      client: "Global Financial Services",
      industry: "Financial Technology",
      image: caseFintech,
      tags: ["Fintech", "Web App", "React", "Node.js", "AWS"],
      overview: "A comprehensive real-time trading platform designed to serve institutional and retail investors with advanced analytics, lightning-fast execution, and enterprise-grade security.",
      challenge: "The client needed a platform that could handle millions of transactions per day with sub-second latency while maintaining 99.99% uptime and adhering to strict financial regulations.",
      objectives: [
        "Process 1M+ trades daily with minimal latency",
        "Implement real-time market data streaming",
        "Ensure regulatory compliance (SEC, FINRA)",
        "Scale to support 100K+ concurrent users",
      ],
      approach: "We architected a microservices-based solution using React for the frontend, Node.js for the backend, and AWS for cloud infrastructure. The platform leverages WebSocket connections for real-time data and implements sophisticated caching strategies.",
      results: [
        { metric: "60%", description: "Reduction in trade execution time" },
        { metric: "99.99%", description: "Platform uptime achieved" },
        { metric: "100K+", description: "Active daily users" },
        { metric: "45%", description: "Increase in user satisfaction" },
      ],
      technologies: ["React", "TypeScript", "Node.js", "WebSocket", "PostgreSQL", "Redis", "AWS", "Kubernetes"],
      testimonial: "TechFlow delivered a platform that exceeded our expectations. Their technical expertise and attention to detail were exceptional.",
      testimonialAuthor: "John Smith, CTO",
    },
    "healthcare-app": {
      title: "Healthcare Patient Portal",
      client: "Leading Healthcare Provider",
      industry: "Healthcare",
      image: caseHealthcare,
      tags: ["Healthcare", "Mobile App", "React Native", "HIPAA"],
      overview: "A HIPAA-compliant patient portal enabling seamless communication between patients and healthcare providers, with features for appointment scheduling, medical records access, and secure messaging.",
      challenge: "Create a user-friendly mobile application that meets strict HIPAA compliance requirements while providing instant access to sensitive medical information.",
      objectives: [
        "Achieve HIPAA compliance for all data handling",
        "Enable secure patient-provider communication",
        "Integrate with existing EHR systems",
        "Support 50K+ patients with optimal performance",
      ],
      approach: "We developed a cross-platform mobile app using React Native with end-to-end encryption, biometric authentication, and comprehensive audit logging. The backend API was built with Python/Django and integrated with major EHR systems.",
      results: [
        { metric: "70%", description: "Reduction in phone call volume" },
        { metric: "85%", description: "Patient adoption rate" },
        { metric: "50K+", description: "Active patients" },
        { metric: "40%", description: "Improvement in appointment adherence" },
      ],
      technologies: ["React Native", "Python", "Django", "PostgreSQL", "Azure", "FHIR", "OAuth 2.0"],
      testimonial: "The patient portal has transformed how we deliver care. Our patients love the convenience and security.",
      testimonialAuthor: "Dr. Sarah Johnson, Chief Medical Officer",
    },
    "retail-platform": {
      title: "E-Commerce Platform",
      client: "Multi-Brand Retailer",
      industry: "Retail",
      image: caseRetail,
      tags: ["Retail", "E-Commerce", "Next.js", "AWS"],
      overview: "An omnichannel e-commerce platform that unifies online and in-store experiences, featuring AI-powered recommendations, real-time inventory management, and seamless checkout.",
      challenge: "Build a scalable platform that could handle peak traffic during sales events while providing personalized shopping experiences across multiple brands.",
      objectives: [
        "Support 500K+ concurrent users during peak times",
        "Implement AI-powered product recommendations",
        "Reduce cart abandonment rates",
        "Unify inventory across online and physical stores",
      ],
      approach: "We built a headless e-commerce architecture using Next.js for the frontend, with microservices handling catalog, cart, checkout, and recommendations. Machine learning models were deployed to personalize the shopping experience.",
      results: [
        { metric: "45%", description: "Increase in conversion rate" },
        { metric: "30%", description: "Reduction in cart abandonment" },
        { metric: "2M+", description: "Monthly active users" },
        { metric: "99.95%", description: "Uptime during peak sales" },
      ],
      technologies: ["Next.js", "TypeScript", "Python", "TensorFlow", "MongoDB", "Redis", "AWS", "Stripe"],
      testimonial: "Our new platform has dramatically improved our online sales and customer satisfaction. TechFlow was the perfect partner.",
      testimonialAuthor: "Michael Chen, VP of Digital",
    },
    "logistics-platform": {
      title: "Fleet Management System",
      client: "TransGlobal Logistics",
      industry: "Transportation & Logistics",
      image: caseRetail,
      tags: ["Logistics", "IoT", "Real-time", "Maps", "Analytics"],
      overview: "An IoT-enabled fleet management platform providing real-time tracking, route optimization, and predictive maintenance for a fleet of 5,000+ commercial vehicles across North America.",
      challenge: "The client struggled with inefficient routing, high fuel costs, vehicle downtime, and lack of real-time visibility into fleet operations. They needed a comprehensive solution to optimize logistics operations.",
      objectives: [
        "Track 5,000+ vehicles in real-time across multiple regions",
        "Reduce fuel consumption through intelligent route optimization",
        "Implement predictive maintenance to minimize downtime",
        "Provide actionable analytics for fleet managers",
      ],
      approach: "We built a cloud-based platform integrating IoT sensors, GPS tracking, and machine learning algorithms. The system uses real-time traffic data, weather conditions, and historical patterns to optimize routes dynamically. Predictive maintenance models analyze vehicle telemetry to forecast maintenance needs.",
      results: [
        { metric: "25%", description: "Reduction in fuel costs" },
        { metric: "35%", description: "Faster delivery times" },
        { metric: "40%", description: "Decrease in vehicle downtime" },
        { metric: "$2.5M", description: "Annual cost savings" },
      ],
      technologies: ["React", "Node.js", "Python", "TensorFlow", "MongoDB", "Google Maps API", "AWS IoT", "WebSocket"],
      testimonial: "This platform has revolutionized our logistics operations. The ROI exceeded our projections within the first year.",
      testimonialAuthor: "Robert Martinez, Director of Operations",
    },
    "edtech-platform": {
      title: "Adaptive Learning Platform",
      client: "EduTech Academy",
      industry: "Education Technology",
      image: caseHealthcare,
      tags: ["EdTech", "AI", "Video", "Analytics", "Mobile"],
      overview: "An AI-powered learning management system that adapts to each student's learning style and pace, serving 100,000+ students across 500+ courses with personalized learning paths and real-time progress tracking.",
      challenge: "Traditional one-size-fits-all education wasn't working. Students had different learning speeds, styles, and needs. The client needed a platform that could personalize education at scale while providing instructors with actionable insights.",
      objectives: [
        "Deliver personalized learning experiences for 100K+ students",
        "Implement AI-driven content recommendations",
        "Support live and recorded video instruction",
        "Provide comprehensive analytics for educators",
      ],
      approach: "We developed a sophisticated LMS using machine learning algorithms to analyze student performance, engagement patterns, and learning preferences. The platform adapts content difficulty, suggests relevant materials, and identifies struggling students early. Video streaming infrastructure supports thousands of concurrent sessions with adaptive bitrate.",
      results: [
        { metric: "60%", description: "Increase in student engagement" },
        { metric: "45%", description: "Improvement in course completion rates" },
        { metric: "80%", description: "Student satisfaction rating" },
        { metric: "100K+", description: "Active monthly learners" },
      ],
      technologies: ["React", "Next.js", "Python", "PyTorch", "PostgreSQL", "Redis", "AWS", "WebRTC", "Stripe"],
      testimonial: "The adaptive learning technology has transformed how we deliver education. Students are more engaged and achieving better outcomes.",
      testimonialAuthor: "Dr. Emily Thompson, Dean of Academic Programs",
    },
    "manufacturing-erp": {
      title: "Smart Manufacturing ERP",
      client: "IndustrialTech Corp",
      industry: "Manufacturing",
      image: caseFintech,
      tags: ["Manufacturing", "ERP", "Cloud", "Integration", "IoT"],
      overview: "A cloud-based enterprise resource planning system that integrates production management, inventory control, supply chain logistics, and quality assurance for a global manufacturing operation with 15 facilities.",
      challenge: "The client was using legacy on-premise systems that couldn't communicate with each other, leading to data silos, inefficiencies, and poor visibility across operations. Manual processes were error-prone and time-consuming.",
      objectives: [
        "Integrate 15 manufacturing facilities into a unified system",
        "Automate production planning and inventory management",
        "Provide real-time visibility across the entire supply chain",
        "Reduce operational costs and improve efficiency",
      ],
      approach: "We implemented a modern cloud-based ERP system with modules for production, inventory, procurement, quality control, and analytics. The system integrates with existing machinery through IoT sensors and legacy systems through custom APIs. Machine learning models optimize production schedules and inventory levels.",
      results: [
        { metric: "30%", description: "Reduction in operational costs" },
        { metric: "40%", description: "Improvement in production efficiency" },
        { metric: "50%", description: "Faster order fulfillment" },
        { metric: "95%", description: "Inventory accuracy rate" },
      ],
      technologies: ["React", "Angular", "Java", "Spring Boot", "PostgreSQL", "RabbitMQ", "Docker", "Kubernetes", "AWS"],
      testimonial: "The new ERP system has given us unprecedented visibility and control over our operations. It's been a game-changer for our business.",
      testimonialAuthor: "James Wilson, VP of Manufacturing",
    },
  };

  const study = caseStudies[id || ""];

  if (!study) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Case Study Not Found</h1>
          <Link to="/work">
            <Button variant="default" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <ArrowLeft className="mr-2 w-4 h-4" /> Back to Work
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] overflow-hidden">
        <img src={study.image} alt={study.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/80 flex items-center">
          <div className="container mx-auto px-4">
            <Link to="/work">
              <Button variant="ghost" className="text-primary-foreground hover:text-accent mb-6">
                <ArrowLeft className="mr-2 w-4 h-4" /> Back to Work
              </Button>
            </Link>
            <div className="flex flex-wrap gap-2 mb-4">
              {study.tags.map((tag: string) => (
                <Badge key={tag} variant="secondary" className="bg-accent text-accent-foreground">
                  {tag}
                </Badge>
              ))}
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-4">{study.title}</h1>
            <p className="text-xl text-primary-foreground/90">{study.client} • {study.industry}</p>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold mb-6 text-foreground">Project Overview</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">{study.overview}</p>
        </div>
      </section>

      {/* Challenge & Objectives */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-foreground">The Challenge</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">{study.challenge}</p>
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-6 text-foreground">Objectives</h2>
              <ul className="space-y-3">
                {study.objectives.map((objective: string) => (
                  <li key={objective} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                    <span className="text-muted-foreground">{objective}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl font-bold mb-6 text-foreground">Our Approach</h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">{study.approach}</p>
          <div>
            <h3 className="text-xl font-semibold mb-4 text-foreground">Technologies Used</h3>
            <div className="flex flex-wrap gap-3">
              {study.technologies.map((tech: string) => (
                <span key={tech} className="px-4 py-2 bg-accent/10 text-accent rounded-lg font-medium">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl font-bold mb-12 text-center text-foreground">Results & Impact</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {study.results.map((result: any) => (
              <div key={result.description} className="text-center">
                <div className="text-5xl font-bold text-accent mb-2">{result.metric}</div>
                <div className="text-muted-foreground">{result.description}</div>
              </div>
            ))}
          </div>
          <div className="bg-background rounded-lg p-8 max-w-3xl mx-auto">
            <blockquote className="text-xl italic text-foreground mb-4">
              "{study.testimonial}"
            </blockquote>
            <p className="text-muted-foreground">— {study.testimonialAuthor}</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Start Your Project?</h2>
          <p className="text-xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
            Let's discuss how we can help transform your business
          </p>
          <Link to="/contact">
            <Button size="lg" variant="secondary" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              Get in Touch <ExternalLink className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default CaseStudyDetail;
