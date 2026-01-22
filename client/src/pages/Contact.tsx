import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Mail, Calendar, MapPin, Clock, Phone, Linkedin } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { useSEO } from "@/hooks/use-seo";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  service: z.string().min(1, "Please select a service"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormData = z.infer<typeof formSchema>;

export default function Contact() {
  useSEO({
    title: "Contact - Get a Free Quote",
    description: "Ready to start your project? Contact Hassan Sadiq for a free consultation. Web development, Azure engineering, and IT solutions in the Greater Toronto Area."
  });

  const { toast } = useToast();
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      service: "",
      message: "",
    },
  });

  const submitMutation = useMutation({
    mutationFn: async (data: FormData) => {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to submit form");
      }

      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Message Sent!",
        description: data.message || "Thanks for reaching out. I'll get back to you within 24 hours.",
      });
      form.reset();
    },
    onError: (error: Error) => {
      toast({
        title: "Submission Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  function onSubmit(values: FormData) {
    submitMutation.mutate(values);
  }

  return (
    <div className="min-h-screen bg-background">
      <section className="bg-primary py-20 text-primary-foreground">
        <div className="container px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6">Get In Touch</h1>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            Ready to start your project? Fill out the form below or contact me directly.
          </p>
        </div>
      </section>

      <section className="py-24 container px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
          {/* Contact Form */}
          <div className="bg-card p-8 rounded-2xl border shadow-sm">
            <h2 className="text-2xl font-bold font-heading text-primary mb-6">Send a Message</h2>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Your Name" {...field} data-testid="input-name" />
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
                        <Input placeholder="your@email.com" {...field} data-testid="input-email" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="service"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Service Interested In</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-service">
                            <SelectValue placeholder="Select a service" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="basic-website">Basic Website Package ($500)</SelectItem>
                          <SelectItem value="standard-website">Standard Website Package ($1,200)</SelectItem>
                          <SelectItem value="premium-website">Premium Website Package ($2,500+)</SelectItem>
                          <SelectItem value="azure">Azure Cloud Engineering</SelectItem>
                          <SelectItem value="microsoft365">Microsoft 365 Management</SelectItem>
                          <SelectItem value="maintenance">Maintenance Plan</SelectItem>
                          <SelectItem value="other">Other Inquiry</SelectItem>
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
                      <FormLabel>Project Details</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Tell me a bit about your project or requirements..." 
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
                  className="w-full bg-accent hover:bg-accent/90 text-white font-semibold h-12"
                  disabled={submitMutation.isPending}
                  data-testid="button-submit"
                >
                  {submitMutation.isPending ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </Form>

            {/* Book Free Consultation Card */}
            <div className="mt-8 p-6 bg-accent/5 rounded-2xl border-2 border-accent">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-accent/10 rounded-lg text-accent">
                  <Clock className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold font-heading text-foreground mb-2">Prefer to Talk First?</h3>
                  <p className="text-muted-foreground mb-4">Book a free 15-minute consultation to discuss your needs.</p>
                  <Button 
                    asChild
                    className="bg-accent hover:bg-accent/90 text-white font-semibold"
                    data-testid="button-book-consultation"
                  >
                    <a href="#" target="_blank" rel="noopener noreferrer">
                      Book Free Consultation
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Info & Map */}
          <div className="space-y-12">
            <div>
              <h2 className="text-2xl font-bold font-heading text-primary mb-6">Contact Information</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-muted rounded-lg text-accent">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Email</h3>
                    <a href="mailto:hassan@yourdomain.ca" className="text-muted-foreground hover:text-accent transition-colors">
                      hassan@yourdomain.ca
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-muted rounded-lg text-accent">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Location</h3>
                    <p className="text-muted-foreground">Vaughan, Ontario<br/>Serving the Greater Toronto Area</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                   <div className="p-3 bg-muted rounded-lg text-accent">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Free Consultation</h3>
                    <p className="text-muted-foreground mb-2">Book a free call to discuss your project needs.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-muted rounded-lg text-accent">
                    <Linkedin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">LinkedIn</h3>
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-accent transition-colors">
                      Connect on LinkedIn
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-muted rounded-lg text-accent">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Phone / WhatsApp</h3>
                    <p className="text-muted-foreground">Available on request</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Embed */}
            <div className="rounded-2xl overflow-hidden border h-64 bg-muted/20 relative">
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d92233.08999999999!2d-79.5401!3d43.8361!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882b2a4936291733%3A0x5201760ad6b142ed!2sVaughan%2C%20ON!5e0!3m2!1sen!2sca!4v1709845345682!5m2!1sen!2sca" 
                width="100%" 
                height="100%" 
                style={{border:0}} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
