"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const auth_service_1 = require("../services/auth.service");
const authService = new auth_service_1.AuthService();
class AuthController {
    constructor() {
        this.googleCallback = async (req, res, next) => {
            try {
                // Passport middleware attaches user to req.user
                const user = req.user;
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
            }
            catch (error) {
                next(error);
            }
        };
        this.getProfile = async (req, res, next) => {
            // Middleware attaches user to req.user (from JWT)
            res.status(200).json({
                status: 'success',
                data: {
                    user: req.user,
                },
            });
        };
    }
}
exports.AuthController = AuthController;
