import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Keyboard,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  section: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  hint: {
    fontSize: 13,
    color: '#666',
    marginBottom: 12,
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    paddingVertical: 10,
    fontSize: 16,
    color: '#333',
  },
  continueText: {
    textAlign: 'center',
    color: '#999',
    marginTop: 20,
    marginBottom: 15,
    fontSize: 14,
  },
  keypadContainer: {
    marginVertical: 20,
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    padding: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
  },
  button: {
    width: '22%',
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    marginHorizontal: 2,
  },
  number: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  deleteIcon: {
    fontSize: 20,
    color: '#333',
  },
  submitBtn: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#26a69a',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 20,
  },
  submitBtnDisabled: {
    backgroundColor: '#ccc',
    opacity: 0.5,
  },
  submitText: {
    fontSize: 28,
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default function LoginScreen() {
  const [phone, setPhone] = useState('');
  const [showKeypad, setShowKeypad] = useState(false);

  const handleKeyPress = (num) => {
    if (phone.length < 10) {
      setPhone(phone + num);
    }
  };

  const handleDelete = () => {
    setPhone(phone.slice(0, -1));
  };

  const handleContinue = () => {
    if (phone.length === 10) {
      console.log('Số điện thoại:', phone);
      setShowKeypad(false);
      // Gọi API đăng nhập
    }
  };

  const rows = [
    ['1', '2', '3'],
    ['4', '5', '6'],
    ['7', '8', '9'],
    ['*', '0', '#'],
  ];

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity 
        style={{ flex: 1 }} 
        onPress={() => {
          setShowKeypad(false);
          Keyboard.dismiss();
        }}
        activeOpacity={1}
      >
        <View style={styles.content}>
        <Text style={styles.title}>Đăng nhập</Text>

        <View style={styles.section}>
          <Text style={styles.label}>Nhập số điện thoại</Text>
          <Text style={styles.hint}>
            Dùng số điện thoại để đăng nhập hoặc đăng ký tài khoản tại OneHousing Pro
          </Text>

          <TouchableOpacity onPress={() => setShowKeypad(true)}>
            <TextInput
              style={styles.input}
              placeholder="Nhập số điện thoại của bạn"
              placeholderTextColor="#ccc"
              value={phone}
              editable={true}
              keyboardType="phone-pad"
              onChangeText={setPhone}
            />
          </TouchableOpacity>
        </View>

        <Text style={styles.continueText}>Tiếp tục</Text>

        {/* Keypad - Chỉ hiển thị khi showKeypad = true */}
        {showKeypad && (
          <View style={styles.keypadContainer}>
            {rows.map((row, rowIndex) => (
              <View key={rowIndex} style={styles.row}>
                {row.map((num, colIndex) => (
                  <TouchableOpacity
                    key={colIndex}
                    style={styles.button}
                    onPress={() => handleKeyPress(num)}
                  >
                    <Text style={styles.number}>{num}</Text>
                  </TouchableOpacity>
                ))}
                {rowIndex === 3 && (
                  <TouchableOpacity
                    style={styles.button}
                    onPress={handleDelete}
                  >
                    <Text style={styles.deleteIcon}>⌫</Text>
                  </TouchableOpacity>
                )}
              </View>
            ))}
          </View>
        )}

        {/* Submit Button */}
        <TouchableOpacity
          style={[styles.submitBtn, phone.length < 10 && styles.submitBtnDisabled]}
          onPress={handleContinue}
        >
          <Text style={styles.submitText}>✓</Text>
        </TouchableOpacity>
      </View>
      </TouchableOpacity>
    </SafeAreaView>
  );
}