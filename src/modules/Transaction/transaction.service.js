import { userModel } from '../../database/models/user.model.js';
import { transactionModel } from '../../database/models/transaction.model.js';

export const depositService = async (data) => {
    const { userId, amount } = data;

    const user = await userModel.findById(userId);

    // Return error if user not found
    if (!user) {
        return { error: 'User not found' };
    }

    // Add amount to balance
    user.balance = user.balance + amount;
    await user.save();

    // Create transaction record
    const transaction = await transactionModel.create({
        userId: user._id,
        type: 'deposit',
        amount: amount,
        balanceAfter: user.balance
    });

    // Return result
    return {
        balance: user.balance,
        transaction: {
            _id: transaction._id,
            type: transaction.type,
            amount: transaction.amount,
            balanceAfter: transaction.balanceAfter
        }
    };
};

// Withdraw money
export const withdrawService = async (data) => {
    const { userId, amount } = data;

    const user = await userModel.findById(userId);

    if (!user) {
        return { error: 'User not found' };
    }

    if (user.balance < amount) {
        return {
            error: 'Insufficient balance',
            currentBalance: user.balance
        };
    }

    user.balance = user.balance - amount;
    await user.save();

    const transaction = await transactionModel.create({
        userId: user._id,
        type: 'withdraw',
        amount: amount,
        balanceAfter: user.balance
    });

    return {
        balance: user.balance,
        transaction: {
            _id: transaction._id,
            type: transaction.type,
            amount: transaction.amount,
            balanceAfter: transaction.balanceAfter
        }
    };
};

//  Get user balance
export const getBalanceService = async (userId) => {
    const user = await userModel.findById(userId);

    if (!user) {
        return null;
    }

    // Return balance and user info
    return {
        balance: user.balance,
        user: {
            name: user.name,
            email: user.email
        }
    };
};

//  Get transaction history
export const getTransactionsService = async (userId) => {

    const transactions = await transactionModel
        .find({ userId })
        .sort({ createdAt: -1 });

    return transactions;
};
