import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import ChatInterface from './components/ChatInterface.tsx';
import UserRoleSelector from './components/UserRoleSelector.tsx';
import { healthService } from './services/api.ts';
import { AlertCircle, CheckCircle } from 'lucide-react';

function App() {
  const [userRole, setUserRole] = useState<string>(() => {
    return localStorage.getItem('userRole') || 'L1';
  });
  const [isBackendHealthy, setIsBackendHealthy] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    localStorage.setItem('userRole', userRole);
  }, [userRole]);

  useEffect(() => {
    const checkBackendHealth = async () => {
      try {
        await healthService.check();
        setIsBackendHealthy(true);
      } catch (error) {
        console.error('Backend health check failed:', error);
        setIsBackendHealthy(false);
      } finally {
        setIsLoading(false);
      }
    };

    checkBackendHealth();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Checking backend connection...</p>
        </div>
      </div>
    );
  }

  if (!isBackendHealthy) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="max-w-md mx-auto text-center">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Backend Unavailable</h1>
          <p className="text-gray-600 mb-4">
            Unable to connect to the backend service. Please ensure the backend is running on http://localhost:8000
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        {/* Health Status Bar */}
        <div className="bg-green-50 border-b border-green-200 px-4 py-2">
          <div className="flex items-center justify-between max-w-7xl mx-auto">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span className="text-sm text-green-700">Backend connected</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-500">
                Role: <span className="font-medium">{userRole}</span>
              </span>
            </div>
          </div>
        </div>

        <Routes>
          <Route 
            path="/" 
            element={
              <div className="max-w-7xl mx-auto p-6">
                <div className="mb-6">
                  <UserRoleSelector 
                    selectedRole={userRole} 
                    onRoleChange={setUserRole} 
                  />
                </div>
                <div className="bg-white rounded-lg shadow-sm border h-[600px]">
                  <ChatInterface userRole={userRole} />
                </div>
              </div>
            } 
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App; 