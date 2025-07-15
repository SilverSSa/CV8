import React, { createContext, useContext } from 'react';
import { useNotifications } from '../hooks/useNotifications';
import NotificationSystem from '../components/NotificationSystem';

interface NotificationContextType {
  notifySuccess: (title: string, message: string) => void;
  notifyError: (title: string, message: string) => void;
  notifyWarning: (title: string, message: string) => void;
  notifyInfo: (title: string, message: string) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    notifications,
    removeNotification,
    notifySuccess,
    notifyError,
    notifyWarning,
    notifyInfo,
  } = useNotifications();

  return (
    <NotificationContext.Provider value={{
      notifySuccess,
      notifyError,
      notifyWarning,
      notifyInfo,
    }}>
      {children}
      <NotificationSystem
        notifications={notifications}
        onRemove={removeNotification}
      />
    </NotificationContext.Provider>
  );
};

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context;
};