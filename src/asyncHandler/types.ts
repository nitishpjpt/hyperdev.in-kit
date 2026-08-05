import { Request, Response, NextFunction } from 'express';

export type AsyncRequestHandler = (
  req: Request,
  res: Response,
  next: NextFunction
) => Promise<any>;

export type AsyncHandlerOptions = {
  /** Log errors using the logger module */
  logErrors?: boolean;
  /** Custom error handler */
  onError?: (error: Error, req: Request, res: Response) => void;
};