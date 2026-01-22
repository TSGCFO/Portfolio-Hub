import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Code, Cloud, Terminal, Star, Quote, MapPin, DollarSign, Shield } from "lucide-react";
import heroBg from "@assets/generated_images/abstract_blue_tech_grid_background_with_depth.png";
import talencorImg from "@assets/generated_images/professional_staffing_agency_website_mockup_on_laptop_screen.png";
import rpmImg from "@assets/generated_images/automotive_dealership_website_inventory_mockup_on_laptop_screen.png";
import tsgImg from "@assets/generated_images/logistics_and_fulfillment_dashboard_mockup_on_laptop_screen.png";
import { motion } from "framer-motion";
import { useSEO } from "@/hooks/use-seo";

export default function Home() {
  useSEO({
    title: "Custom Web Development & Azure Solutions",
    description: "Fast, bespoke websites and Azure cloud solutions for small businesses in Ontario. Local GTA support, transparent pricing, custom code built from scratch."
  });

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
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-transparent to-primary/95" />
        
        <div className="container relative z-10 px-4 py-24 sm:px-6 lg:px-8 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block mb-4 px-3 py-1 rounded-full border border-accent/30 bg-accent/10 text-accent text-sm font-medium backdrop-blur-sm">
              Based in Vaughan, Ontario
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-heading tracking-tight mb-6 max-w-4xl">
              Fast, Bespoke Websites & <span className="text-accent text-glow">Azure Solutions</span> for Small Businesses in Ontario
            </h1>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-primary-foreground/80 max-w-2xl mb-8 leading-relaxed"
          >
            I build high-performance websites, handle domains/hosting, and engineer Azure workflows. No bloat, just code that drives results.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-6 sm:gap-8 mb-10"
          >
            <div className="flex items-center gap-2 text-sm text-primary-foreground/80">
              <MapPin className="w-4 h-4 text-accent" />
              <span>Local Support in GTA</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-primary-foreground/80">
              <Code className="w-4 h-4 text-accent" />
              <span>Custom Code Built From Scratch</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-primary-foreground/80">
              <DollarSign className="w-4 h-4 text-accent" />
              <span>Transparent Pricing</span>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <Link href="/portfolio">
              <Button size="lg" className="w-full sm:w-auto text-base h-12 px-8 bg-accent hover:bg-accent/90 text-white font-semibold shadow-lg shadow-accent/20 transition-all hover:scale-105">
                View Portfolio
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-base h-12 px-8 bg-transparent border-primary-foreground/20 text-primary-foreground hover:bg-white/5 hover:border-white/40 transition-all">
                Get a Free Quote
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services Teaser */}
      <section className="py-24 bg-background relative">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4 text-primary">Expert Services</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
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
                className="group p-8 rounded-2xl bg-card border border-border/50 hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5 transition-all duration-300"
              >
                <div className="mb-6 p-3 bg-accent/5 rounded-xl w-fit group-hover:bg-accent/10 transition-colors">{service.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-primary">{service.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
                <Link href={service.link} className="inline-flex items-center text-accent font-medium hover:text-accent/80 transition-colors group-hover:translate-x-1 duration-300">
                  Learn more <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 bg-muted/30 border-y border-border/50">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4 text-primary">Featured Projects</h2>
              <p className="text-muted-foreground text-lg">Proven results with real local clients.</p>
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
                image: talencorImg
              },
              {
                title: "RPM Auto Sales",
                category: "Automotive Inventory",
                desc: "Fast-loading inventory showcase for a local dealership.",
                image: rpmImg
              },
              {
                title: "TSG Fulfillment",
                category: "Logistics Solutions",
                desc: "Streamlined service pages optimized for conversion.",
                image: tsgImg
              }
            ].map((project, i) => (
              <div key={i} className="group relative overflow-hidden rounded-xl border bg-card hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                 <div className="aspect-video w-full overflow-hidden bg-muted">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                 </div>
                 <div className="p-6">
                    <p className="text-xs font-bold uppercase tracking-wider text-accent mb-2">{project.category}</p>
                    <h3 className="text-xl font-bold text-primary mb-2">{project.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{project.desc}</p>
                 </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-background">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4 text-primary">Client Trust</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              What business owners say about working with me.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
             {[
               {
                 quote: "Hassan transformed our outdated site into a modern, fast platform. Our candidate applications increased by 40% in the first month.",
                 author: "Sarah J.",
                 role: "Director, Talencor Staffing"
               },
               {
                 quote: "The inventory system he built is incredibly easy to manage and looks great on mobile. Exactly what we needed for our dealership.",
                 author: "Mike R.",
                 role: "Owner, RPM Auto Sales"
               }
             ].map((testimonial, i) => (
               <div key={i} className="bg-card p-8 rounded-2xl border border-border/50 shadow-sm relative">
                 <Quote className="absolute top-6 right-6 w-8 h-8 text-accent/10" />
                 <div className="flex gap-1 mb-4">
                   {[1,2,3,4,5].map(star => <Star key={star} className="w-4 h-4 text-amber-400 fill-current" />)}
                 </div>
                 <p className="text-foreground/80 mb-6 italic leading-relaxed">"{testimonial.quote}"</p>
                 <div>
                   <p className="font-bold text-primary">{testimonial.author}</p>
                   <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                 </div>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Client Logos Section */}
      <section className="py-16 bg-muted/20 border-y border-border/30">
        <div className="container px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h3 className="text-lg font-semibold text-muted-foreground mb-8">Trusted By Local Businesses</h3>
            <div className="flex flex-wrap justify-center gap-4 md:gap-8">
              {["Talencor Staffing", "RPM Auto Sales", "TSG Fulfillment"].map((client, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="px-6 py-3 rounded-lg border border-border/50 bg-card text-primary font-medium text-sm md:text-base"
                >
                  {client}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Badges Section */}
      <section className="py-10 bg-background">
        <div className="container px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap justify-center items-center gap-6 md:gap-10"
          >
            {["Microsoft Partner", "Azure Certified", "Custom Code Only"].map((badge, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.1 }}
                className="flex items-center gap-2 text-muted-foreground text-sm"
              >
                <Shield className="w-4 h-4 text-accent/70" />
                <span>{badge}</span>
              </motion.div>
            ))}
          </motion.div>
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
            <Button size="lg" className="h-14 px-8 text-lg bg-accent hover:bg-accent/90 text-white font-semibold shadow-lg shadow-accent/20 transition-all hover:scale-105">
              Contact Me Today
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
