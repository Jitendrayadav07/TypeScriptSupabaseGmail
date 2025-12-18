import { supabase } from '../config/supabase';
import { User, GoogleProfile } from '../types/user';
import jwt from 'jsonwebtoken';
import { AppError } from '../utils/AppError';

export class AuthService {
    async findOrCreateUser(profile: GoogleProfile): Promise<User> {
        const email = profile.emails?.[0]?.value;

        if (!email) {
            throw new AppError('No email found in Google profile', 400);
        }

        // Check if user exists
        const { data: existingUser, error: findError } = await supabase
            .from('users')
            .select('*')
            .eq('google_id', profile.id)
            .single();

        if (existingUser) {
            return existingUser as User;
        }

        // If not found, create new user
        const newUser: Partial<User> = {
            google_id: profile.id,
            email: email,
            name: profile.displayName,
            avatar_url: profile.photos?.[0]?.value,
        };

        const { data: createdUser, error: createError } = await supabase
            .from('users')
            .insert(newUser)
            .select()
            .single();

        if (createError || !createdUser) {
            console.error('Supabase Insert Error:', createError);
            throw new AppError(`Failed to create user: ${createError?.message || 'Unknown error'}`, 500);
        }

        return createdUser as User;
    }

    generateToken(user: User): string {
        const secret = process.env.JWT_SECRET;
        if (!secret) {
            throw new Error('JWT_SECRET is not defined');
        }

        const payload = {
            id: user.id,
            email: user.email,
        };

        return jwt.sign(payload, secret, {
            expiresIn: process.env.JWT_EXPIRES_IN || '24h',
        } as jwt.SignOptions);
    }
}
