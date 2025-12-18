"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const AppError_1 = require("../utils/AppError");
const errorHandler = (err, req, res, next) => {
    let statusCode = 500;
    let status = 'error';
    let message = err.message;
    if (err instanceof AppError_1.AppError) {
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
exports.errorHandler = errorHandler;
