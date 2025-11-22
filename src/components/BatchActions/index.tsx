import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from './styles';

type Props = {
  onBatch: () => void;
  onTest: () => void;
  onClear: () => void;
  loading: boolean;
}

const BatchActions: React.FC<Props> = ({ onBatch, onTest, onClear, loading }) => {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Batch Operations</Text>

      <TouchableOpacity style={styles.btn} onPress={onBatch} disabled={loading}>
        <Text>Process 3 Orders Concurrently</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.btn} onPress={onTest} disabled={loading}>
        <Text>Sequential vs Concurrent</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.ghostBtn} onPress={onClear} disabled={loading}>
        <Text>Clear All Results</Text>
      </TouchableOpacity>
    </View>
  );
};

export default BatchActions;
