import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { TransactionProvider } from './src/context/TransactionContext';
import AppNavigator from './src/navigation';

export default function App() {
  return (
    <SafeAreaProvider>
      <TransactionProvider>
        <AppNavigator />
      </TransactionProvider>
      <StatusBar style="dark" />
    </SafeAreaProvider>
  );
}
