import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

// Component con - ColorButton
const ColorButton = ({
  title,
  titleColor,
  backgroundColor,
  message,
  onButtonClick,
}) => {
  const handlePress = () => {
    // Gọi callback từ component cha
    onButtonClick(message, backgroundColor);
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      style={[
        styles.button,
        {
          backgroundColor: backgroundColor,
        },
      ]}
      activeOpacity={0.7}
    >
      <Text
        style={[
          styles.buttonText,
          {
            color: titleColor,
          },
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};

// Component cha - App
const App = () => {
  const [backgroundColor, setBackgroundColor] = useState('#ffffff');
  const [notification, setNotification] = useState('');
  const [selectedColor, setSelectedColor] = useState('White');

  // Callback function xử lý khi button được click
  const handleButtonClick = (message, bgColor) => {
    // Hiển thị thông báo
    setNotification(message);

    // Lấy tên màu từ message
    const colorName = message.split('Choose ')[1]?.replace('!', '') || 'Unknown';
    setSelectedColor(colorName);

    // Thay đổi màu background của component cha
    setBackgroundColor(bgColor);

    // Tự động xóa thông báo sau 3 giây
    setTimeout(() => {
      setNotification('');
    }, 3000);
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: backgroundColor,
        },
      ]}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Tiêu đề */}
        <Text style={styles.title}>🎨 Color Button</Text>

        {/* Hiển thị thông báo */}
        {notification ? (
          <View style={styles.notificationContainer}>
            <Text style={styles.notificationText}>✓ {notification}</Text>
          </View>
        ) : null}

        {/* Các button với Props và Callback */}
        <View style={styles.buttonContainer}>
          <ColorButton
            title="Green"
            titleColor="#ffffff"
            backgroundColor="#2ECC71"
            message="You Choose Green!"
            onButtonClick={handleButtonClick}
          />

          <ColorButton
            title="Blue"
            titleColor="#ffffff"
            backgroundColor="#2822e4"
            message="You Choose Blue!"
            onButtonClick={handleButtonClick}
          />

          <ColorButton
            title="Brown"
            titleColor="#ffffff"
            backgroundColor="#cd6a59"
            message="You Choose Brown!"
            onButtonClick={handleButtonClick}
          />

          <ColorButton
            title="Yellow"
            titleColor="#ffffff"
            backgroundColor="#FFD700"
            message="You Choose Yellow!"
            onButtonClick={handleButtonClick}
          />

          <ColorButton
            title="Red"
            titleColor="#ffffff"
            backgroundColor="#FF4136"
            message="You Choose Red!"
            onButtonClick={handleButtonClick}
          />

          <ColorButton
            title="Black"
            titleColor="#ffffff"
            backgroundColor="#000000"
            message="You Choose Black!"
            onButtonClick={handleButtonClick}
          />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  scrollContent: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
    textAlign: 'center',
  },
  notificationContainer: {
    backgroundColor: '#4CAF50',
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 12,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  notificationText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
  },
  buttonContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    marginBottom: 60,
    width: '100%',
    height: 'auto',
    gap: 20
  },
  button: {
    paddingVertical: 14,
    paddingHorizontal: 50,
    borderRadius: 10,
    margin: 8,
    minWidth: 200,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  infoContainer: {
    width: '100%',
    marginTop: 20,
  },
  infoBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 3,
  },
  infoLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  infoValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
});

export default App;