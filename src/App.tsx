import React from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { NotificationProvider } from './contexts/NotificationContext';
import { DataProvider } from './contexts/DataContext';
import GameDevPortfolio from './components/GameDevPortfolio';

function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <NotificationProvider>
          <GameDevPortfolio />
        </NotificationProvider>
      </DataProvider>
    </AuthProvider>
  );
}

export default App;