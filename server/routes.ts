import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSubmissionSchema } from "@shared/schema";
import { fromError } from "zod-validation-error";
import { sendContactNotification } from "./email";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Contact form submission endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactSubmissionSchema.parse(req.body);
      const submission = await storage.createContactSubmission(validatedData);
      
      // Send email notification (don't block the response)
      sendContactNotification(validatedData).catch(err => {
        console.error("Email notification failed:", err);
      });
      
      res.status(201).json({ 
        success: true, 
        message: "Thank you for your message! I'll get back to you within 24 hours.",
        submission: {
          id: submission.id,
          createdAt: submission.createdAt
        }
      });
    } catch (error: any) {
      if (error.name === "ZodError") {
        const validationError = fromError(error);
        return res.status(400).json({ 
          success: false, 
          error: validationError.message 
        });
      }
      
      console.error("Contact submission error:", error);
      res.status(500).json({ 
        success: false, 
        error: "Failed to submit contact form. Please try again." 
      });
    }
  });

  // Admin endpoint to view contact submissions (you can protect this later with auth)
  app.get("/api/contact/submissions", async (req, res) => {
    try {
      const submissions = await storage.getAllContactSubmissions();
      res.json({ success: true, submissions });
    } catch (error) {
      console.error("Error fetching submissions:", error);
      res.status(500).json({ 
        success: false, 
        error: "Failed to fetch submissions" 
      });
    }
  });

  return httpServer;
}
