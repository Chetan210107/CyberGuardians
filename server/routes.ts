import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Access code verification endpoint
  app.post("/api/auth/access-code", async (req, res) => {
    try {
      const { accessCode, role } = req.body;

      if (!accessCode || !role) {
        return res.status(400).json({ 
          success: false, 
          message: "Access code and role are required" 
        });
      }

      const teacherCode = process.env.TEACHER_ACCESS_CODE;
      const adminCode = process.env.ADMIN_ACCESS_CODE;

      let isValid = false;

      if (role === "teacher" && accessCode === teacherCode) {
        isValid = true;
      } else if (role === "admin" && accessCode === adminCode) {
        isValid = true;
      }

      if (isValid) {
        return res.json({ 
          success: true, 
          role,
          message: "Access granted" 
        });
      } else {
        return res.status(401).json({ 
          success: false, 
          message: "Invalid access code" 
        });
      }
    } catch (error) {
      console.error("Access code verification error:", error);
      return res.status(500).json({ 
        success: false, 
        message: "Internal server error" 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
