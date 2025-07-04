import React from 'react';
import {PaperProvider} from 'react-native-paper';
import {Provider as StoreProvider} from 'react-redux';
import MainApp from './src/Navigation/Navigation';

const App = () => {
  return (
    <PaperProvider>
      <MainApp />
    </PaperProvider>
  );
};

export default App;
