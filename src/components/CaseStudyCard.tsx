import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";

interface CaseStudyCardProps {
  id: string;
  title: string;
  client: string;
  summary: string;
  image: string;
  tags: string[];
}

const CaseStudyCard = ({ id, title, client, summary, image, tags }: CaseStudyCardProps) => {
  return (
    <Link to={`/work/${id}`}>
      <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 border-border hover:border-accent">
        <div className="relative overflow-hidden aspect-video">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <span className="text-primary-foreground font-semibold flex items-center gap-2">
              View Case Study <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </div>
        <CardContent className="p-6">
          <div className="flex flex-wrap gap-2 mb-3">
            {tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
          <h3 className="text-xl font-semibold mb-2 text-foreground group-hover:text-accent transition-colors">
            {title}
          </h3>
          <p className="text-sm text-muted-foreground mb-2">{client}</p>
          <p className="text-muted-foreground line-clamp-2">{summary}</p>
        </CardContent>
      </Card>
    </Link>
  );
};

export default CaseStudyCard;
