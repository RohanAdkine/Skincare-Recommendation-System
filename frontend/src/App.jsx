import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';

// Placeholder Pages pending creation
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import ProfileSetup from './pages/ProfileSetup';
import Recommendations from './pages/Recommendations';
import RoutineTracker from './pages/RoutineTracker';
import IngredientChecker from './pages/IngredientChecker';
import AdminProducts from './pages/AdminProducts';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  return user ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900 font-sans">
          <Navbar />
          <main className="flex-1 flex flex-col">
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              
              {/* Private Routes */}
              <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
              <Route path="/profile" element={<PrivateRoute><ProfileSetup /></PrivateRoute>} />
              <Route path="/recommendations" element={<PrivateRoute><Recommendations /></PrivateRoute>} />
              <Route path="/routine" element={<PrivateRoute><RoutineTracker /></PrivateRoute>} />
              <Route path="/ingredients" element={<PrivateRoute><IngredientChecker /></PrivateRoute>} />
              <Route path="/admin/products" element={<PrivateRoute><AdminProducts /></PrivateRoute>} />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
