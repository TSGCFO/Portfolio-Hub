import { Button } from "@/components/ui/button";
import { ExternalLink, Code2, Layout, Database } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";

export default function Portfolio() {
  const projects = [
    {
      id: "talencor",
      title: "Talencor Staffing",
      url: "https://talencor.com",
      description: "Staffing agency needed a professional online presence. I delivered a custom HTML/CSS/JS build with responsive design, dedicated service pages, and a functional contact form.",
      result: "Clean, fast-loading site that attracts clients and candidates effectively.",
      tech: ["HTML5", "CSS3", "JavaScript", "Render Hosting"],
      tags: ["Web Development", "UI Design"],
      icon: <Layout className="w-12 h-12 text-white" />,
      color: "bg-blue-500"
    },
    {
      id: "rpmauto",
      title: "RPM Auto Sales",
      url: "https://rpmautosales.ca",
      description: "Local auto dealer required a fast, inventory-focused website. The new site features improved user navigation and mobile optimization to showcase vehicles.",
      result: "Increased engagement and easier inventory browsing for mobile users.",
      tech: ["Custom Stack", "SEO Optimization", "Mobile First"],
      tags: ["Automotive", "Inventory"],
      icon: <Code2 className="w-12 h-12 text-white" />,
      color: "bg-red-500"
    },
    {
      id: "tsg",
      title: "TSG Fulfillment",
      url: "https://tsgfulfillment.com",
      description: "Fulfillment logistics provider needed a clear presentation of services. Created a streamlined site optimized for lead generation and information clarity.",
      result: "Professional digital footprint establishing trust with B2B partners.",
      tech: ["Responsive Design", "Performance Tuning"],
      tags: ["Logistics", "B2B"],
      icon: <Database className="w-12 h-12 text-white" />,
      color: "bg-emerald-500"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-muted/30 py-20 border-b">
        <div className="container px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-heading text-primary mb-6">Recent Projects</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Custom-coded solutions delivering real value for Ontario businesses.
          </p>
        </div>
      </section>

      {/* Projects List */}
      <section className="py-24">
        <div className="container px-4 sm:px-6 lg:px-8 space-y-24">
          {projects.map((project, index) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            >
              {/* Visual Side */}
              <div className={`order-1 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className={`aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl ${project.color} flex items-center justify-center relative group`}>
                   {/* Placeholder for Screenshot - using abstract representation */}
                   <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
                   <div className="text-center p-8">
                     <div className="mx-auto mb-4 bg-white/20 p-4 rounded-full w-fit backdrop-blur-sm">
                        {project.icon}
                     </div>
                     <h3 className="text-3xl font-bold text-white mb-2">{project.title}</h3>
                     <p className="text-white/80 font-medium">{project.url.replace('https://', '')}</p>
                   </div>
                </div>
              </div>

              {/* Content Side */}
              <div className={`order-2 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-accent/10 text-accent text-sm font-medium rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <h2 className="text-3xl font-bold font-heading text-primary mb-6">{project.title}</h2>
                
                <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
                  <p><strong className="text-foreground block mb-1 text-base uppercase tracking-wide">The Challenge</strong> {project.description}</p>
                  <p><strong className="text-foreground block mb-1 text-base uppercase tracking-wide">The Result</strong> {project.result}</p>
                </div>

                <div className="mt-8 pt-8 border-t">
                  <h4 className="font-heading font-semibold text-primary mb-4">Technologies Used</h4>
                  <div className="flex flex-wrap gap-3 mb-8">
                    {project.tech.map(tech => (
                      <span key={tech} className="px-3 py-1.5 border rounded-md text-sm text-muted-foreground">
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <a href={project.url} target="_blank" rel="noopener noreferrer">
                    <Button size="lg" className="bg-primary hover:bg-primary/90">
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
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-white font-semibold">
              Let's Discuss Your Project
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
