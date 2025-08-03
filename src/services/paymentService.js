
import axios from 'axios';

// Use environment variable for payment API URL. Set REACT_APP_PAYMENT_API_URL in your .env file.
const PAYMENT_API_URL = process.env.REACT_APP_PAYMENT_API_URL || 'https://api.example.com/payments';

export const processPayment = async (paymentData) => {
    try {
        const response = await axios.post(PAYMENT_API_URL, paymentData);
        return response.data;
    } catch (error) {
        console.error('Payment processing error:', error);
        throw error;
    }
};

export const validatePayment = async (paymentId) => {
    try {
        const response = await axios.get(`${PAYMENT_API_URL}/${paymentId}`);
        return response.data;
    } catch (error) {
        console.error('Payment validation error:', error);
        throw error;
    }
};