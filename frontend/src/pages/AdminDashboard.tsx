import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../auth/AuthContext';
import { Users, DollarSign, ShoppingCart, Activity } from 'lucide-react';

interface DashboardStats {
  total_users: number;
  revenue: number;
  orders: number;
  active_sessions: number;
}

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get('/api/admin/dashboard');
        setStats(response.data);
      } catch (error) {
        console.error("Failed to fetch stats", error);
      }
    };
    fetchStats();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <div className="w-64 bg-white shadow-md hidden md:block">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-gray-800">Admin</h2>
        </div>
        <nav className="mt-6">
          <a className="block py-2.5 px-4 rounded bg-blue-500 text-white" href="#">
            Dashboard
          </a>
        </nav>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="flex justify-between items-center py-4 px-6 bg-white border-b-4 border-blue-500">
          <h2 className="text-xl font-semibold text-gray-800">Welcome, {user?.name}</h2>
          <button onClick={handleLogout} className="bg-gray-200 px-4 py-2 rounded-md">Logout</button>
        </header>

        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-200 p-6">
          {stats ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-lg p-6 shadow-sm flex items-center">
                <div className="p-3 rounded-full bg-blue-100 text-blue-600"><Users /></div>
                <div className="ml-4">
                  <p className="text-sm text-gray-500">Total Users</p>
                  <p className="text-lg font-semibold">{stats.total_users}</p>
                </div>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-sm flex items-center">
                <div className="p-3 rounded-full bg-green-100 text-green-600"><DollarSign /></div>
                <div className="ml-4">
                  <p className="text-sm text-gray-500">Revenue</p>
                  <p className="text-lg font-semibold">${stats.revenue}</p>
                </div>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-sm flex items-center">
                <div className="p-3 rounded-full bg-yellow-100 text-yellow-600"><ShoppingCart /></div>
                <div className="ml-4">
                  <p className="text-sm text-gray-500">Orders</p>
                  <p className="text-lg font-semibold">{stats.orders}</p>
                </div>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-sm flex items-center">
                <div className="p-3 rounded-full bg-indigo-100 text-indigo-600"><Activity /></div>
                <div className="ml-4">
                  <p className="text-sm text-gray-500">Active Sessions</p>
                  <p className="text-lg font-semibold">{stats.active_sessions}</p>
                </div>
              </div>
            </div>
          ) : (
            <div>Loading stats...</div>
          )}
        </main>
      </div>
    </div>
  );
}
