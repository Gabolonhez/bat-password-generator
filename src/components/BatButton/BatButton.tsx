import React, { useState } from 'react';
import { Button, View, Text, Pressable } from 'react-native';
import { styles } from './BatButtonStyles';
import { BatTextInput } from '../BatTextInput/BatTextInput';
import generatePassword from '../../services/password';
import * as ClipBoard from 'expo-clipboard';

export function BatButton() {
    const [pass, setPass] = useState("");
    
    function handleGenerateButton() {
        setPass(generatePassword());
    }

    function handleCopyButton() {
        ClipBoard.setStringAsync(pass);
        alert("Generated password copied.");
    }

  return (
    <>
        <Pressable style={styles.button} onPress={handleGenerateButton}>
            <Text style={styles.text}>⚡ Generate</Text>
        </Pressable>  

        <BatTextInput pass={pass} />

        <Pressable style={styles.button} onPress={handleCopyButton}>
            <Text style={styles.text}>📝 Copy</Text>
        </Pressable>    
    </>
  );
}