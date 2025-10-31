import { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  slug: string;
}

const ServiceCard = ({ icon: Icon, title, description, slug }: ServiceCardProps) => {
  return (
    <Link to={`/services/${slug}`}>
      <Card className="group hover:shadow-lg transition-all duration-300 border-border hover:border-accent h-full cursor-pointer">
        <CardContent className="p-6">
          <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
            <Icon className="w-6 h-6 text-accent group-hover:text-accent-foreground" />
          </div>
          <h3 className="text-xl font-semibold mb-2 text-foreground group-hover:text-accent transition-colors flex items-center justify-between">
            {title}
            <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
          </h3>
          <p className="text-muted-foreground">{description}</p>
        </CardContent>
      </Card>
    </Link>
  );
};

export default ServiceCard;
