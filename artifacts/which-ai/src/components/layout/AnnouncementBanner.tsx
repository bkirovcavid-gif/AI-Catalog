import { useListActiveAnnouncements } from "@workspace/api-client-react";
import { useI18n } from "@/lib/i18n";
import { ChevronRight } from "lucide-react";

export function AnnouncementBanner() {
  const { data: announcements, isLoading } = useListActiveAnnouncements();
  const { language } = useI18n();

  if (isLoading || !announcements || announcements.length === 0) {
    return null;
  }

  const active = announcements[0];
  
  const getMessage = () => {
    switch (language) {
      case "ru": return active.messageRu;
      case "tr": return active.messageTr;
      case "zh": return active.messageZh;
      case "en":
      default:
        return active.messageEn;
    }
  };

  const Content = () => (
    <div className="w-full bg-primary/10 border-b border-primary/20 text-primary-foreground py-2 px-4 flex items-center justify-center text-sm font-medium transition-colors hover:bg-primary/20">
      <span className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
        {getMessage()}
      </span>
      {active.link && <ChevronRight className="w-4 h-4 ml-1 opacity-70" />}
    </div>
  );

  if (active.link) {
    return (
      <a href={active.link} target="_blank" rel="noopener noreferrer" className="block">
        <Content />
      </a>
    );
  }

  return <Content />;
}
