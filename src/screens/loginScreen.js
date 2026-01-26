import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Keyboard,
  Linking,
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
  errorText: {
    color: '#e74c3c',
    fontSize: 13,
    marginTop: 8,
  },
  successText: {
    color: '#27ae60',
    fontSize: 13,
    marginTop: 8,
  },
});

export default function LoginScreen() {
  const [phone, setPhone] = useState('');
  const [showKeypad, setShowKeypad] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const validatePhone = (phoneNumber) => {
    setError('');
    setSuccess('');

    // Kiểm tra độ dài
    if (phoneNumber.length === 0) {
      setError('Vui lòng nhập số điện thoại');
      return false;
    }

    if (phoneNumber.length < 10 || phoneNumber.length > 10) {
      setError('Số điện thoại phải là 10 chữ số');
      return false;
    }

    // Kiểm tra chỉ chứa số
    if (!/^\d{10}$/.test(phoneNumber)) {
      setError('Số điện thoại chỉ được chứa chữ số (0-9)');
      return false;
    }

    // Kiểm tra số điện thoại Việt Nam (bắt đầu từ 0)
    if (phoneNumber[0] !== '0') {
      setError('Số điện thoại phải bắt đầu bằng 0');
      return false;
    }

    setSuccess('Số điện thoại hợp lệ');
    return true;
  };

  const handleKeyPress = (num) => {
    if (phone.length < 10) {
      setPhone(phone + num);
    }
  };

  const handleDelete = () => {
    setPhone(phone.slice(0, -1));
  };

  const handleContinue = () => {
    if (validatePhone(phone)) {
      console.log('Số điện thoại:', phone);
      setShowKeypad(false);
      Linking.openURL('https://github.com/nguyenngocvinh2908/demo-app-phone')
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
            {error && <Text style={styles.errorText}>{error}</Text>}
            {success && <Text style={styles.successText}>{success}</Text>}
          </View>

          <Text style={styles.continueText}>Tiếp tục</Text>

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

          <TouchableOpacity
            style={[styles.submitBtn, phone.length < 10 && styles.submitBtnDisabled]}
            onPress={handleContinue}
            disabled={phone.length < 10}
          >
            <Text style={styles.submitText}>✓</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </SafeAreaView>
  );
}