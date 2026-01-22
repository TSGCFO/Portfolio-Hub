import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { Globe, Server, Shield, Cpu, Workflow, Check } from "lucide-react";
import { useSEO } from "@/hooks/use-seo";

export default function Services() {
  useSEO({
    title: "Services & Pricing",
    description: "Web development packages starting at $500, Azure engineering, Microsoft 365 management, and maintenance plans. Transparent pricing for Ontario businesses."
  });

  const services = [
    {
      id: "item-1",
      icon: <Globe className="w-6 h-6 text-accent" />,
      title: "Website Creation",
      price: "Starting at $500",
      content: "Custom-coded sites perfect for small businesses and personal portfolios. Unlike generic builders, my hand-coded approach ensures maximum speed, complete design control, and better SEO foundations. Includes responsive mobile design and basic SEO setup."
    },
    {
      id: "item-2",
      icon: <Server className="w-6 h-6 text-accent" />,
      title: "Domain & Hosting Setup",
      price: "$150–$300 + maintenance",
      content: "Complete handling of the technical infrastructure. I manage domain registration (via GoDaddy/Namecheap), DNS configuration, and secure hosting setup on platforms like Render or Azure. Includes SSL certificates for security."
    },
    {
      id: "item-3",
      icon: <Shield className="w-6 h-6 text-accent" />,
      title: "Microsoft Account Management",
      price: "$60/hour or project-based",
      content: "Expert setup and troubleshooting for Microsoft 365 business accounts. Services include user management, security policy configuration, email migration, and troubleshooting login or access issues."
    },
    {
      id: "item-4",
      icon: <Cpu className="w-6 h-6 text-accent" />,
      title: "Azure Engineering",
      price: "Custom Quotes ($500+)",
      content: "Intermediate-level cloud architecture for business workflows. I can help set up virtual machines, configure storage solutions, and implement logic apps to automate business processes."
    },
    {
      id: "item-5",
      icon: <Workflow className="w-6 h-6 text-accent" />,
      title: "Workflow Solutions",
      price: "Project-based",
      content: "Analysis and optimization of your digital business processes. By leveraging Azure tools and modern automations, I can help improve your operational efficiency by 20–50%."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <section className="bg-primary py-20 text-primary-foreground">
        <div className="container px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6">Tailored IT Services</h1>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            Practical, effective technical solutions tailored to grow your business.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <div className="bg-card border rounded-2xl shadow-sm overflow-hidden p-6 sm:p-10">
            <Accordion type="single" collapsible className="w-full space-y-4">
              {services.map((service) => (
                <AccordionItem key={service.id} value={service.id} className="border rounded-lg px-4 bg-muted/10 hover:bg-muted/20 transition-colors">
                  <AccordionTrigger className="hover:no-underline py-6">
                    <div className="flex items-center gap-4 text-left w-full">
                      <div className="p-2 bg-background rounded-md shadow-sm border text-accent shrink-0">
                        {service.icon}
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between w-full pr-4 gap-2">
                        <span className="font-heading font-bold text-lg text-primary">{service.title}</span>
                        <span className="text-sm font-medium text-accent bg-accent/5 px-3 py-1 rounded-full whitespace-nowrap">
                          {service.price}
                        </span>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base leading-relaxed px-14 pb-6">
                    {service.content}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted/30">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4 text-primary">Web Development Packages</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Choose the package that best fits your project needs and budget.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="relative" data-testid="card-package-basic">
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-xl font-heading">Basic Package</CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-primary">$500</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {["Up to 3 pages", "Mobile responsive", "Basic SEO setup", "Contact form", "1 revision round"].map((feature, index) => (
                    <li key={index} className="flex items-center gap-3 text-muted-foreground">
                      <Check className="w-5 h-5 text-accent shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/contact">
                  <Button className="w-full mt-6" variant="outline">Get Started</Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="relative border-accent border-2 shadow-lg scale-105" data-testid="card-package-standard">
              <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">Most Popular</Badge>
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-xl font-heading">Standard Package</CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-primary">$1,200</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {["Up to 7 pages", "Mobile responsive", "Advanced SEO optimization", "Contact form with email integration", "Blog setup", "3 revision rounds", "1 month support"].map((feature, index) => (
                    <li key={index} className="flex items-center gap-3 text-muted-foreground">
                      <Check className="w-5 h-5 text-accent shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/contact">
                  <Button className="w-full mt-6">Get Started</Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="relative" data-testid="card-package-premium">
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-xl font-heading">Premium Package</CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-primary">$2,500+</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {["Unlimited pages", "Custom design", "Full SEO suite", "E-commerce ready", "CMS integration", "Priority support", "3 months support"].map((feature, index) => (
                    <li key={index} className="flex items-center gap-3 text-muted-foreground">
                      <Check className="w-5 h-5 text-accent shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/contact">
                  <Button className="w-full mt-6" variant="outline">Get Started</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4 text-primary">Maintenance & Support Plans</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Keep your website secure, up-to-date, and running smoothly with ongoing support.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card data-testid="card-support-basic">
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-xl font-heading">Basic Support</CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-primary">$75</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {["Monthly backups", "Security updates", "Email support"].map((feature, index) => (
                    <li key={index} className="flex items-center gap-3 text-muted-foreground">
                      <Check className="w-5 h-5 text-accent shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/contact">
                  <Button className="w-full mt-6" variant="outline">Subscribe</Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-accent border-2" data-testid="card-support-pro">
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-xl font-heading">Pro Support</CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-primary">$150</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {["Weekly backups", "Security monitoring", "Priority email support", "2 hours of updates/changes"].map((feature, index) => (
                    <li key={index} className="flex items-center gap-3 text-muted-foreground">
                      <Check className="w-5 h-5 text-accent shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/contact">
                  <Button className="w-full mt-6">Subscribe</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30 text-center">
        <div className="container px-4">
          <h2 className="text-2xl md:text-3xl font-bold font-heading mb-6 text-primary">Unsure what you need?</h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            I offer a free 15-minute consultation to assess your current setup and recommend the best path forward.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Book Free Consultation
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
