import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/AppError';

export const errorHandler = (
    err: Error | AppError,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    let statusCode = 500;
    let status = 'error';
    let message = err.message;

    if (err instanceof AppError) {
        statusCode = err.statusCode;
        status = err.status;
    }

    console.error('ERROR 💥:', err);

    res.status(statusCode).json({
        status,
        message,
        stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
    });
};
