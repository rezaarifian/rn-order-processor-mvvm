import React from 'react';
import { View, Text } from 'react-native';
import ResultCard from '@components/ResultCard';
import styles from './styles';

const ResultList: React.FC<{ results: ProcessedOrder[] }> = ({ results }) => {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Results ({results.length})</Text>
      {results.map(r => (
        <ResultCard key={r.order_id + r.timestamp} r={r} />
      ))}
    </View>
  );
};

export default ResultList;
