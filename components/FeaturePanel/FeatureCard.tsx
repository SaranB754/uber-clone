// components/FeaturePanel/FeatureCard.tsx

import React from 'react';

interface FeatureCardProps {
  title: string;
  description: string;
  icon: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ title, description, icon }) => {
  return (
    <div style={{
      backgroundColor: '#fff',
      borderRadius: '12px',
      padding: '12px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      width: '48%',
      marginBottom: '12px',
    }}>
      <img src={icon} alt={title} style={{ width: '40px', height: '40px' }} />
      <h3 style={{ margin: '8px 0 4px', fontSize: '16px' }}>{title}</h3>
      <p style={{ fontSize: '14px', color: '#555' }}>{description}</p>
    </div>
  );
};

export default FeatureCard;
