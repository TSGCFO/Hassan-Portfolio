import { useRoute, Link } from "wouter";
import { Helmet } from "react-helmet-async";
import { projects } from "@/data/projects";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ExternalLink } from "lucide-react";

export default function ProjectDetail() {
  const [, params] = useRoute("/projects/:slug");
  const project = projects.find((p) => p.slug === params?.slug);

  if (!project) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12" data-testid="project-not-found">
        <Link href="/#portfolio">
          <Button variant="ghost" data-testid="button-back-portfolio">
            <ArrowLeft />
            Back to Portfolio
          </Button>
        </Link>
        <div className="text-center py-20">
          <h1 className="text-4xl font-bold mb-4" data-testid="text-404-title">Project Not Found</h1>
          <p className="text-muted-foreground" data-testid="text-404-message">The project you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12" data-testid="project-detail-page">
      <Helmet>
        <title>{project.title} | Hassan Sadiq</title>
        <meta name="description" content={project.description} />
        <meta property="og:title" content={`${project.title} | Hassan Sadiq`} />
        <meta property="og:description" content={project.description} />
      </Helmet>
      <Link href="/#portfolio">
        <Button variant="ghost" data-testid="button-back-portfolio">
          <ArrowLeft />
          Back to Portfolio
        </Button>
      </Link>

      <div className="mt-8 space-y-8">
        <img
          src={project.image}
          alt={project.title}
          className="w-full rounded-lg aspect-video object-cover"
          data-testid="img-project-cover"
        />

        <div className="space-y-4">
          <div className="flex items-center gap-3 flex-wrap">
            <Badge variant="secondary" data-testid="badge-project-category">{project.category}</Badge>
          </div>
          <h1 className="text-4xl font-bold" data-testid="text-project-title">{project.title}</h1>
          <p className="text-lg text-muted-foreground" data-testid="text-project-description">{project.description}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-3" data-testid="section-problem">
            <h2 className="text-2xl font-semibold">The Problem</h2>
            <p className="text-muted-foreground" data-testid="text-project-problem">{project.problem}</p>
          </div>
          <div className="space-y-3" data-testid="section-solution">
            <h2 className="text-2xl font-semibold">The Solution</h2>
            <p className="text-muted-foreground" data-testid="text-project-solution">{project.solution}</p>
          </div>
        </div>

        <div className="space-y-4" data-testid="section-tech-stack">
          <h2 className="text-2xl font-semibold">Tech Stack</h2>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <Badge key={tech} variant="outline" data-testid={`badge-tech-${tech.toLowerCase().replace(/\s+/g, "-")}`}>
                {tech}
              </Badge>
            ))}
          </div>
        </div>

        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
          <Button data-testid="button-visit-live-site">
            Visit Live Site
            <ExternalLink />
          </Button>
        </a>
      </div>
    </div>
  );
}
