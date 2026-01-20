import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Code, Cloud, Terminal, ExternalLink } from "lucide-react";
import heroBg from "@assets/generated_images/abstract_blue_tech_grid_background_with_depth.png";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-primary text-primary-foreground">
        <div 
          className="absolute inset-0 z-0 opacity-20"
          style={{
            backgroundImage: `url(${heroBg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-transparent to-primary/90" />
        
        <div className="container relative z-10 px-4 py-24 sm:px-6 lg:px-8 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-heading tracking-tight mb-6 max-w-4xl">
              Custom Web Development & <span className="text-accent">IT Solutions</span> for Ontario Businesses
            </h1>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-primary-foreground/80 max-w-2xl mb-10 leading-relaxed"
          >
            I build high-performance websites, handle domains/hosting, manage Microsoft accounts, and engineer Azure workflows to streamline your operations.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <Link href="/portfolio">
              <Button size="lg" className="w-full sm:w-auto text-base h-12 px-8 bg-accent hover:bg-accent/90 text-white font-semibold">
                View Portfolio
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-base h-12 px-8 bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-white">
                Get a Free Quote
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services Teaser */}
      <section className="py-24 bg-background">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold font-heading mb-4 text-primary">Expert Services</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Tailored technical solutions designed to help your business grow efficiently.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Code className="w-10 h-10 text-accent" />,
                title: "Custom Websites",
                description: "Hand-coded, fast, and responsive websites built from scratch. Starting at $500.",
                link: "/services"
              },
              {
                icon: <Cloud className="w-10 h-10 text-accent" />,
                title: "Azure Engineering",
                description: "Cloud architecture and workflow optimization using Microsoft Azure.",
                link: "/services"
              },
              {
                icon: <Terminal className="w-10 h-10 text-accent" />,
                title: "IT Management",
                description: "Domain setup, hosting configuration, and Microsoft 365 account management.",
                link: "/services"
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-8 rounded-2xl bg-card border hover:shadow-lg transition-shadow duration-300"
              >
                <div className="mb-6">{service.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-primary">{service.title}</h3>
                <p className="text-muted-foreground mb-6">{service.description}</p>
                <Link href={service.link} className="inline-flex items-center text-accent font-medium hover:text-accent/80 transition-colors">
                  Learn more <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 bg-muted/30">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <h2 className="text-3xl font-bold font-heading mb-4 text-primary">Featured Projects</h2>
              <p className="text-muted-foreground">Proven results with real local clients.</p>
            </div>
            <Link href="/portfolio">
              <Button variant="outline" className="group">
                View All Projects <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
             {[
              {
                title: "Talencor Staffing",
                category: "Recruitment Platform",
                desc: "Custom HTML/CSS/JS build with high-performance metrics.",
                color: "bg-blue-600"
              },
              {
                title: "RPM Auto Sales",
                category: "Automotive Inventory",
                desc: "Fast-loading inventory showcase for a local dealership.",
                color: "bg-red-600"
              },
              {
                title: "TSG Fulfillment",
                category: "Logistics Solutions",
                desc: "Streamlined service pages optimized for conversion.",
                color: "bg-emerald-600"
              }
            ].map((project, i) => (
              <div key={i} className="group relative overflow-hidden rounded-xl border bg-card">
                 <div className={`h-48 w-full ${project.color} opacity-90 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white font-heading font-bold text-2xl`}>
                    {project.title.split(' ')[0]}
                 </div>
                 <div className="p-6">
                    <p className="text-sm text-accent font-medium mb-2">{project.category}</p>
                    <h3 className="text-xl font-bold text-primary mb-2">{project.title}</h3>
                    <p className="text-muted-foreground text-sm">{project.desc}</p>
                 </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
         <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="container px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-6">Ready to optimize your business?</h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-10 text-lg">
            Let's discuss how we can build a faster, more effective digital presence for your company.
          </p>
          <Link href="/contact">
            <Button size="lg" className="h-14 px-8 text-lg bg-accent hover:bg-accent/90 text-white font-semibold shadow-lg shadow-accent/20">
              Contact Me Today
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
