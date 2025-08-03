import React from 'react';

const TestPage = () => {
    return (
        <div style={{ 
            padding: '20px', 
            backgroundColor: '#f0f0f0', 
            minHeight: '100vh',
            color: '#333'
        }}>
            <h1 style={{ 
                color: 'red', 
                fontSize: '2rem', 
                marginBottom: '20px' 
            }}>
                🎉 TEST PAGE WORKING! 
            </h1>
            <p style={{ fontSize: '1.2rem', marginBottom: '10px' }}>
                If you can see this, the basic React app is working.
            </p>
            <p style={{ fontSize: '1rem', color: '#666' }}>
                The white screen issue is resolved!
            </p>
            <div style={{ 
                marginTop: '30px', 
                padding: '20px', 
                backgroundColor: 'white', 
                borderRadius: '8px',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
                <h2>✅ Features Status:</h2>
                <ul>
                    <li>✅ React App Loading</li>
                    <li>✅ Routing Working</li>
                    <li>✅ Context Providers Active</li>
                    <li>⏳ Ready for Homepage Integration</li>
                </ul>
            </div>
        </div>
    );
};

export default TestPage;
