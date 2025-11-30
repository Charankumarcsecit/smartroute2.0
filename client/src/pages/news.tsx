import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Newspaper,
  TrendingUp,
  Sparkles,
  Globe,
  Clock,
  ExternalLink,
  RefreshCw,
  AlertTriangle,
  Car,
  MapPin,
  Calendar,
  Eye,
  Share2,
  Bookmark,
  BookmarkCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

interface NewsArticle {
  title: string;
  description: string;
  content: string;
  url: string;
  image: string;
  publishedAt: string;
  source: {
    name: string;
    url: string;
  };
}

interface NewsResponse {
  articles: NewsArticle[];
  totalArticles: number;
}

const languages = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
  { code: 'bn', name: 'বাংলা', flag: '🇮🇳' },
  { code: 'te', name: 'తెలుగు', flag: '🇮🇳' },
  { code: 'mr', name: 'मराठी', flag: '🇮🇳' },
  { code: 'ta', name: 'தமிழ்', flag: '🇮🇳' },
  { code: 'gu', name: 'ગુજરાતી', flag: '🇮🇳' },
  { code: 'kn', name: 'ಕನ್ನಡ', flag: '🇮🇳' },
  { code: 'ml', name: 'മലയാളം', flag: '🇮🇳' },
];

export default function News() {
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [savedArticles, setSavedArticles] = useState<Set<string>>(new Set());
  const [recommendationIndex, setRecommendationIndex] = useState(0);
  const [lastRotation, setLastRotation] = useState(Date.now());

  // Load saved articles from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('savedNews');
    if (saved) {
      setSavedArticles(new Set(JSON.parse(saved)));
    }
  }, []);

  // Rotate AI recommendations every 5 minutes
  useEffect(() => {
    const interval = setInterval(() => {
      setRecommendationIndex(prev => prev + 1);
      setLastRotation(Date.now());
    }, 5 * 60 * 1000); // 5 minutes

    return () => clearInterval(interval);
  }, []);

  // Fetch AI recommended news (traffic, accidents)
  const { data: recommendedNews, isLoading: loadingRecommended, refetch: refetchRecommended } = useQuery<NewsResponse>({
    queryKey: ['/api/news/recommended', selectedLanguage, recommendationIndex],
    queryFn: async () => {
      const response = await fetch(`/api/news/recommended?lang=${selectedLanguage}`);
      if (!response.ok) throw new Error('Failed to fetch recommended news');
      return response.json();
    },
    refetchInterval: 5 * 60 * 1000, // Auto-refresh every 5 minutes
  });

  // Fetch popular news
  const { data: popularNews, isLoading: loadingPopular, refetch: refetchPopular } = useQuery<NewsResponse>({
    queryKey: ['/api/news/popular', selectedLanguage],
    queryFn: async () => {
      const response = await fetch(`/api/news/popular?lang=${selectedLanguage}`);
      if (!response.ok) throw new Error('Failed to fetch popular news');
      return response.json();
    },
  });

  // Fetch traffic news
  const { data: trafficNews, isLoading: loadingTraffic, refetch: refetchTraffic } = useQuery<NewsResponse>({
    queryKey: ['/api/news/traffic', selectedLanguage],
    queryFn: async () => {
      const response = await fetch(`/api/news/traffic?lang=${selectedLanguage}`);
      if (!response.ok) throw new Error('Failed to fetch traffic news');
      return response.json();
    },
  });

  const toggleSaveArticle = (url: string) => {
    const newSaved = new Set(savedArticles);
    if (newSaved.has(url)) {
      newSaved.delete(url);
    } else {
      newSaved.add(url);
    }
    setSavedArticles(newSaved);
    localStorage.setItem('savedNews', JSON.stringify(Array.from(newSaved)));
  };

  const shareArticle = async (article: NewsArticle) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: article.title,
          text: article.description,
          url: article.url,
        });
      } catch (err) {
        console.log('Share cancelled');
      }
    } else {
      navigator.clipboard.writeText(article.url);
      alert('Link copied to clipboard!');
    }
  };

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  };

  const NewsCard = ({ article, featured = false }: { article: NewsArticle; featured?: boolean }) => {
    const isSaved = savedArticles.has(article.url);

    return (
      <Card className={cn(
        "overflow-hidden hover:shadow-lg transition-all duration-300 group",
        featured && "border-2 border-orange-200 dark:border-orange-800"
      )}>
        <div className="relative">
          {article.image && (
            <div className="aspect-video overflow-hidden bg-muted">
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x225?text=News+Image';
                }}
              />
            </div>
          )}
          {featured && (
            <Badge className="absolute top-2 left-2 bg-gradient-to-r from-orange-500 to-red-600 text-white border-0">
              <Sparkles className="h-3 w-3 mr-1" />
              AI Recommended
            </Badge>
          )}
        </div>
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-2 mb-2">
            <Badge variant="outline" className="text-xs">
              {article.source.name}
            </Badge>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              {formatTimeAgo(article.publishedAt)}
            </div>
          </div>
          <CardTitle className={cn(
            "line-clamp-2 group-hover:text-orange-600 transition-colors",
            featured ? "text-lg" : "text-base"
          )}>
            {article.title}
          </CardTitle>
          <CardDescription className="line-clamp-3 text-sm">
            {article.description}
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="flex items-center justify-between gap-2">
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="sm"
                className="h-8 px-2"
                onClick={() => toggleSaveArticle(article.url)}
              >
                {isSaved ? (
                  <BookmarkCheck className="h-4 w-4 text-orange-600" />
                ) : (
                  <Bookmark className="h-4 w-4" />
                )}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="h-8 px-2"
                onClick={() => shareArticle(article)}
              >
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
            <Button
              variant="default"
              size="sm"
              className="bg-gradient-to-r from-orange-500 to-blue-600 hover:from-orange-600 hover:to-blue-700"
              onClick={() => window.open(article.url, '_blank')}
            >
              Read More
              <ExternalLink className="h-3 w-3 ml-1" />
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  };

  const SkeletonCard = () => (
    <Card>
      <div className="aspect-video bg-muted">
        <Skeleton className="w-full h-full" />
      </div>
      <CardHeader>
        <Skeleton className="h-4 w-24 mb-2" />
        <Skeleton className="h-6 w-full mb-2" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
      </CardHeader>
    </Card>
  );

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 p-6 rounded-2xl bg-gradient-to-br from-orange-50 via-white to-blue-50 dark:from-orange-950/20 dark:via-background dark:to-blue-950/20 border-2 border-orange-100 dark:border-orange-900/20 shadow-lg">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-orange-500 to-blue-600 flex items-center justify-center shadow-lg">
              <Newspaper className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-orange-600 to-blue-600 bg-clip-text text-transparent">
                Travel News
              </h1>
              <p className="text-muted-foreground text-sm">
                Stay updated with traffic, accidents & travel news
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
            <SelectTrigger className="w-[180px]">
              <Globe className="h-4 w-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {languages.map((lang) => (
                <SelectItem key={lang.code} value={lang.code}>
                  {lang.flag} {lang.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            size="icon"
            onClick={() => {
              refetchRecommended();
              setLastRotation(Date.now());
            }}
          >
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* AI Recommended Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-orange-600" />
            <h2 className="text-2xl font-bold">AI Recommended for You</h2>
          </div>
          <Badge variant="secondary" className="gap-1">
            <RefreshCw className="h-3 w-3" />
            Auto-updates every 5 min
          </Badge>
        </div>

        <Alert className="border-orange-200 bg-orange-50 dark:bg-orange-950/20">
          <AlertTriangle className="h-4 w-4 text-orange-600" />
          <AlertDescription className="text-orange-900 dark:text-orange-100">
            <strong>Priority Updates:</strong> Traffic incidents, road accidents, and travel advisories for Indian roads
          </AlertDescription>
        </Alert>

        {loadingRecommended ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => <SkeletonCard key={i} />)}
          </div>
        ) : recommendedNews?.articles.length ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {recommendedNews.articles.slice(0, 6).map((article, idx) => (
              <NewsCard key={idx} article={article} featured={true} />
            ))}
          </div>
        ) : (
          <Card className="p-8 text-center">
            <Newspaper className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground">No recommended news available at the moment</p>
          </Card>
        )}
      </div>

      {/* Tabs for different news categories */}
      <Tabs defaultValue="popular" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="popular" className="gap-2">
            <TrendingUp className="h-4 w-4" />
            Popular News
          </TabsTrigger>
          <TabsTrigger value="traffic" className="gap-2">
            <Car className="h-4 w-4" />
            Traffic & Accidents
          </TabsTrigger>
          <TabsTrigger value="saved" className="gap-2">
            <BookmarkCheck className="h-4 w-4" />
            Saved ({savedArticles.size})
          </TabsTrigger>
        </TabsList>

        {/* Popular News */}
        <TabsContent value="popular" className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-blue-600" />
              <h2 className="text-2xl font-bold">Popular News</h2>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => refetchPopular()}
              className="gap-2"
            >
              <RefreshCw className="h-4 w-4" />
              Refresh
            </Button>
          </div>

          {loadingPopular ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((i) => <SkeletonCard key={i} />)}
            </div>
          ) : popularNews?.articles.length ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {popularNews.articles.map((article, idx) => (
                <NewsCard key={idx} article={article} />
              ))}
            </div>
          ) : (
            <Card className="p-8 text-center">
              <Newspaper className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">No popular news available</p>
            </Card>
          )}
        </TabsContent>

        {/* Traffic & Accidents */}
        <TabsContent value="traffic" className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Car className="h-5 w-5 text-red-600" />
              <h2 className="text-2xl font-bold">Traffic & Road Safety</h2>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => refetchTraffic()}
              className="gap-2"
            >
              <RefreshCw className="h-4 w-4" />
              Refresh
            </Button>
          </div>

          {loadingTraffic ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((i) => <SkeletonCard key={i} />)}
            </div>
          ) : trafficNews?.articles.length ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {trafficNews.articles.map((article, idx) => (
                <NewsCard key={idx} article={article} />
              ))}
            </div>
          ) : (
            <Card className="p-8 text-center">
              <Car className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">No traffic news available</p>
            </Card>
          )}
        </TabsContent>

        {/* Saved Articles */}
        <TabsContent value="saved" className="space-y-4">
          <div className="flex items-center gap-2">
            <BookmarkCheck className="h-5 w-5 text-green-600" />
            <h2 className="text-2xl font-bold">Saved Articles</h2>
          </div>

          {savedArticles.size === 0 ? (
            <Card className="p-8 text-center">
              <Bookmark className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">No saved articles yet</p>
              <p className="text-sm text-muted-foreground mt-2">
                Click the bookmark icon on any article to save it
              </p>
            </Card>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {Array.from(savedArticles).map((url) => {
                // Find the article from all news sources
                const allArticles = [
                  ...(recommendedNews?.articles || []),
                  ...(popularNews?.articles || []),
                  ...(trafficNews?.articles || []),
                ];
                const article = allArticles.find(a => a.url === url);
                return article ? <NewsCard key={url} article={article} /> : null;
              })}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
