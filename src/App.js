import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import DonorProfile from './pages/DonorProfile';
import SearchDonors from './pages/SearchDonors';
import BloodRequests from './pages/BloodRequests';
import CreateRequest from './pages/CreateRequest';
import AdminDashboard from './pages/AdminDashboard';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <Navbar />
          <main style={{ flex: 1 }}>
            <Routes>
              {/* === PUBLIC ROUTES === */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Donor Search Routes (Supporting both short and long paths) */}
              <Route path="/search-donors" element={<SearchDonors />} />
              <Route path="/donors" element={<SearchDonors />} />
              
              {/* Blood Request Listing Routes (Supporting both short and long paths) */}
              <Route path="/blood-requests" element={<BloodRequests />} />
              <Route path="/requests" element={<BloodRequests />} />
              
              {/* === PROTECTED ROUTES (Requires Login) === */}
              
              {/* Donor Profile Routes (Supporting both short and long paths) */}
              <Route
                path="/donor-profile"
                element={<ProtectedRoute><DonorProfile /></ProtectedRoute>}
              />
              <Route
                path="/profile"
                element={<ProtectedRoute><DonorProfile /></ProtectedRoute>}
              />
              
              {/* Create Request Routes (Supporting both short and folder-style paths) */}
              <Route
                path="/create-request"
                element={<ProtectedRoute><CreateRequest /></ProtectedRoute>}
              />
              <Route
                path="/request/create"
                element={<ProtectedRoute><CreateRequest /></ProtectedRoute>}
              />
              
              {/* === ADMIN ONLY ROUTE === */}
              <Route
                path="/admin"
                element={<AdminRoute><AdminDashboard /></AdminRoute>}
              />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;