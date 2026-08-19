import React from 'react';
import { View } from 'react-native';

export interface BentoGridProps {
  children: React.ReactNode;
}

const BentoGrid: React.FC<BentoGridProps> = ({ children }) => {
  return (
    <View className="px-1">
      <View className="flex-row flex-wrap" style={{ gap: 12 }}>
        {children}
      </View>
    </View>
  );
};

export default BentoGrid;
