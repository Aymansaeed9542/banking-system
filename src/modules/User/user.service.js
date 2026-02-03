import { userModel } from '../../database/models/user.model.js';

//User Signup
export const signupService = async (data) => {
    const { name, email, password } = data;

    const existingUser = await userModel.findOne({ email });

    if (existingUser) {
        return null;
    }

    // Create new user in database
    const newUser = await userModel.create({
        name,
        email,
        password,
        balance: 0
    });

    return {
        _id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        balance: newUser.balance
    };
};

// User Login
export const loginService = async (data) => {
    const { email, password } = data;

    // Find user by email
    const user = await userModel.findOne({ email });

    if (!user) {
        return null;
    }

    if (user.password !== password) {
        return null;
    }

    return {
        _id: user._id,
        name: user.name,
        email: user.email,
        balance: user.balance
    };
};
