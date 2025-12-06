import React from 'react';
import { View, Text, Image } from 'react-native';
const batlogo = require('../../../assets/bat-logo.png');
import { styles } from './BatLogoStyles';

export function BatLogo() {
  return (
    <>
      <Text></Text>
        <Image style={styles.logo} source={batlogo}/>
    </>
  );
}