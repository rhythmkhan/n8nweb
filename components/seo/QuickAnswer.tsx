import React from 'react';

interface QuickAnswerProps {
    answer: string;
    className?: string;
}

export const QuickAnswer: React.FC<QuickAnswerProps> = ({ answer, className = '' }) => {
    return (
        <div
            className={`quick-answer ${className}`}
            style={{
                background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
                padding: '24px',
                borderLeft: '4px solid #0ea5e9',
                borderRadius: '12px',
                marginBottom: '32px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }}
        >
            <div style={{ display: 'flex', alignItems: 'start', gap: '12px' }}>
                <div style={{
                    background: '#0ea5e9',
                    borderRadius: '50%',
                    padding: '8px',
                    minWidth: '40px',
                    height: '40px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M9 18l6-6-6-6" />
                    </svg>
                </div>
                <div style={{ flex: 1 }}>
                    <h4 style={{
                        fontSize: '16px',
                        fontWeight: 700,
                        color: '#0c4a6e',
                        marginBottom: '8px',
                        letterSpacing: '0.5px',
                        textTransform: 'uppercase'
                    }}>
                        Quick Answer
                    </h4>
                    <p style={{
                        fontSize: '16px',
                        lineHeight: '1.7',
                        color: '#1e293b',
                        margin: 0
                    }}>
                        {answer}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default QuickAnswer;
