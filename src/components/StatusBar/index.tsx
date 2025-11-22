import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Props = {
  backgroundColor?: string;
};

const StatusBarComp: React.FC<Props> = props => {
  const { backgroundColor = '#1E88E5' } = props;
  return (
    <SafeAreaView style={[{ backgroundColor }]}>
      <StatusBar backgroundColor={backgroundColor} />
    </SafeAreaView>
  );
};

export default StatusBarComp;
