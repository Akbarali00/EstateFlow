
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Users, Home, TrendingUp, AlertTriangle, CheckCircle, Trash2, Edit3 } from 'lucide-react';
import { Listing, User, UserRole } from '../types';

const data = [
  { name: 'Mon', sales: 4000, rent: 2400 },
  { name: 'Tue', sales: 3000, rent: 1398 },
  { name: 'Wed', sales: 2000, rent: 9800 },
  { name: 'Thu', sales: 2780, rent: 3908 },
  { name: 'Fri', sales: 1890, rent: 4800 },
  { name: 'Sat', sales: 2390, rent: 3800 },
  { name: 'Sun', sales: 3490, rent: 4300 },
];

interface AdminProps {
  listings: Listing[];
}

const Admin: React.FC<AdminProps> = ({ listings }) => {
  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <header>
          <h1 className="text-3xl font-bold text-slate-900">Admin Dashboard</h1>
          <p className="text-slate-500">Management overview and platform statistics.</p>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-blue-50 p-3 rounded-xl text-blue-600"><Users /></div>
              <span className="text-green-500 text-sm font-bold">+12%</span>
            </div>
            <p className="text-slate-500 text-sm font-medium">Total Users</p>
            <p className="text-2xl font-bold text-slate-900">1,284</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-orange-50 p-3 rounded-xl text-orange-600"><Home /></div>
              <span className="text-green-500 text-sm font-bold">+5%</span>
            </div>
            <p className="text-slate-500 text-sm font-medium">Active Listings</p>
            <p className="text-2xl font-bold text-slate-900">{listings.length}</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-purple-50 p-3 rounded-xl text-purple-600"><TrendingUp /></div>
              <span className="text-red-500 text-sm font-bold">-2%</span>
            </div>
            <p className="text-slate-500 text-sm font-medium">Total Revenue</p>
            <p className="text-2xl font-bold text-slate-900">$124,500</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-red-50 p-3 rounded-xl text-red-600"><AlertTriangle /></div>
              <span className="text-slate-400 text-sm font-bold">4 pending</span>
            </div>
            <p className="text-slate-500 text-sm font-medium">Reported Content</p>
            <p className="text-2xl font-bold text-slate-900">12</p>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="text-xl font-bold mb-6">Listing Activity</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="sales" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="rent" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="text-xl font-bold mb-6">User Growth</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="sales" stroke="#3b82f6" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Listings Management */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <h3 className="text-xl font-bold">Recent Listings</h3>
            <button className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-bold">Export CSV</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 text-slate-400 text-xs font-bold uppercase tracking-wider">
                  <th className="px-6 py-4">Property</th>
                  <th className="px-6 py-4">Owner</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Price</th>
                  <th className="px-6 py-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {listings.map(l => (
                  <tr key={l.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img src={l.images[0]} className="w-10 h-10 rounded-lg object-cover" />
                        <span className="font-semibold text-slate-900">{l.title}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{l.ownerName}</td>
                    <td className="px-6 py-4">
                      <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-bold uppercase">
                        {l.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-bold text-slate-900">${l.price.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button className="p-2 text-slate-400 hover:text-blue-600"><Edit3 className="w-4 h-4" /></button>
                        <button className="p-2 text-slate-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
