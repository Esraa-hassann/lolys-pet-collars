import { Request, Response } from 'express';

declare global {
  namespace Express {
    interface Request {
      // Add any custom request properties here
    }
  }
}