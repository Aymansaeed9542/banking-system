import { Router } from 'express';
import {
    depositService,
    withdrawService,
    getBalanceService,
    getTransactionsService
} from './transaction.service.js';

const router = Router();

// POST /api/account/deposit 
router.post('/deposit', async (req, res) => {
    try {
        const { userId, amount } = req.body;

        if (!userId || !amount) {
            return res.status(400).json({
                success: false,
                message: 'Please provide userId and amount'
            });
        }

        // Validate amount is positive
        if (amount <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Amount must be greater than 0'
            });
        }

        const result = await depositService(req.body);

        if (result.error) {
            return res.status(404).json({
                success: false,
                message: result.error
            });
        }

        // Return success response
        res.status(200).json({
            success: true,
            message: 'Deposit successful',
            balance: result.balance,
            transaction: result.transaction
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error processing deposit',
            error: error.message
        });
    }
});

// POST /api/account/withdraw 
router.post('/withdraw', async (req, res) => {
    try {
        const { userId, amount } = req.body;

        // Validate required fields
        if (!userId || !amount) {
            return res.status(400).json({
                success: false,
                message: 'Please provide userId and amount'
            });
        }

        // Validate amount is positive
        if (amount <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Amount must be greater than 0'
            });
        }

        const result = await withdrawService(req.body);

        // Handle errors
        if (result.error) {
            if (result.currentBalance !== undefined) {
                return res.status(400).json({
                    success: false,
                    message: `Insufficient balance. Current balance: ${result.currentBalance}`
                });
            }
            return res.status(404).json({
                success: false,
                message: result.error
            });
        }

        res.status(200).json({
            success: true,
            message: 'Withdrawal successful',
            balance: result.balance,
            transaction: result.transaction
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error processing withdrawal',
            error: error.message
        });
    }
});

// Get user balance
router.get('/balance/:userId', async (req, res) => {
    try {
        const { userId } = req.params;

        const result = await getBalanceService(userId);

        if (!result) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        res.status(200).json({
            success: true,
            balance: result.balance,
            user: result.user
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error getting balance',
            error: error.message
        });
    }
});

router.get('/transactions/:userId', async (req, res) => {
    try {
        const { userId } = req.params;

        const transactions = await getTransactionsService(userId);

        res.status(200).json({
            success: true,
            transactions: transactions
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error getting transactions',
            error: error.message
        });
    }
});

export default router;
