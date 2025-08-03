import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useHistory, useLocation } from 'react-router-dom';
import './ProfilePage.css';

const indianStates = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
    'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
    'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
    'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
    'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
    'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Puducherry', 'Chandigarh',
    'Andaman and Nicobar Islands', 'Dadra and Nagar Haveli and Daman and Diu',
    'Lakshadweep'
];

const ProfilePage = () => {
    const { user, updateProfile, updateOrderStatus, isAuthenticated } = useAuth();
    const history = useHistory();
    const location = useLocation();
    const [activeTab, setActiveTab] = useState('profile');
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        phone: '',
        address: '',
        city: '',
        state: '',
        pincode: '',
        dateOfBirth: '',
        gender: ''
    });

    useEffect(() => {
        if (!isAuthenticated) {
            history.push('/');
            return;
        }

        // Get tab from URL params
        const params = new URLSearchParams(location.search);
        const tab = params.get('tab');
        if (tab) {
            setActiveTab(tab);
        }

        // Initialize form data with user profile
        if (user?.profile) {
            setFormData({
                phone: user.profile.phone || '',
                address: user.profile.address || '',
                city: user.profile.city || '',
                state: user.profile.state || '',
                pincode: user.profile.pincode || '',
                dateOfBirth: user.profile.dateOfBirth || '',
                gender: user.profile.gender || ''
            });
        }
    }, [user, isAuthenticated, history, location]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleProfileSave = () => {
        const updatedUser = updateProfile(formData);
        setIsEditing(false);
        window.showToast('Profile updated successfully!', 'success');
    };

    const handleOrderStatusChange = (orderId, newStatus) => {
        updateOrderStatus(orderId, newStatus);
        window.showToast(`Order status updated to ${newStatus}`, 'success');
    };

    const getCompletionColor = (percentage) => {
        if (percentage >= 80) return '#28a745';
        if (percentage >= 50) return '#ffc107';
        return '#dc3545';
    };

    const renderProfileTab = () => (
        <div className="profile-tab">
            <div className="profile-header">
                <div className="profile-avatar">
                    <img 
                        src={user?.profile?.profileImage || `https://ui-avatars.com/api/?name=${user?.name}&background=ff9900&color=fff&size=120`}
                        alt="Profile" 
                    />
                </div>
                <div className="profile-info">
                    <h2>{user?.name}</h2>
                    <p>{user?.email}</p>
                    <p>Member since: {user?.joinDate}</p>
                    {user?.isAffiliate && <span className="affiliate-badge">Affiliate Member</span>}
                </div>
                <div className="profile-completion">
                    <div className="completion-circle">
                        <div 
                            className="completion-progress" 
                            style={{ 
                                '--percentage': user?.profile?.completionPercentage || 0,
                                '--color': getCompletionColor(user?.profile?.completionPercentage || 0)
                            }}
                        >
                            <span>{user?.profile?.completionPercentage || 0}%</span>
                        </div>
                    </div>
                    <p>Profile Completed</p>
                </div>
            </div>

            <div className="profile-details">
                <div className="section-header">
                    <h3>Personal Information</h3>
                    <button 
                        className="edit-btn"
                        onClick={() => setIsEditing(!isEditing)}
                    >
                        {isEditing ? 'Cancel' : 'Edit Profile'}
                    </button>
                </div>

                <div className="profile-form">
                    <div className="form-row">
                        <div className="form-group">
                            <label>Full Name</label>
                            <input
                                type="text"
                                value={user?.name || ''}
                                disabled
                                className="readonly"
                            />
                        </div>
                        <div className="form-group">
                            <label>Email</label>
                            <input
                                type="email"
                                value={user?.email || ''}
                                disabled
                                className="readonly"
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Phone Number</label>
                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleInputChange}
                                disabled={!isEditing}
                                placeholder="+91 XXXXX XXXXX"
                            />
                        </div>
                        <div className="form-group">
                            <label>Date of Birth</label>
                            <input
                                type="date"
                                name="dateOfBirth"
                                value={formData.dateOfBirth}
                                onChange={handleInputChange}
                                disabled={!isEditing}
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Gender</label>
                            <select
                                name="gender"
                                value={formData.gender}
                                onChange={handleInputChange}
                                disabled={!isEditing}
                            >
                                <option value="">Select Gender</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="other">Other</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Address</label>
                        <textarea
                            name="address"
                            value={formData.address}
                            onChange={handleInputChange}
                            disabled={!isEditing}
                            rows="3"
                            placeholder="Enter your full address"
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>City</label>
                            <input
                                type="text"
                                name="city"
                                value={formData.city}
                                onChange={handleInputChange}
                                disabled={!isEditing}
                                placeholder="Enter your city"
                            />
                        </div>
                        <div className="form-group">
                            <label>State</label>
                            <select
                                name="state"
                                value={formData.state}
                                onChange={handleInputChange}
                                disabled={!isEditing}
                            >
                                <option value="">Select State</option>
                                {indianStates.map(state => (
                                    <option key={state} value={state}>{state}</option>
                                ))}
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Pincode</label>
                            <input
                                type="text"
                                name="pincode"
                                value={formData.pincode}
                                onChange={handleInputChange}
                                disabled={!isEditing}
                                placeholder="Enter pincode"
                                maxLength="6"
                            />
                        </div>
                    </div>

                    {isEditing && (
                        <button className="save-btn" onClick={handleProfileSave}>
                            Save Changes
                        </button>
                    )}
                </div>
            </div>
        </div>
    );

    const renderOrdersTab = () => (
        <div className="orders-tab">
            <div className="orders-header">
                <h3>Your Orders & Listings</h3>
                <div className="orders-stats">
                    <div className="stat-card">
                        <span className="stat-number">{user?.totalSales || 0}</span>
                        <span className="stat-label">Total Sales</span>
                    </div>
                    <div className="stat-card">
                        <span className="stat-number">₹{user?.totalEarnings || 0}</span>
                        <span className="stat-label">Total Earnings</span>
                    </div>
                </div>
            </div>

            <div className="orders-list">
                {user?.orders && user.orders.length > 0 ? (
                    user.orders.map(order => (
                        <div key={order.id} className="order-card">
                            <div className="order-header">
                                <div className="order-info">
                                    <h4>{order.productName}</h4>
                                    <p>Order ID: #{order.id}</p>
                                    <p>Listed: {new Date(order.listedDate).toLocaleDateString()}</p>
                                </div>
                                <div className="order-status">
                                    <select
                                        value={order.status}
                                        onChange={(e) => handleOrderStatusChange(order.id, e.target.value)}
                                        className={`status-select ${order.status.toLowerCase()}`}
                                    >
                                        <option value="Listed">Listed</option>
                                        <option value="Pending">Pending</option>
                                        <option value="Sold">Sold</option>
                                        <option value="Cancelled">Cancelled</option>
                                    </select>
                                </div>
                            </div>
                            <div className="order-details">
                                <div className="detail-item">
                                    <span>Quantity:</span>
                                    <span>{order.quantity}</span>
                                </div>
                                <div className="detail-item">
                                    <span>Sell Price:</span>
                                    <span>₹{order.sellPrice}</span>
                                </div>
                                <div className="detail-item">
                                    <span>Original Price:</span>
                                    <span>₹{order.originalPrice}</span>
                                </div>
                                <div className="detail-item profit">
                                    <span>Profit:</span>
                                    <span>₹{order.profit.toFixed(2)}</span>
                                </div>
                            </div>
                            {order.description && (
                                <div className="order-description">
                                    <p><strong>Description:</strong> {order.description}</p>
                                </div>
                            )}
                        </div>
                    ))
                ) : (
                    <div className="no-orders">
                        <h4>No orders yet</h4>
                        <p>Start selling products to see your orders here!</p>
                        <button onClick={() => history.push('/sell')}>Start Selling</button>
                    </div>
                )}
            </div>
        </div>
    );

    const renderEarningsTab = () => (
        <div className="earnings-tab">
            <div className="earnings-summary">
                <div className="earnings-card total">
                    <h3>Total Earnings</h3>
                    <div className="amount">₹{user?.totalEarnings || 0}</div>
                    <p>From {user?.totalSales || 0} sales</p>
                </div>
                <div className="earnings-card pending">
                    <h3>Pending Earnings</h3>
                    <div className="amount">₹{user?.earnings || 0}</div>
                    <p>Will be credited soon</p>
                </div>
            </div>

            <div className="earnings-breakdown">
                <h4>Earnings Breakdown</h4>
                {user?.orders && user.orders.length > 0 ? (
                    <div className="earnings-list">
                        {user.orders.filter(order => order.status === 'Sold').map(order => (
                            <div key={order.id} className="earning-item">
                                <div className="earning-product">
                                    <strong>{order.productName}</strong>
                                    <span>Sold on {new Date(order.listedDate).toLocaleDateString()}</span>
                                </div>
                                <div className="earning-amount">
                                    +₹{order.profit.toFixed(2)}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p>No earnings yet. Start selling to earn money!</p>
                )}
            </div>
        </div>
    );

    if (!isAuthenticated) {
        return <div>Please sign in to view your profile.</div>;
    }

    return (
        <div className="profile-page">
            <div className="container">
                <div className="profile-nav">
                    <button 
                        className={activeTab === 'profile' ? 'active' : ''}
                        onClick={() => setActiveTab('profile')}
                    >
                        👤 Profile
                    </button>
                    <button 
                        className={activeTab === 'orders' ? 'active' : ''}
                        onClick={() => setActiveTab('orders')}
                    >
                        📦 Orders ({user?.orders?.length || 0})
                    </button>
                    <button 
                        className={activeTab === 'earnings' ? 'active' : ''}
                        onClick={() => setActiveTab('earnings')}
                    >
                        💰 Earnings
                    </button>
                </div>

                <div className="profile-content">
                    {activeTab === 'profile' && renderProfileTab()}
                    {activeTab === 'orders' && renderOrdersTab()}
                    {activeTab === 'earnings' && renderEarningsTab()}
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
