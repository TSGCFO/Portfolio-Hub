import { Button } from "@/components/ui/button";
import { ExternalLink, Code2, Layout, Database, TrendingUp } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import talencorImg from "@assets/generated_images/professional_staffing_agency_website_mockup_on_laptop_screen.png";
import rpmImg from "@assets/generated_images/automotive_dealership_website_inventory_mockup_on_laptop_screen.png";
import tsgImg from "@assets/generated_images/logistics_and_fulfillment_dashboard_mockup_on_laptop_screen.png";
import { useSEO } from "@/hooks/use-seo";

export default function Portfolio() {
  useSEO({
    title: "Portfolio - Recent Projects",
    description: "View real client projects including Talencor Staffing, RPM Auto Sales, and TSG Fulfillment. Custom-coded websites delivering measurable results."
  });

  const projects = [
    {
      id: "talencor",
      title: "Talencor Staffing",
      url: "https://talencor.com",
      description: "Staffing agency needed a professional online presence. I delivered a custom HTML/CSS/JS build with responsive design, dedicated service pages, and a functional contact form.",
      result: "Clean, fast-loading site with 2.1s page load time that attracts clients and candidates effectively—driving a 40% increase in candidate applications with 100% mobile responsive design.",
      metrics: [
        { value: "40%", label: "Increase in Applications" },
        { value: "2.1s", label: "Page Load Time" },
        { value: "100%", label: "Mobile Responsive" }
      ],
      tech: ["HTML5", "CSS3", "JavaScript", "Render Hosting"],
      tags: ["Web Development", "UI Design"],
      image: talencorImg,
    },
    {
      id: "rpmauto",
      title: "RPM Auto Sales",
      url: "https://rpmautosales.ca",
      description: "Local auto dealer required a fast, inventory-focused website. The new site features improved user navigation and mobile optimization to showcase vehicles.",
      result: "Achieved 2x faster load times and a 65% increase in mobile traffic, with 50+ vehicles showcased in an easy-to-browse inventory system.",
      metrics: [
        { value: "2x", label: "Faster Load Times" },
        { value: "65%", label: "Mobile Traffic Increase" },
        { value: "50+", label: "Vehicles Showcased" }
      ],
      tech: ["Custom Stack", "SEO Optimization", "Mobile First"],
      tags: ["Automotive", "Inventory"],
      image: rpmImg,
    },
    {
      id: "tsg",
      title: "TSG Fulfillment",
      url: "https://tsgfulfillment.com",
      description: "Fulfillment logistics provider needed a clear presentation of services. Created a streamlined site optimized for lead generation and information clarity.",
      result: "Professional B2B presentation with sub-2s load time, generating 3x more qualified leads and establishing strong trust with business partners.",
      metrics: [
        { value: "3x", label: "More Qualified Leads" },
        { value: "<2s", label: "Load Time" },
        { value: "B2B", label: "Professional Presentation" }
      ],
      tech: ["Responsive Design", "Performance Tuning"],
      tags: ["Logistics", "B2B"],
      image: tsgImg,
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-muted/30 py-20 border-b border-border/50">
        <div className="container px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-heading text-primary mb-6">Recent Projects</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Custom-coded solutions delivering real value for Ontario businesses.
          </p>
        </div>
      </section>

      {/* Projects List */}
      <section className="py-24">
        <div className="container px-4 sm:px-6 lg:px-8 space-y-32">
          {projects.map((project, index) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
            >
              {/* Visual Side */}
              <div className={`order-1 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="rounded-2xl overflow-hidden shadow-2xl border border-border/50 bg-muted relative group">
                   <div className="aspect-[16/10] overflow-hidden">
                      <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                   </div>
                   <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-300" />
                </div>
              </div>

              {/* Content Side */}
              <div className={`order-2 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-accent/10 text-accent text-sm font-medium rounded-full border border-accent/20">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <h2 className="text-3xl md:text-4xl font-bold font-heading text-primary mb-6">{project.title}</h2>
                
                <div className="space-y-8 text-muted-foreground text-lg leading-relaxed mb-8">
                  <div>
                    <strong className="text-primary block mb-2 text-sm uppercase tracking-wider font-semibold">The Challenge</strong> 
                    <p>{project.description}</p>
                  </div>
                  <div>
                    <strong className="text-primary block mb-2 text-sm uppercase tracking-wider font-semibold">The Result</strong> 
                    <p>{project.result}</p>
                  </div>
                </div>

                <div className="bg-muted/50 rounded-xl p-6 mb-8 border border-border/50">
                  <div className="flex items-center gap-2 mb-4">
                    <TrendingUp className="h-5 w-5 text-accent" />
                    <h4 className="font-heading font-semibold text-primary text-sm uppercase tracking-wider">Key Metrics</h4>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    {project.metrics.map((metric, idx) => (
                      <div key={idx} className="text-center">
                        <div className="text-2xl md:text-3xl font-bold text-accent mb-1">{metric.value}</div>
                        <div className="text-xs md:text-sm text-muted-foreground">{metric.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-8 border-t border-border">
                  <h4 className="font-heading font-semibold text-primary mb-4">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech.map(tech => (
                      <span key={tech} className="px-3 py-1.5 bg-muted rounded-md text-sm text-foreground/70 font-mono">
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <a href={project.url} target="_blank" rel="noopener noreferrer">
                    <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground h-12 px-6">
                      Visit Live Site <ExternalLink className="ml-2 h-4 w-4" />
                    </Button>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Portfolio CTA */}
      <section className="py-20 bg-primary text-primary-foreground text-center">
        <div className="container px-4">
          <h2 className="text-3xl font-bold font-heading mb-6">Like what you see?</h2>
          <p className="text-xl text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            I can bring the same level of quality and performance to your project.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-white font-semibold h-12 px-8 shadow-lg shadow-accent/20">
              Let's Discuss Your Project
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
