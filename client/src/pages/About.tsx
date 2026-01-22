import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { CheckCircle, User } from "lucide-react";
import { motion } from "framer-motion";
import { useSEO } from "@/hooks/use-seo";

const skills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "TypeScript",
  "React",
  "Azure",
  "Microsoft 365",
  "Git",
  "Node.js"
];

export default function About() {
  useSEO({
    title: "About Hassan Sadiq",
    description: "Vaughan, Ontario-based IT freelancer specializing in custom web development and Azure cloud solutions. Local support for GTA businesses."
  });

  return (
    <div className="min-h-screen bg-background">
       <section className="py-24 md:py-32 container px-4 sm:px-6 lg:px-8">
         <div className="max-w-3xl mx-auto">
           <h1 className="text-4xl md:text-5xl font-bold font-heading text-primary mb-8">
             About Me
           </h1>
           
           <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.5 }}
             className="flex flex-col items-center md:items-start mb-10"
           >
             <div className="w-[150px] h-[150px] rounded-full bg-muted border-2 border-border flex items-center justify-center">
               <User className="w-16 h-16 text-muted-foreground" />
             </div>
             <p className="mt-4 text-sm text-muted-foreground font-medium">
               Hassan Sadiq, IT Solutions Specialist
             </p>
           </motion.div>
           
           <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.5, delay: 0.1 }}
             className="prose prose-lg prose-blue text-muted-foreground mb-12"
           >
             <p className="lead text-xl text-foreground font-medium mb-6">
               Hi, I'm Hassan Sadiq, a Vaughan, Ontario-based IT freelancer specializing in custom web development and cloud solutions.
             </p>
             <p className="mb-6">
               With experience building sites like talencor.com, I help small businesses get online efficiently without the bloat of generic page builders. I focus on practical, code-from-scratch approaches because they deliver better performance, reliability, and long-term value for my clients.
             </p>
             <p className="mb-8">
               As a dedicated technical partner, I understand that you need solutions that just work. Whether it's configuring complex Azure workflows or simply ensuring your domain is properly connected, I handle the technical details so you can focus on running your business.
             </p>
             
             <h3 className="text-xl font-bold font-heading text-foreground mb-4">My Journey</h3>
             <p>
               I started in IT support, learned web development through hands-on projects, and gradually built expertise in Microsoft and Azure ecosystems. Today, I combine these skills to provide comprehensive technical solutions for small businesses.
             </p>
           </motion.div>

           <div className="bg-card border rounded-2xl p-8 mb-12 shadow-sm">
             <h2 className="text-2xl font-bold font-heading text-primary mb-6">Why Work With Me?</h2>
             <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               {[
                 "Local Support in the GTA",
                 "Transparent Pricing",
                 "Client-Focused Results",
                 "Direct Communication",
                 "No Hidden Fees",
                 "Custom Code Quality"
               ].map((item, i) => (
                 <li key={i} className="flex items-center gap-3">
                   <CheckCircle className="w-5 h-5 text-accent shrink-0" />
                   <span className="font-medium text-foreground/80">{item}</span>
                 </li>
               ))}
             </ul>
           </div>

           <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.5, delay: 0.2 }}
             className="mb-12"
           >
             <h2 className="text-2xl font-bold font-heading text-primary mb-6">Skills & Expertise</h2>
             <div className="flex flex-wrap gap-3 mb-4">
               {skills.map((skill, i) => (
                 <span
                   key={i}
                   className="px-4 py-2 bg-muted rounded-full text-sm font-mono font-medium text-foreground/80"
                 >
                   {skill}
                 </span>
               ))}
             </div>
             <p className="text-sm text-muted-foreground">
               Microsoft Azure and Microsoft 365 administration experience
             </p>
           </motion.div>

           <div className="text-center sm:text-left">
             <Link href="/portfolio">
               <Button size="lg" className="bg-primary hover:bg-primary/90">
                 See My Work in the Portfolio
               </Button>
             </Link>
           </div>
         </div>
       </section>
    </div>
  );
}
