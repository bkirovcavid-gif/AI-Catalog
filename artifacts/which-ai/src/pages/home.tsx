import { useListAis, useListPopularAis, useListCategories, useGetAiStats } from "@workspace/api-client-react";
import { useI18n } from "@/lib/i18n";
import { AiCard } from "@/components/ai/AiCard";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState, useMemo } from "react";
import { Search, Loader2 } from "lucide-react";

export default function Home() {
  const { t } = useI18n();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string>("all");
  const [pricing, setPricing] = useState<string>("all");

  const { data: ais, isLoading: isLoadingAis } = useListAis({
    search: search || undefined,
    category: category !== "all" ? category : undefined,
    pricing: pricing !== "all" ? pricing : undefined,
  });

  const { data: popularAis } = useListPopularAis();
  const { data: categories } = useListCategories();
  const { data: stats } = useGetAiStats();

  const isFiltering = search || category !== "all" || pricing !== "all";

  return (
    <div className="flex-1 w-full pb-20">
      {/* Hero Section */}
      <section className="relative w-full pt-20 pb-16 px-4 overflow-hidden">
        {/* Abstract background noise/glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[400px] bg-primary/20 blur-[120px] rounded-full pointer-events-none -z-10" />
        
        <div className="container mx-auto max-w-4xl text-center space-y-8">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground">
            Discover the right <span className="text-primary inline-block">AI tool</span>
            <br />for your next idea.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto font-light leading-relaxed">
            A curated midnight gallery of the best artificial intelligence products, carefully selected and beautifully presented.
          </p>

          {/* Stats Strip */}
          {stats && (
            <div className="flex flex-wrap items-center justify-center gap-8 pt-8">
              <div className="flex flex-col items-center">
                <span className="text-3xl font-light text-foreground">{stats.totalAis}</span>
                <span className="text-xs uppercase tracking-widest text-muted-foreground">{t("stats.total_ais")}</span>
              </div>
              <div className="w-px h-8 bg-border/50" />
              <div className="flex flex-col items-center">
                <span className="text-3xl font-light text-foreground">{stats.totalCategories}</span>
                <span className="text-xs uppercase tracking-widest text-muted-foreground">{t("stats.categories")}</span>
              </div>
              <div className="w-px h-8 bg-border/50" />
              <div className="flex flex-col items-center">
                <span className="text-3xl font-light text-foreground">{stats.totalFree}</span>
                <span className="text-xs uppercase tracking-widest text-muted-foreground">{t("stats.free_tools")}</span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Filters */}
      <section className="container mx-auto px-4 max-w-5xl sticky top-16 z-40 py-4 bg-background/80 backdrop-blur-xl border-y border-border/40">
        <div className="flex flex-col md:flex-row items-center gap-4">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("home.search_placeholder")}
              className="w-full pl-10 h-12 bg-secondary/50 border-border/50 focus-visible:ring-primary/50 text-base rounded-xl"
            />
          </div>
          <div className="flex w-full md:w-auto items-center gap-4">
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="w-full md:w-[180px] h-12 bg-secondary/50 border-border/50 rounded-xl">
                <SelectValue placeholder={t("home.all_categories")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("home.all_categories")}</SelectItem>
                {categories?.map((c) => (
                  <SelectItem key={c.category} value={c.category}>
                    {c.category} ({c.count})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={pricing} onValueChange={setPricing}>
              <SelectTrigger className="w-full md:w-[160px] h-12 bg-secondary/50 border-border/50 rounded-xl">
                <SelectValue placeholder={t("home.all_pricing")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("home.all_pricing")}</SelectItem>
                <SelectItem value="free">{t("pricing.free")}</SelectItem>
                <SelectItem value="freemium">{t("pricing.freemium")}</SelectItem>
                <SelectItem value="paid">{t("pricing.paid")}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="container mx-auto px-4 max-w-6xl pt-12 space-y-16">
        
        {/* Popular AIs - Only show if not filtering */}
        {!isFiltering && popularAis && popularAis.length > 0 && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-light tracking-tight">{t("home.popular_ais")}</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {popularAis.map((ai) => (
                <AiCard key={ai.id} ai={ai} />
              ))}
            </div>
          </div>
        )}

        {/* All AIs Grid */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-light tracking-tight">{t("home.browse_catalog")}</h2>
          </div>
          
          {isLoadingAis ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-primary/50" />
            </div>
          ) : ais && ais.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {ais.map((ai) => (
                <AiCard key={ai.id} ai={ai} />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center border border-dashed border-border/50 rounded-2xl bg-secondary/20">
              <p className="text-muted-foreground">{t("home.no_results")}</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
