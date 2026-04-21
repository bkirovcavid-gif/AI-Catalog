import { useI18n } from "@/lib/i18n";
import { Link } from "wouter";

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="w-full py-12 mt-auto border-t border-border/40">
      <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <div>
          <span className="font-semibold text-foreground mr-2">WHICH-AI</span>
          {t("footer.text")}
        </div>
        <div className="flex items-center gap-6">
          <Link href="/admin" className="hover:text-foreground transition-colors">
            {t("nav.admin")}
          </Link>
        </div>
      </div>
    </footer>
  );
}
