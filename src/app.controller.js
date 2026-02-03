import express, { json } from 'express';
import { connectDB } from './database/connection.js';
import userRouter from './modules/User/user.controller.js';
import transactionRouter from './modules/Transaction/transaction.controller.js';

export const bootstrap = async () => {
    const app = express();

    app.use(json());

    await connectDB();

    app.use('/auth', userRouter);
    app.use('/account', transactionRouter);

    app.get('/', (req, res) => {
        res.json({
            message: 'Banking System API is running!',
            endpoints: {
                auth: '/auth',
                account: '/account'
            }
        });
    });
    

    const PORT = process.env.PORT;
    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
};
