import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { AuthService } from '../services/auth.service';
import { GoogleProfile } from '../types/user';
import dotenv from 'dotenv';

dotenv.config();

const authService = new AuthService();

passport.use(
    new GoogleStrategy(
        {
            clientID: process.env.GOOGLE_CLIENT_ID || '',
            clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
            callbackURL: process.env.GOOGLE_CALLBACK_URL || '/auth/google/callback',
        },
        async (accessToken, refreshToken, profile, done) => {
            try {
                const googleProfile: GoogleProfile = {
                    id: profile.id,
                    displayName: profile.displayName,
                    emails: profile.emails,
                    photos: profile.photos,
                    provider: profile.provider,
                };

                const user = await authService.findOrCreateUser(googleProfile);
                return done(null, user);
            } catch (error) {
                return done(error as Error, undefined);
            }
        }
    )
);

// Serialize/Deserialize is not strictly needed for JWT-only stateless flows if we handle the session manually,
// but Passport might require it if using sessions. We will use session: false in routes, but it's good practice to have simple serialization.
passport.serializeUser((user: any, done) => {
    done(null, user);
});

passport.deserializeUser((user: any, done) => {
    done(null, user);
});
