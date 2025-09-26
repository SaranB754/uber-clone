// components/FeaturePanel/FeaturePanel.tsx

import React from 'react';
import FeatureCard from './FeatureCard';
import { features } from './FeatureList';

const FeaturePanel: React.FC = () => {
  return (
    <div style={{
      position: 'absolute',
      bottom: '0',
      width: '100%',
      backgroundColor: '#f9f9f9',
      padding: '16px',
      borderTopLeftRadius: '16px',
      borderTopRightRadius: '16px',
      boxShadow: '0 -2px 10px rgba(0,0,0,0.1)',
    }}>
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
      }}>
        {features.map((feature, index) => (
          <FeatureCard
            key={index}
            title={feature.title}
            description={feature.description}
            icon={feature.icon}
          />
        ))}
      </div>
    </div>
  );
};

export default FeaturePanel;
