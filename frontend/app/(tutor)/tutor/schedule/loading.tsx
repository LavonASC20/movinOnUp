'use client';
import React from 'react';

export default function TutorScheduleLoading () {
    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '80vh',
            backgroundColor: '#f8f8f8',
            borderRadius: '8px',
            padding: '20px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
        <div style={{
            border: '4px solid rgba(0, 0, 0, 0.1)',
            borderTop: '4px solid #007bff',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            animation: 'spin 1s linear infinite'
        }}></div>
        <p style={{ marginTop: '15px', fontSize: '1.2em', color: '#555' }}>
            Loading your schedule ...
        </p>

        {/* Basic CSS for the spinner animation */}
        <style jsx>{`
            @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
            }
        `}</style>
        </div>
  );
}