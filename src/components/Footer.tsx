"use client";

const footerLinks = {
  Protocol: [
    { label: "How It Works", href: "#process" },
    { label: "Benefits", href: "#solution" },
    { label: "Results", href: "#testimonials" },
    { label: "Subscribe", href: "#cta" },
  ],
  Science: [
    { label: "Research", href: "#" },
    { label: "Advisory Board", href: "#" },
    { label: "Methodology", href: "#" },
    { label: "Case Studies", href: "#" },
  ],
  Company: [
    { label: "About", href: "#about" },
    { label: "Careers", href: "#" },
    { label: "Press", href: "#" },
    { label: "Contact", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-border bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 lg:gap-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <a href="#" className="flex items-center gap-2 group">
              <div className="w-7 h-7 bg-accent rounded-sm rotate-45 group-hover:rotate-[135deg] transition-transform duration-500" />
              <span className="text-base font-bold tracking-tight">
                VELOCITY<span className="text-accent">LABS</span>
              </span>
            </a>
            <p className="mt-4 text-sm text-muted leading-relaxed max-w-xs">
              High-performance optimization for people who measure results, not intentions.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-xs font-semibold tracking-widest uppercase text-foreground mb-4">
                {title}
              </h4>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-muted hover:text-accent transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted/50">
            &copy; {new Date().getFullYear()} Velocity Labs. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-muted/50 hover:text-muted transition-colors">
              Privacy
            </a>
            <a href="#" className="text-xs text-muted/50 hover:text-muted transition-colors">
              Terms
            </a>
            <a href="#" className="text-xs text-muted/50 hover:text-muted transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
