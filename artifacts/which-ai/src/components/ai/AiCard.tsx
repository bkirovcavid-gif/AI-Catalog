import { Ai } from "@workspace/api-client-react";
import { useI18n } from "@/lib/i18n";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { ExternalLink } from "lucide-react";

interface AiCardProps {
  ai: Ai;
}

export function AiCard({ ai }: AiCardProps) {
  const { language, t } = useI18n();
  const [imgError, setImgError] = useState(false);

  const getDescription = () => {
    switch (language) {
      case "ru": return ai.descriptionRu || ai.descriptionEn;
      case "tr": return ai.descriptionTr || ai.descriptionEn;
      case "zh": return ai.descriptionZh || ai.descriptionEn;
      case "en":
      default:
        return ai.descriptionEn;
    }
  };

  return (
    <a 
      href={ai.websiteUrl} 
      target="_blank" 
      rel="noopener noreferrer"
      className="group block relative p-5 rounded-2xl bg-card border border-card-border hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5"
    >
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-secondary border border-border/50 flex items-center justify-center overflow-hidden">
          {!imgError && ai.logoUrl ? (
            <img 
              src={ai.logoUrl} 
              alt={`${ai.name} logo`} 
              className="w-8 h-8 object-contain"
              onError={() => setImgError(true)}
            />
          ) : (
            <span className="font-bold text-lg text-muted-foreground">
              {ai.name.charAt(0).toUpperCase()}
            </span>
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-1">
            <h3 className="font-semibold text-foreground truncate group-hover:text-primary transition-colors">
              {ai.name}
            </h3>
            <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <Badge variant="secondary" className="bg-secondary/50 text-xs font-medium">
              {ai.category}
            </Badge>
            <Badge 
              variant="outline" 
              className={`text-[10px] uppercase tracking-wider ${
                ai.pricing === 'free' ? 'text-green-400 border-green-400/20' :
                ai.pricing === 'freemium' ? 'text-yellow-400 border-yellow-400/20' :
                'text-muted-foreground'
              }`}
            >
              {t(`pricing.${ai.pricing}`)}
            </Badge>
            {ai.isPopular && (
              <Badge variant="default" className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 text-[10px] uppercase tracking-wider">
                Popular
              </Badge>
            )}
          </div>
          
          <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
            {getDescription()}
          </p>
        </div>
      </div>
      
      {/* Decorative gradient blur on hover */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-500" />
    </a>
  );
}
