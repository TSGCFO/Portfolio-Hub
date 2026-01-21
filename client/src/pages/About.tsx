import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { CheckCircle } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
       <section className="py-24 md:py-32 container px-4 sm:px-6 lg:px-8">
         <div className="max-w-3xl mx-auto">
           <h1 className="text-4xl md:text-5xl font-bold font-heading text-primary mb-8">
             About Me
           </h1>
           
           <div className="prose prose-lg prose-blue text-muted-foreground mb-12">
             <p className="lead text-xl text-foreground font-medium mb-6">
               Hi, I'm Hassan Sadiq, a Vaughan, Ontario-based IT freelancer specializing in custom web development and cloud solutions.
             </p>
             <p className="mb-6">
               With experience building sites like talencor.com, I help small businesses get online efficiently without the bloat of generic page builders. I focus on practical, code-from-scratch approaches because they deliver better performance, reliability, and long-term value for my clients.
             </p>
             <p>
               As a dedicated technical partner, I understand that you need solutions that just work. Whether it's configuring complex Azure workflows or simply ensuring your domain is properly connected, I handle the technical details so you can focus on running your business.
             </p>
           </div>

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
