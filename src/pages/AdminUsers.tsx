import { useState, useEffect } from 'react';
import { Search, MoreVertical, Mail, Phone, Calendar } from 'lucide-react';
import { supabase } from '../supabaseClient';

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  country: string;
  orders: number;
  totalSpent: number;
  joinDate: string;
  status: 'active' | 'inactive';
}

export default function AdminUsersPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'inactive'>('all');

  // Fallback mock users
  const mockUsers: User[] = [
    {
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      phone: '+1 234-567-8900',
      country: 'United States',
      orders: 5,
      totalSpent: 125.5,
      joinDate: '2024-10-15',
      status: 'active'
    }
  ];

  const [users, setUsers] = useState<User[]>(mockUsers);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const { data, error } = await supabase.from('customers').select('*').order('created_at', { ascending: true });
        if (error) throw error;
        if (!mounted) return;
        const mapped = (data || []).map((u: any) => ({
          id: u.id,
          name: u.full_name ?? u.name ?? '—',
          email: u.email,
          phone: u.phone ?? '',
          country: u.country ?? '',
          orders: u.orders ?? 0,
          totalSpent: u.total_spent ?? 0,
          joinDate: u.created_at ?? '',
          status: 'active'
        }));
        setUsers(mapped as User[]);
      } catch (err) {
        console.warn('Could not load customers from Supabase, using fallback', err);
      }
    };

    load();
    return () => { mounted = false };
  }, []);

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || user.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const stats = {
    totalUsers: mockUsers.length,
    activeUsers: mockUsers.filter(u => u.status === 'active').length,
    totalRevenue: mockUsers.reduce((sum, u) => sum + u.totalSpent, 0),
    avgOrderValue: mockUsers.reduce((sum, u) => sum + u.totalSpent, 0) / mockUsers.length
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Stats Grid */}
      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500 hover:shadow-lg transition-shadow">
          <p className="text-gray-600 text-sm font-medium">Total Users</p>
          <p className="text-4xl font-bold text-gray-900 mt-2">{stats.totalUsers}</p>
          <p className="text-xs text-gray-500 mt-2">Registered customers</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-500 hover:shadow-lg transition-shadow">
          <p className="text-gray-600 text-sm font-medium">Active Users</p>
          <p className="text-4xl font-bold text-gray-900 mt-2">{stats.activeUsers}</p>
          <p className="text-xs text-gray-500 mt-2">Currently active</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-purple-500 hover:shadow-lg transition-shadow">
          <p className="text-gray-600 text-sm font-medium">Total Revenue</p>
          <p className="text-4xl font-bold text-gray-900 mt-2">${stats.totalRevenue.toFixed(0)}</p>
          <p className="text-xs text-gray-500 mt-2">From all users</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-orange-500 hover:shadow-lg transition-shadow">
          <p className="text-gray-600 text-sm font-medium">Avg. Order Value</p>
          <p className="text-4xl font-bold text-gray-900 mt-2">${stats.avgOrderValue.toFixed(2)}</p>
          <p className="text-xs text-gray-500 mt-2">Per customer</p>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-gray-200 flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <h2 className="text-xl font-bold text-gray-900">All Users</h2>
          <div className="flex flex-col md:flex-row space-y-3 md:space-y-0 md:space-x-3">
            <div className="relative flex-1 md:flex-none">
              <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              />
            </div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as any)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-4 px-6 text-gray-700 font-semibold text-sm">Name</th>
                <th className="text-left py-4 px-6 text-gray-700 font-semibold text-sm">Email</th>
                <th className="text-left py-4 px-6 text-gray-700 font-semibold text-sm">Phone</th>
                <th className="text-left py-4 px-6 text-gray-700 font-semibold text-sm">Orders</th>
                <th className="text-left py-4 px-6 text-gray-700 font-semibold text-sm">Total Spent</th>
                <th className="text-left py-4 px-6 text-gray-700 font-semibold text-sm">Joined</th>
                <th className="text-left py-4 px-6 text-gray-700 font-semibold text-sm">Status</th>
                <th className="text-center py-4 px-6 text-gray-700 font-semibold text-sm">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user, index) => (
                  <tr
                    key={user.id}
                    className="border-b border-gray-100 hover:bg-gray-50 transition-colors animate-slide-up"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                          {user.name.charAt(0)}
                        </div>
                        <span className="font-medium text-gray-900">{user.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-gray-700 flex items-center space-x-2">
                      <Mail size={16} className="text-gray-400" />
                      <span className="text-sm">{user.email}</span>
                    </td>
                    <td className="py-4 px-6 text-gray-700 flex items-center space-x-2">
                      <Phone size={16} className="text-gray-400" />
                      <span className="text-sm">{user.phone}</span>
                    </td>
                    <td className="py-4 px-6 text-gray-700 font-semibold">{user.orders}</td>
                    <td className="py-4 px-6 text-gray-900 font-bold">${user.totalSpent.toFixed(2)}</td>
                    <td className="py-4 px-6 text-gray-700 flex items-center space-x-2">
                      <Calendar size={16} className="text-gray-400" />
                      <span className="text-sm">{new Date(user.joinDate).toLocaleDateString()}</span>
                    </td>
                    <td className="py-4 px-6">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          user.status === 'active'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                        <MoreVertical size={18} className="text-gray-600" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="py-8 px-6 text-center text-gray-500">
                    No users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <style>{`
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up {
          animation: slide-up 0.3s ease-out forwards;
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 0.4s ease-out;
        }
      `}</style>
    </div>
  );
}
