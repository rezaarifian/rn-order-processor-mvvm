import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';

import StatusBarComp from '@components/StatusBar';

import OrderScreen from '@views/OrderScreen';

const App: React.FC = () => {
  return (
    <SafeAreaProvider>
      <StatusBarComp />
      <OrderScreen />
    </SafeAreaProvider>
  );
};

export default App;

