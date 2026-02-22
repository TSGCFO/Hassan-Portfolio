import { Link } from "wouter";
import { SiGithub, SiLinkedin } from "react-icons/si";

export default function Footer() {
  const navLinks = [
    { label: "Portfolio", href: "#portfolio" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "#contact" },
  ];

  const socialLinks = [
    { icon: SiGithub, href: "https://github.com", label: "GitHub", testId: "link-github" },
    { icon: SiLinkedin, href: "https://linkedin.com", label: "LinkedIn", testId: "link-linkedin" },
  ];

  return (
    <footer className="border-t border-border bg-background/50">
      <div className="px-4 py-12 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) =>
                link.href.startsWith("#") ? (
                  <a
                    key={link.label}
                    href={link.href}
                    data-testid={`footer-link-${link.label.toLowerCase()}`}
                    className="text-foreground/80 hover:text-foreground font-medium text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    key={link.label}
                    href={link.href}
                    data-testid={`footer-link-${link.label.toLowerCase()}`}
                    className="text-foreground/80 hover:text-foreground font-medium text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                )
              )}
            </nav>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Social</h3>
            <div className="flex gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    data-testid={social.testId}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground/80 hover:text-foreground transition-colors duration-200"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col justify-start md:justify-end">
            <p className="text-foreground/60 text-sm">© 2025 Hassan Sadiq. All rights reserved.</p>
          </div>
        </div>

        <div className="border-t border-border/50 pt-8">
          <p className="text-foreground/50 text-xs text-center">
            Crafted with care
          </p>
        </div>
      </div>
    </footer>
  );
}
