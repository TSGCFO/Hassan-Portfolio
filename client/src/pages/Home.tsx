import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";
import { Link } from "wouter";
import { z } from "zod";
import { Check, Quote, ArrowRight, Calendar } from "lucide-react";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { cn } from "@/lib/utils";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { testimonials } from "@/data/testimonials";
import { insertContactSchema } from "@shared/schema";
import type { BlogPost } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";

const contactFormSchema = insertContactSchema.extend({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export default function Home() {
  const { toast } = useToast();

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      budget: "",
      message: "",
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: ContactFormValues) => {
      await apiRequest("POST", "/api/contacts", data);
    },
    onSuccess: () => {
      toast({
        title: "Message sent!",
        description: "Thanks for reaching out. I'll get back to you within 24 hours.",
      });
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/contacts"] });
    },
    onError: () => {
      toast({
        title: "Something went wrong",
        description: "Please try again or email me directly.",
        variant: "destructive",
      });
    },
  });

  const { data: blogPosts, isLoading: blogLoading } = useQuery<BlogPost[]>({
    queryKey: ["/api/blog-posts"],
  });

  function onSubmit(data: ContactFormValues) {
    contactMutation.mutate(data);
  }

  return (
    <div className="scroll-smooth">
      <Helmet>
        <title>Hassan Sadiq | Full-Stack Technical Partner</title>
        <meta name="description" content="Hassan Sadiq builds production-ready web applications. Full-stack technical partner turning complex ideas into scalable, polished software that drives real business results." />
        <meta property="og:title" content="Hassan Sadiq | Full-Stack Technical Partner" />
        <meta property="og:description" content="Full-stack technical partner turning complex ideas into scalable, polished software that drives real business results." />
      </Helmet>
      <section
        data-testid="section-hero"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-background" />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              "radial-gradient(ellipse at 30% 50%, hsl(217 91% 35% / 0.3), transparent 60%), radial-gradient(ellipse at 70% 60%, hsl(262 52% 47% / 0.2), transparent 60%)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1
                data-testid="text-hero-headline"
                className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-tight"
              >
                I Build Production-Ready Web Applications
              </h1>
              <p
                data-testid="text-hero-subheadline"
                className="text-lg sm:text-xl text-muted-foreground mt-6 max-w-xl"
              >
                Full-Stack Technical Partner — Turning complex ideas into scalable, polished
                software that drives real business results.
              </p>
              <div className="flex flex-wrap gap-4 mt-8">
                <Button asChild data-testid="button-view-work">
                  <a href="#portfolio">View My Work</a>
                </Button>
                <Button variant="outline" asChild data-testid="button-book-call">
                  <a href="#contact">Book a Discovery Call</a>
                </Button>
              </div>
            </div>
            <div
              data-testid="display-code-snippet"
              className="hidden lg:block rounded-md border border-card-border bg-card p-6 font-mono text-sm text-muted-foreground"
            >
              <div className="flex gap-2 mb-4">
                <span className="w-3 h-3 rounded-full bg-destructive/60" />
                <span className="w-3 h-3 rounded-full bg-chart-4/60" />
                <span className="w-3 h-3 rounded-full bg-chart-2/60" />
              </div>
              <pre className="leading-relaxed">
                <code>
                  <span className="text-chart-3">const</span>{" "}
                  <span className="text-chart-2">project</span> ={" "}
                  <span className="text-chart-3">await</span>{" "}
                  <span className="text-chart-1">buildMVP</span>{"({\n"}
                  {"  "}
                  <span className="text-chart-4">stack</span>:{" "}
                  <span className="text-chart-2">"React + Node.js"</span>,{"\n"}
                  {"  "}
                  <span className="text-chart-4">database</span>:{" "}
                  <span className="text-chart-2">"PostgreSQL"</span>,{"\n"}
                  {"  "}
                  <span className="text-chart-4">deploy</span>:{" "}
                  <span className="text-chart-2">"AWS"</span>,{"\n"}
                  {"  "}
                  <span className="text-chart-4">quality</span>:{" "}
                  <span className="text-chart-2">"production-ready"</span>,{"\n"}
                  {"}"});{"\n\n"}
                  <span className="text-chart-3">console</span>.
                  <span className="text-chart-1">log</span>(project.
                  <span className="text-chart-4">status</span>);{"\n"}
                  <span className="text-muted-foreground/60">{"// => \"shipped\""}</span>
                </code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      <section
        id="portfolio"
        data-testid="section-portfolio"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28"
      >
        <h2 data-testid="text-portfolio-heading" className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
          Featured Projects
        </h2>
        <p data-testid="text-portfolio-subtitle" className="text-lg text-muted-foreground mt-4 max-w-2xl">
          Real-world applications built for real businesses. Each project solved unique challenges and delivered measurable results.
        </p>
        <div className="grid sm:grid-cols-2 gap-8 mt-12">
          {projects.map((project) => (
            <Link key={project.slug} href={`/projects/${project.slug}`}>
              <Card
                data-testid={`card-project-${project.slug}`}
                className="overflow-visible transition-transform duration-200 hover:scale-[1.02] cursor-pointer"
              >
                <div className="relative aspect-video overflow-hidden rounded-t-xl">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    data-testid={`img-project-${project.slug}`}
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <CardTitle className="text-xl" data-testid={`text-project-title-${project.slug}`}>
                      {project.title}
                    </CardTitle>
                    <Badge variant="secondary" data-testid={`badge-category-${project.slug}`}>
                      {project.category}
                    </Badge>
                  </div>
                  <CardDescription data-testid={`text-project-tagline-${project.slug}`}>
                    {project.tagline}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <Badge
                        key={tech}
                        variant="outline"
                        className="no-default-hover-elevate no-default-active-elevate"
                        data-testid={`badge-tech-${project.slug}-${tech}`}
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section
        id="services"
        data-testid="section-services"
        className="bg-card/50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <h2 data-testid="text-services-heading" className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Services & Pricing
          </h2>
          <p data-testid="text-services-subtitle" className="text-lg text-muted-foreground mt-4 max-w-2xl">
            Transparent pricing for quality work. Every engagement includes clear milestones, regular updates, and post-launch support.
          </p>
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {services.map((service, index) => (
              <Card
                key={service.title}
                data-testid={`card-service-${index}`}
                className={cn(
                  "flex flex-col",
                  service.highlight && "border-primary"
                )}
              >
                <CardHeader>
                  {service.highlight && (
                    <Badge className="w-fit mb-2" data-testid="badge-most-popular">
                      Most Popular
                    </Badge>
                  )}
                  <CardTitle className="text-xl" data-testid={`text-service-title-${index}`}>
                    {service.title}
                  </CardTitle>
                  <div
                    data-testid={`text-service-price-${index}`}
                    className="text-2xl font-bold text-foreground mt-2"
                  >
                    {service.price}
                  </div>
                  <CardDescription data-testid={`text-service-desc-${index}`}>
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <ul className="space-y-3">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                        <span data-testid={`text-feature-${feature.replace(/\s+/g, "-").toLowerCase()}`}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button
                    asChild
                    className="w-full"
                    variant={service.highlight ? "default" : "outline"}
                    data-testid={`button-service-cta-${index}`}
                  >
                    <a href="#contact">{service.cta}</a>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section
        id="about"
        data-testid="section-about"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28"
      >
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="flex justify-center lg:justify-start">
            <Avatar className="h-48 w-48" data-testid="avatar-photo">
              <AvatarFallback
                className="text-4xl font-bold"
                style={{
                  background: "linear-gradient(135deg, hsl(217 91% 35%), hsl(262 52% 47%))",
                  color: "white",
                }}
              >
                HS
              </AvatarFallback>
            </Avatar>
          </div>
          <div>
            <h2 data-testid="text-about-name" className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              Hassan Sadiq
            </h2>
            <p data-testid="text-about-title" className="text-lg text-muted-foreground mt-1">
              Full-Stack Developer & Technical Partner
            </p>
            <p data-testid="text-about-bio" className="text-muted-foreground mt-6 leading-relaxed">
              With over 8 years of experience building production web applications, I specialize in
              turning complex business requirements into elegant, scalable software solutions.
              I've helped startups and established businesses alike build everything from MVPs to
              enterprise-grade platforms.
            </p>
            <div className="flex flex-wrap gap-2 mt-6">
              {[
                "React", "Next.js", "Node.js", "TypeScript", "PostgreSQL", "MongoDB",
                "AWS", "Docker", "CI/CD", "REST APIs", "GraphQL", "Tailwind CSS",
              ].map((skill) => (
                <Badge
                  key={skill}
                  variant="secondary"
                  className="no-default-hover-elevate no-default-active-elevate"
                  data-testid={`badge-skill-${skill.replace(/[\s/.]+/g, "-").toLowerCase()}`}
                >
                  {skill}
                </Badge>
              ))}
            </div>
            <div className="flex gap-3 mt-6">
              <Button variant="ghost" size="icon" asChild data-testid="link-github">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <SiGithub className="w-5 h-5" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild data-testid="link-linkedin">
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <SiLinkedin className="w-5 h-5" />
                </a>
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <h3
            data-testid="text-testimonials-heading"
            className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground"
          >
            What Clients Say
          </h3>
          <div className="grid md:grid-cols-3 gap-8 mt-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} data-testid={`card-testimonial-${index}`}>
                <CardContent className="pt-6">
                  <Quote className="w-8 h-8 text-primary/40 mb-4" />
                  <p
                    data-testid={`text-testimonial-quote-${index}`}
                    className="text-muted-foreground leading-relaxed"
                  >
                    "{testimonial.quote}"
                  </p>
                  <div className="mt-6">
                    <p
                      data-testid={`text-testimonial-name-${index}`}
                      className="font-semibold text-foreground"
                    >
                      {testimonial.name}
                    </p>
                    <p
                      data-testid={`text-testimonial-role-${index}`}
                      className="text-sm text-muted-foreground"
                    >
                      {testimonial.role}, {testimonial.company}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section
        data-testid="section-blog"
        className="bg-card/50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <h2 data-testid="text-blog-heading" className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Latest Articles
          </h2>
          <p data-testid="text-blog-subtitle" className="text-lg text-muted-foreground mt-4 max-w-2xl">
            Thoughts on web development, architecture decisions, and lessons learned from building real products.
          </p>
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {blogLoading ? (
              Array.from({ length: 3 }).map((_, i) => (
                <Card key={i} data-testid={`skeleton-blog-${i}`}>
                  <CardHeader>
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-full mt-2" />
                    <Skeleton className="h-4 w-2/3 mt-1" />
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-2">
                      <Skeleton className="h-5 w-16" />
                      <Skeleton className="h-5 w-16" />
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : blogPosts && blogPosts.length > 0 ? (
              blogPosts.slice(0, 3).map((post) => (
                <Card key={post.slug} data-testid={`card-blog-${post.slug}`}>
                  <CardHeader>
                    <CardTitle className="text-lg" data-testid={`text-blog-title-${post.slug}`}>
                      {post.title}
                    </CardTitle>
                    <CardDescription
                      data-testid={`text-blog-excerpt-${post.slug}`}
                      className="line-clamp-3"
                    >
                      {post.excerpt}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.tags?.map((tag) => (
                        <Badge
                          key={tag}
                          variant="outline"
                          className="no-default-hover-elevate no-default-active-elevate"
                          data-testid={`badge-blog-tag-${tag}`}
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <Link href={`/blog/${post.slug}`}>
                      <span
                        className="text-sm font-medium text-primary inline-flex items-center gap-1 cursor-pointer"
                        data-testid={`link-blog-read-${post.slug}`}
                      >
                        Read More <ArrowRight className="w-3 h-3" />
                      </span>
                    </Link>
                  </CardContent>
                </Card>
              ))
            ) : (
              <p data-testid="text-blog-empty" className="text-muted-foreground col-span-3">
                No articles published yet. Check back soon!
              </p>
            )}
          </div>
        </div>
      </section>

      <section
        id="contact"
        data-testid="section-contact"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28"
      >
        <h2 data-testid="text-contact-heading" className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
          Let's Work Together
        </h2>
        <p data-testid="text-contact-subtitle" className="text-lg text-muted-foreground mt-4 max-w-2xl">
          Have a project in mind? Let's talk about how I can help bring your vision to life.
        </p>
        <div className="grid lg:grid-cols-2 gap-12 mt-12">
          <div>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" data-testid="form-contact">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Your name" data-testid="input-name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="you@example.com" data-testid="input-email" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="company"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Company (optional)</FormLabel>
                      <FormControl>
                        <Input placeholder="Your company" data-testid="input-company" {...field} value={field.value ?? ""} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="budget"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Budget</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value ?? ""}>
                        <FormControl>
                          <SelectTrigger data-testid="select-budget">
                            <SelectValue placeholder="Select a budget range" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Under $5K" data-testid="option-budget-under-5k">Under $5K</SelectItem>
                          <SelectItem value="$5K-$10K" data-testid="option-budget-5k-10k">$5K-$10K</SelectItem>
                          <SelectItem value="$10K-$25K" data-testid="option-budget-10k-25k">$10K-$25K</SelectItem>
                          <SelectItem value="$25K-$50K" data-testid="option-budget-25k-50k">$25K-$50K</SelectItem>
                          <SelectItem value="$50K+" data-testid="option-budget-50k-plus">$50K+</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Message</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Tell me about your project..."
                          className="min-h-[120px]"
                          data-testid="textarea-message"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button
                  type="submit"
                  className="w-full"
                  disabled={contactMutation.isPending}
                  data-testid="button-submit-contact"
                >
                  {contactMutation.isPending ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </Form>
          </div>
          <div>
            <Card data-testid="card-calendly">
              <CardHeader>
                <Calendar className="w-10 h-10 text-primary mb-2" />
                <CardTitle data-testid="text-calendly-heading">Schedule a Discovery Call</CardTitle>
                <CardDescription data-testid="text-calendly-desc">
                  Prefer to talk it through? Book a free 30-minute discovery call to discuss your
                  project requirements, timeline, and how we can work together.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div
                  data-testid="display-calendly-placeholder"
                  className="rounded-md border border-card-border bg-muted/50 p-8 text-center"
                >
                  <p className="text-muted-foreground text-sm">
                    Calendly scheduling will appear here
                  </p>
                  <a
                    href="https://calendly.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary mt-2 inline-block"
                    data-testid="link-calendly"
                  >
                    Open Calendly
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
