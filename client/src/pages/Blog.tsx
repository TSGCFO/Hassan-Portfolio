import { useQuery } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";
import { Link } from "wouter";
import type { BlogPost } from "@shared/schema";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Calendar, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Blog() {
  const { data: posts, isLoading } = useQuery<BlogPost[]>({
    queryKey: ["/api/blog-posts"],
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12" data-testid="blog-page">
      <Helmet>
        <title>Blog | Hassan Sadiq</title>
        <meta name="description" content="Technical articles on web development, architecture decisions, and lessons learned from building production applications." />
        <meta property="og:title" content="Blog | Hassan Sadiq" />
        <meta property="og:description" content="Technical articles on web development, architecture decisions, and lessons learned from building production applications." />
      </Helmet>
      <Link href="/">
        <Button variant="ghost" data-testid="button-back-home">
          <ArrowLeft />
          Back to Home
        </Button>
      </Link>

      <div className="mt-8 space-y-4">
        <h1 className="text-4xl font-bold" data-testid="text-blog-title">Blog</h1>
        <p className="text-lg text-muted-foreground" data-testid="text-blog-subtitle">Thoughts on development, design, and technology.</p>
      </div>

      <div className="mt-10 space-y-6">
        {isLoading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <Card key={i} data-testid={`skeleton-card-${i}`}>
              <CardContent className="p-6 space-y-4">
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
                <div className="flex gap-2">
                  <Skeleton className="h-5 w-16" />
                  <Skeleton className="h-5 w-16" />
                </div>
              </CardContent>
            </Card>
          ))
        ) : posts && posts.length > 0 ? (
          posts.map((post) => (
            <Card key={post.id} data-testid={`card-blog-post-${post.id}`}>
              <CardContent className="p-6 space-y-4">
                <h2 className="text-2xl font-semibold" data-testid={`text-post-title-${post.id}`}>{post.title}</h2>
                <p className="text-muted-foreground line-clamp-2" data-testid={`text-post-excerpt-${post.id}`}>{post.excerpt}</p>
                <div className="flex items-center gap-4 flex-wrap">
                  {post.tags && post.tags.length > 0 && (
                    <div className="flex gap-2 flex-wrap">
                      {post.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" data-testid={`badge-tag-${tag?.toLowerCase().replace(/\s+/g, "-")}-${post.id}`}>
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  )}
                  {post.publishedAt && (
                    <div className="flex items-center gap-1 text-sm text-muted-foreground" data-testid={`text-post-date-${post.id}`}>
                      <Calendar className="w-3 h-3" />
                      {new Date(post.publishedAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </div>
                  )}
                </div>
                <Link href={`/blog/${post.slug}`}>
                  <Button variant="ghost" data-testid={`link-read-more-${post.id}`}>
                    Read More
                    <ArrowRight />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))
        ) : (
          <div className="text-center py-20" data-testid="text-no-posts">
            <p className="text-muted-foreground">No blog posts yet. Check back soon!</p>
          </div>
        )}
      </div>
    </div>
  );
}
