"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const supabase_1 = require("../config/supabase");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const AppError_1 = require("../utils/AppError");
class AuthService {
    async findOrCreateUser(profile) {
        const email = profile.emails?.[0]?.value;
        if (!email) {
            throw new AppError_1.AppError('No email found in Google profile', 400);
        }
        // Check if user exists
        const { data: existingUser, error: findError } = await supabase_1.supabase
            .from('users')
            .select('*')
            .eq('google_id', profile.id)
            .single();
        if (existingUser) {
            return existingUser;
        }
        // If not found, create new user
        const newUser = {
            google_id: profile.id,
            email: email,
            name: profile.displayName,
            avatar_url: profile.photos?.[0]?.value,
        };
        const { data: createdUser, error: createError } = await supabase_1.supabase
            .from('users')
            .insert(newUser)
            .select()
            .single();
        if (createError || !createdUser) {
            throw new AppError_1.AppError('Failed to create user', 500);
        }
        return createdUser;
    }
    generateToken(user) {
        const secret = process.env.JWT_SECRET;
        if (!secret) {
            throw new Error('JWT_SECRET is not defined');
        }
        const payload = {
            id: user.id,
            email: user.email,
        };
        return jsonwebtoken_1.default.sign(payload, secret, {
            expiresIn: process.env.JWT_EXPIRES_IN || '24h',
        });
    }
}
exports.AuthService = AuthService;
