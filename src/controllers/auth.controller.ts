import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../services/auth.service';
import { User } from '../types/user';

const authService = new AuthService();

export class AuthController {
    public googleCallback = async (req: Request, res: Response, next: NextFunction) => {
        try {
            // Passport middleware attaches user to req.user
            const user = req.user as User;

            if (!user) {
                return res.status(401).json({ status: 'fail', message: 'Authentication failed' });
            }

            const token = authService.generateToken(user);

            res.status(200).json({
                status: 'success',
                token,
                data: {
                    user,
                },
            });
        } catch (error) {
            next(error);
        }
    };

    public getProfile = async (req: Request, res: Response, next: NextFunction) => {
        // Middleware attaches user to req.user (from JWT)
        res.status(200).json({
            status: 'success',
            data: {
                user: req.user,
            },
        });
    };
}
