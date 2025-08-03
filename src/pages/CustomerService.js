import React from 'react';

const CustomerService = () => {
    return (
        <div className="customer-service-page">
            <div className="container">
                <h1>Customer Service</h1>
                <div className="service-options">
                    <div className="service-card">
                        <h3>📞 Call Us</h3>
                        <p>1-800-JENUKAL (536-8525)</p>
                        <p>Available 24/7</p>
                    </div>
                    <div className="service-card">
                        <h3>💬 Live Chat</h3>
                        <p>Chat with our support team</p>
                        <button>Start Chat</button>
                    </div>
                    <div className="service-card">
                        <h3>📧 Email Support</h3>
                        <p>support@jenukal.fashions</p>
                        <p>Response within 24 hours</p>
                    </div>
                    <div className="service-card">
                        <h3>❓ FAQ</h3>
                        <p>Find quick answers</p>
                        <button>View FAQ</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CustomerService;
