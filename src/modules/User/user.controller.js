import { Router } from 'express';
import { signupService, loginService } from './user.service.js';

const router = Router();

//add new user
router.post('/signup', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Please provide name, email and password'
            });
        }

        const user = await signupService(req.body);

        // Check if email already exists
        if (!user) {
            return res.status(400).json({
                success: false,
                message: 'Email already exists'
            });
        }

        res.status(201).json({
            success: true,
            message: 'User created successfully',
            user: user
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error creating user',
            error: error.message
        });
    }
});

//User login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validate required fields
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Please provide email and password'
            });
        }

        const user = await loginService(req.body);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }

        // Return success response
        res.status(200).json({
            success: true,
            message: 'Login successful',
            user: user
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error logging in',
            error: error.message
        });
    }
});

export default router;
