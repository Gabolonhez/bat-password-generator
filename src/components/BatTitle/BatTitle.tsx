import React from 'react';
import { Text } from 'react-native';
import { styles } from './BatTitleStyles';

export function BatTitle() {
  return (
    <>
    <Text style={styles.title}>Bat password Generator</Text>
    </>
  );
}