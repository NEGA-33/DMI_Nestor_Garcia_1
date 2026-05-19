import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import BancoProvider from './providers/BancoProvider';
import Navegacion from './componets/Navegacion';

export default function App() {
  return (
    
      
      <BancoProvider>
        <Navegacion />
      </BancoProvider>
      
    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
