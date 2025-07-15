import React, { useState, useEffect } from 'react';
import { CheckCircle, XCircle, AlertCircle, Info, X, Wifi, WifiOff, Database, Loader, Clock } from 'lucide-react';
import { useData } from '../contexts/DataContext';

export interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  duration?: number;
  persistent?: boolean;
}

interface NotificationSystemProps {
  notifications: Notification[];
  onRemove: (id: string) => void;
}

const NotificationSystem: React.FC<NotificationSystemProps> = ({ notifications, onRemove }) => {
  const { syncStatus } = useData();

  const getIcon = (type: string) => {
    switch (type) {
      case 'success': return <CheckCircle className="text-green-400" size={20} />;
      case 'error': return <XCircle className="text-red-400" size={20} />;
      case 'warning': return <AlertCircle className="text-yellow-400" size={20} />;
      default: return <Info className="text-blue-400" size={20} />;
    }
  };

  const getStatusIcon = () => {
    if (syncStatus.isSyncing) return <Loader className="text-blue-400 animate-spin" size={16} />;
    if (!syncStatus.isOnline) return <WifiOff className="text-red-400" size={16} />;
    if (syncStatus.hasError) return <XCircle className="text-red-400" size={16} />;
    return <Wifi className="text-green-400" size={16} />;
  };

  const getStatusText = () => {
    if (syncStatus.isSyncing) return 'Syncing...';
    if (!syncStatus.isOnline) return 'Offline';
    if (syncStatus.hasError) return 'Sync Error';
    return 'Connected';
  };

  const getStatusColor = () => {
    if (syncStatus.isSyncing) return 'border-blue-500/30 bg-blue-500/10';
    if (!syncStatus.isOnline) return 'border-red-500/30 bg-red-500/10';
    if (syncStatus.hasError) return 'border-red-500/30 bg-red-500/10';
    return 'border-green-500/30 bg-green-500/10';
  };

  const formatLastSync = () => {
    if (!syncStatus.lastSync) return 'Never';
    const now = new Date();
    const diff = now.getTime() - syncStatus.lastSync.getTime();
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return 'Just now';
    if (minutes === 1) return '1 minute ago';
    if (minutes < 60) return `${minutes} minutes ago`;
    
    const hours = Math.floor(minutes / 60);
    if (hours === 1) return '1 hour ago';
    return `${hours} hours ago`;
  };

  return (
    <>
      {/* Enhanced Connection Status Indicator */}
      <div className="fixed top-4 right-4 z-50">
        <div className={`flex items-center space-x-3 px-4 py-3 rounded-xl border backdrop-blur-sm ${getStatusColor()} shadow-lg`}>
          <Database size={16} className="text-gray-400" />
          {getStatusIcon()}
          <div className="flex flex-col">
            <span className="text-white text-sm font-medium">{getStatusText()}</span>
            <div className="flex items-center space-x-1 text-xs text-gray-400">
              <Clock size={12} />
              <span>Last sync: {formatLastSync()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Notifications Container */}
      <div className="fixed top-24 right-4 z-50 space-y-3 max-w-sm">
        {notifications.map((notification) => (
          <NotificationItem
            key={notification.id}
            notification={notification}
            onRemove={onRemove}
            getIcon={getIcon}
          />
        ))}
      </div>
    </>
  );
};

interface NotificationItemProps {
  notification: Notification;
  onRemove: (id: string) => void;
  getIcon: (type: string) => React.ReactNode;
}

const NotificationItem: React.FC<NotificationItemProps> = ({ notification, onRemove, getIcon }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isRemoving, setIsRemoving] = useState(false);

  useEffect(() => {
    // Animate in
    const timer = setTimeout(() => setIsVisible(true), 100);
    
    // Auto remove after duration
    if (!notification.persistent && notification.duration) {
      const removeTimer = setTimeout(() => {
        handleRemove();
      }, notification.duration);
      
      return () => {
        clearTimeout(timer);
        clearTimeout(removeTimer);
      };
    }
    
    return () => clearTimeout(timer);
  }, [notification.duration, notification.persistent]);

  const handleRemove = () => {
    setIsRemoving(true);
    setTimeout(() => {
      onRemove(notification.id);
    }, 300);
  };

  const getBorderColor = () => {
    switch (notification.type) {
      case 'success': return 'border-green-500/30';
      case 'error': return 'border-red-500/30';
      case 'warning': return 'border-yellow-500/30';
      default: return 'border-blue-500/30';
    }
  };

  const getBackgroundColor = () => {
    switch (notification.type) {
      case 'success': return 'bg-green-500/10';
      case 'error': return 'bg-red-500/10';
      case 'warning': return 'bg-yellow-500/10';
      default: return 'bg-blue-500/10';
    }
  };

  return (
    <div
      className={`transform transition-all duration-300 ${
        isVisible && !isRemoving
          ? 'translate-x-0 opacity-100'
          : 'translate-x-full opacity-0'
      }`}
    >
      <div className={`bg-gray-800/90 backdrop-blur-sm border rounded-xl p-4 shadow-2xl ${getBorderColor()} ${getBackgroundColor()}`}>
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0 mt-0.5">
            {getIcon(notification.type)}
          </div>
          
          <div className="flex-1 min-w-0">
            <h4 className="text-white font-semibold text-sm mb-1">
              {notification.title}
            </h4>
            <p className="text-gray-300 text-sm leading-relaxed">
              {notification.message}
            </p>
          </div>
          
          <button
            onClick={handleRemove}
            className="flex-shrink-0 text-gray-400 hover:text-white transition-colors p-1 hover:bg-white/10 rounded"
          >
            <X size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotificationSystem;