import { useQuery } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";
import { useRoute, Link } from "wouter";
import type { BlogPost as BlogPostType } from "@shared/schema";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

function renderContent(content: string) {
  const blocks: { type: string; text: string }[] = [];
  const sections = content.split("\n\n");

  for (const section of sections) {
    const lines = section.split("\n");
    let inCodeBlock = false;
    let codeLines: string[] = [];

    for (const line of lines) {
      if (line.startsWith("```")) {
        if (inCodeBlock) {
          blocks.push({ type: "code", text: codeLines.join("\n") });
          codeLines = [];
          inCodeBlock = false;
        } else {
          inCodeBlock = true;
        }
      } else if (inCodeBlock) {
        codeLines.push(line);
      } else if (line.startsWith("### ")) {
        blocks.push({ type: "h3", text: line.slice(4) });
      } else if (line.startsWith("## ")) {
        blocks.push({ type: "h2", text: line.slice(3) });
      } else if (line.startsWith("- ")) {
        blocks.push({ type: "li", text: line.slice(2) });
      } else if (line.trim()) {
        blocks.push({ type: "p", text: line });
      }
    }

    if (inCodeBlock && codeLines.length > 0) {
      blocks.push({ type: "code", text: codeLines.join("\n") });
    }
  }

  const elements: JSX.Element[] = [];
  let i = 0;
  while (i < blocks.length) {
    const block = blocks[i];
    if (block.type === "li") {
      const listItems: JSX.Element[] = [];
      const startIndex = i;
      while (i < blocks.length && blocks[i].type === "li") {
        listItems.push(
          <li key={i} className="text-muted-foreground list-disc" data-testid={`content-li-${i}`}>{blocks[i].text}</li>
        );
        i++;
      }
      elements.push(
        <ul key={`ul-${startIndex}`} className="ml-6 space-y-1" data-testid={`content-ul-${startIndex}`}>{listItems}</ul>
      );
    } else {
      switch (block.type) {
        case "h2":
          elements.push(<h2 key={i} className="text-2xl font-semibold mt-8 mb-4" data-testid={`content-h2-${i}`}>{block.text}</h2>);
          break;
        case "h3":
          elements.push(<h3 key={i} className="text-xl font-semibold mt-6 mb-3" data-testid={`content-h3-${i}`}>{block.text}</h3>);
          break;
        case "code":
          elements.push(<pre key={i} className="bg-card font-mono text-sm p-4 rounded-lg overflow-x-auto my-4" data-testid={`content-code-${i}`}><code>{block.text}</code></pre>);
          break;
        default:
          elements.push(<p key={i} className="text-muted-foreground leading-relaxed mb-4" data-testid={`content-p-${i}`}>{block.text}</p>);
          break;
      }
      i++;
    }
  }
  return elements;
}

export default function BlogPost() {
  const [, params] = useRoute("/blog/:slug");
  const slug = params?.slug;

  const { data: post, isLoading } = useQuery<BlogPostType>({
    queryKey: ["/api/blog-posts", slug],
    enabled: !!slug,
  });

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12" data-testid="blogpost-loading">
        <Skeleton className="h-8 w-32 mb-8" />
        <Skeleton className="h-10 w-3/4 mb-4" />
        <Skeleton className="h-5 w-1/3 mb-8" />
        <div className="space-y-4">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12" data-testid="blogpost-not-found">
        <Link href="/blog">
          <Button variant="ghost" data-testid="button-back-blog">
            <ArrowLeft />
            Back to Blog
          </Button>
        </Link>
        <div className="text-center py-20">
          <h1 className="text-4xl font-bold mb-4" data-testid="text-404-title">Post Not Found</h1>
          <p className="text-muted-foreground" data-testid="text-404-message">The blog post you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12" data-testid="blogpost-detail-page">
      <Link href="/blog">
        <Button variant="ghost" data-testid="button-back-blog">
          <ArrowLeft />
          Back to Blog
        </Button>
      </Link>

      <Helmet>
        <title>{post.title} | Hassan Sadiq</title>
        <meta name="description" content={post.excerpt} />
        <meta property="og:title" content={`${post.title} | Hassan Sadiq`} />
        <meta property="og:description" content={post.excerpt} />
      </Helmet>

      <article className="mt-8">
        <header className="space-y-4 mb-8">
          <h1 className="text-4xl font-bold" data-testid="text-post-title">{post.title}</h1>
          <div className="flex items-center gap-4 flex-wrap">
            {post.tags && post.tags.length > 0 && (
              <div className="flex gap-2 flex-wrap">
                {post.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" data-testid={`badge-tag-${tag?.toLowerCase().replace(/\s+/g, "-")}`}>
                    {tag}
                  </Badge>
                ))}
              </div>
            )}
            {post.publishedAt && (
              <div className="flex items-center gap-1 text-sm text-muted-foreground" data-testid="text-post-date">
                <Calendar className="w-3 h-3" />
                {new Date(post.publishedAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </div>
            )}
          </div>
        </header>

        <div className="space-y-1" data-testid="post-content">
          {renderContent(post.content)}
        </div>
      </article>
    </div>
  );
}
