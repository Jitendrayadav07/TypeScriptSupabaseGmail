"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const passport_1 = __importDefault(require("passport"));
const auth_controller_1 = require("../controllers/auth.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = (0, express_1.Router)();
const authController = new auth_controller_1.AuthController();
// Route to start Google OAuth flow
router.get('/google', passport_1.default.authenticate('google', { scope: ['profile', 'email'], session: false }));
// Callback route after Google login
router.get('/google/callback', passport_1.default.authenticate('google', { session: false, failureRedirect: '/login' }), authController.googleCallback);
// Protected route example
router.get('/profile', auth_middleware_1.protect, authController.getProfile);
exports.default = router;
