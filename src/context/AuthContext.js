import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    // Load user from localStorage on mount
    useEffect(() => {
        const savedUser = localStorage.getItem('jenukal_user');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
        setIsLoading(false);
    }, []);

    const signIn = async (email, password) => {
        // Simulate API call
        setIsLoading(true);
        try {
            // Mock authentication
            const mockUser = {
                id: Date.now(),
                name: email.split('@')[0],
                email: email,
                joinDate: new Date().toLocaleDateString(),
                isAffiliate: false,
                earnings: 0,
                profile: {
                    phone: '',
                    address: '',
                    city: '',
                    state: '',
                    pincode: '',
                    dateOfBirth: '',
                    gender: '',
                    profileImage: '',
                    completionPercentage: 20 // Email and name are filled
                },
                orders: [],
                totalSales: 0,
                totalEarnings: 0
            };
            
            setUser(mockUser);
            localStorage.setItem('jenukal_user', JSON.stringify(mockUser));
            return { success: true };
        } catch (error) {
            return { success: false, error: error.message };
        } finally {
            setIsLoading(false);
        }
    };

    const signUp = async (name, email, password) => {
        setIsLoading(true);
        try {
            const mockUser = {
                id: Date.now(),
                name: name,
                email: email,
                joinDate: new Date().toLocaleDateString(),
                isAffiliate: false,
                earnings: 0,
                profile: {
                    phone: '',
                    address: '',
                    city: '',
                    state: '',
                    pincode: '',
                    dateOfBirth: '',
                    gender: '',
                    profileImage: '',
                    completionPercentage: 30 // Name and email are filled
                },
                orders: [],
                totalSales: 0,
                totalEarnings: 0
            };
            
            setUser(mockUser);
            localStorage.setItem('jenukal_user', JSON.stringify(mockUser));
            return { success: true };
        } catch (error) {
            return { success: false, error: error.message };
        } finally {
            setIsLoading(false);
        }
    };

    const signOut = () => {
        setUser(null);
        localStorage.removeItem('jenukal_user');
    };

    const becomeAffiliate = () => {
        if (user) {
            const updatedUser = { ...user, isAffiliate: true };
            setUser(updatedUser);
            localStorage.setItem('jenukal_user', JSON.stringify(updatedUser));
        }
    };

    const updateProfile = (profileData) => {
        if (user) {
            // Calculate completion percentage
            const fields = ['phone', 'address', 'city', 'state', 'pincode', 'dateOfBirth', 'gender'];
            const filledFields = fields.filter(field => profileData[field] && profileData[field].trim() !== '');
            const completionPercentage = Math.round(((filledFields.length + 2) / 9) * 100); // +2 for name and email

            const updatedUser = { 
                ...user, 
                profile: { 
                    ...user.profile, 
                    ...profileData,
                    completionPercentage
                }
            };
            setUser(updatedUser);
            localStorage.setItem('jenukal_user', JSON.stringify(updatedUser));
            return updatedUser;
        }
    };

    const updateUserEarnings = (amount) => {
        if (user) {
            const updatedUser = { 
                ...user, 
                earnings: user.earnings + amount,
                totalEarnings: (user.totalEarnings || 0) + amount
            };
            setUser(updatedUser);
            localStorage.setItem('jenukal_user', JSON.stringify(updatedUser));
        }
    };

    const addUserOrder = (order) => {
        if (user) {
            const updatedUser = { 
                ...user, 
                orders: [...(user.orders || []), order],
                totalSales: (user.totalSales || 0) + 1
            };
            setUser(updatedUser);
            localStorage.setItem('jenukal_user', JSON.stringify(updatedUser));
        }
    };

    const updateOrderStatus = (orderId, newStatus) => {
        if (user && user.orders) {
            const updatedOrders = user.orders.map(order => 
                order.id === orderId ? { ...order, status: newStatus } : order
            );
            const updatedUser = { ...user, orders: updatedOrders };
            setUser(updatedUser);
            localStorage.setItem('jenukal_user', JSON.stringify(updatedUser));
        }
    };

    const value = {
        user,
        isLoading,
        signIn,
        signUp,
        signOut,
        becomeAffiliate,
        updateProfile,
        updateUserEarnings,
        addUserOrder,
        updateOrderStatus,
        isAuthenticated: !!user
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};