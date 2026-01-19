import React, {useState} from 'react';
import {Pressable, StyleSheet, Text, View, Modal, Button} from 'react-native';
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

const App = () => {
  const [visible, setVisible] = useState(false);

  return (

    <SafeAreaProvider>
      <SafeAreaView style={styles.safeview}>
        <Pressable onPress={() => setVisible(true)}>
          <Text style={styles.buttonText}>press me</Text>
        </Pressable>

        <Modal
        visible={visible}
        transparent
        onRequestClose={() => setVisible(false)}>
          <View style={styles.backdrop}>
            <View style={styles.modal}>
              <Text>This is modal...</Text>
              <Pressable onPress={() => setVisible(false)}>
                <Text>Close</Text>
              </Pressable>
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 16,
  },
  buttonText: {
    fontSize: 16,
    textAlign: 'center',
  },
  wrapperCustom: {
    borderRadius: 8,
    padding: 6,
  },
  logBox: {
    padding: 20,
    margin: 10,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#f0f0f0',
    backgroundColor: '#f9f9f9',
  },
  backdrop: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  modal: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    minWidth: 200,
    alignItems: 'center',
  },
  safeview: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default App;