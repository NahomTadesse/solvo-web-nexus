import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface HeroButtonProps extends React.ComponentPropsWithoutRef<typeof Button> {
  variant?: "outline" | "secondary";
}

const HeroButton = ({ variant = "outline", className, children, ...props }: HeroButtonProps) => {
  const heroStyles = variant === "outline" 
    ? "border-2 border-white/90 bg-transparent text-white hover:bg-white hover:text-primary shadow-sm hover:shadow-md backdrop-blur-sm"
    : "bg-white text-primary hover:bg-white/90 shadow-md hover:shadow-lg font-bold";
  
  return (
    <Button 
      className={cn(heroStyles, className)} 
      {...props}
    >
      {children}
    </Button>
  );
};

export default HeroButton;
