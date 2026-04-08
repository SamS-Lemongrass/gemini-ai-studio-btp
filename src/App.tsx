/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, ReactNode } from 'react';
import { 
  LayoutDashboard, 
  Settings, 
  Bell, 
  Search, 
  User, 
  Database, 
  Cloud, 
  Activity, 
  ChevronRight,
  RefreshCw,
  AlertCircle,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
interface ServiceAsset {
  id: number;
  name: string;
  status: 'active' | 'warning' | 'error';
  region: string;
  lastUpdated: string;
  usage: number;
}

interface ApiData {
  id: number;
  title: string;
  body: string;
}

export default function App() {
  const [assets, setAssets] = useState<ServiceAsset[]>([
    { id: 1, name: "SAP HANA Cloud", status: 'active', region: "us-east-1", lastUpdated: "2 mins ago", usage: 45 },
    { id: 2, name: "Business Application Studio", status: 'active', region: "eu-central-1", lastUpdated: "10 mins ago", usage: 12 },
    { id: 3, name: "Cloud Foundry Runtime", status: 'warning', region: "us-west-2", lastUpdated: "1 hour ago", usage: 88 },
    { id: 4, name: "Identity Authentication", status: 'active', region: "ap-southeast-1", lastUpdated: "5 mins ago", usage: 5 },
    { id: 5, name: "Connectivity Service", status: 'error', region: "eu-west-1", lastUpdated: "Just now", usage: 0 },
  ]);

  const [apiLogs, setApiLogs] = useState<ApiData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch data from an API endpoint (JSONPlaceholder for demo)
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
        if (!response.ok) throw new Error('Failed to fetch API logs');
        const data = await response.json();
        setApiLogs(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const getStatusColor = (status: ServiceAsset['status']) => {
    switch (status) {
      case 'active': return 'text-emerald-600 bg-emerald-50 border-emerald-100';
      case 'warning': return 'text-amber-600 bg-amber-50 border-amber-100';
      case 'error': return 'text-rose-600 bg-rose-50 border-rose-100';
    }
  };

  const getStatusIcon = (status: ServiceAsset['status']) => {
    switch (status) {
      case 'active': return <CheckCircle2 className="w-4 h-4" />;
      case 'warning': return <Clock className="w-4 h-4" />;
      case 'error': return <AlertCircle className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-slate-900 font-sans flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col hidden lg:flex">
        <div className="p-6 border-bottom border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
              B
            </div>
            <span className="font-bold text-lg tracking-tight text-slate-800">BTP Hub</span>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <NavItem icon={<LayoutDashboard className="w-5 h-5" />} label="Dashboard" active />
          <NavItem icon={<Cloud className="w-5 h-5" />} label="Services" />
          <NavItem icon={<Database className="w-5 h-5" />} label="Instances" />
          <NavItem icon={<Activity className="w-5 h-5" />} label="Monitoring" />
          <NavItem icon={<Settings className="w-5 h-5" />} label="Settings" />
        </nav>

        <div className="p-4 border-t border-slate-100">
          <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer">
            <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center overflow-hidden">
              <User className="w-6 h-6 text-slate-500" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">Admin User</p>
              <p className="text-xs text-slate-500 truncate">admin@btp-hub.com</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative max-w-md w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search resources..." 
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-lg transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-px bg-slate-200 mx-2"></div>
            <button className="flex items-center gap-2 px-3 py-1.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
              New Instance
            </button>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8">
          {/* Hero Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard label="Total Assets" value="24" change="+3 this month" icon={<Database className="text-blue-600" />} />
            <StatCard label="System Health" value="98.2%" change="Stable" icon={<Activity className="text-emerald-600" />} />
            <StatCard label="Active Users" value="1,284" change="+12% vs last week" icon={<User className="text-purple-600" />} />
            <StatCard label="Cloud Usage" value="$4,250" change="On budget" icon={<Cloud className="text-amber-600" />} />
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            {/* Assets Table */}
            <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h2 className="font-bold text-slate-800">Service Assets</h2>
                <button className="text-sm text-blue-600 font-medium hover:underline">View all</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50/50 text-slate-500 text-xs uppercase tracking-wider font-semibold">
                      <th className="px-6 py-4">Service Name</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Region</th>
                      <th className="px-6 py-4">Usage</th>
                      <th className="px-6 py-4"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {assets.map((asset) => (
                      <tr key={asset.id} className="hover:bg-slate-50/50 transition-colors group">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600">
                              <Cloud className="w-4 h-4" />
                            </div>
                            <span className="font-medium text-slate-700">{asset.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusColor(asset.status)}`}>
                            {getStatusIcon(asset.status)}
                            {asset.status.charAt(0).toUpperCase() + asset.status.slice(1)}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-500">{asset.region}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden min-w-[60px]">
                              <div 
                                className={`h-full rounded-full ${asset.usage > 80 ? 'bg-rose-500' : 'bg-blue-500'}`} 
                                style={{ width: `${asset.usage}%` }}
                              ></div>
                            </div>
                            <span className="text-xs font-medium text-slate-600">{asset.usage}%</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-md transition-all opacity-0 group-hover:opacity-100">
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* API Logs (The "API Endpoint" part) */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h2 className="font-bold text-slate-800">System Logs</h2>
                  <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-[10px] font-bold rounded uppercase tracking-wider">Live API</span>
                </div>
                <button 
                  onClick={() => window.location.reload()}
                  className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                >
                  <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                </button>
              </div>
              
              <div className="flex-1 p-6 space-y-6 overflow-y-auto max-h-[500px]">
                {loading ? (
                  <div className="flex flex-col items-center justify-center h-full space-y-4 opacity-50">
                    <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-sm font-medium text-slate-500">Fetching logs from endpoint...</p>
                  </div>
                ) : error ? (
                  <div className="p-4 bg-rose-50 border border-rose-100 rounded-xl text-rose-600 text-sm flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <p>{error}</p>
                  </div>
                ) : (
                  <AnimatePresence mode="popLayout">
                    {apiLogs.map((log, idx) => (
                      <motion.div 
                        key={log.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="relative pl-6 border-l-2 border-slate-100 pb-2 last:pb-0"
                      >
                        <div className="absolute -left-[5px] top-0 w-2 h-2 rounded-full bg-blue-500 ring-4 ring-white"></div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                          {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                        <h3 className="text-sm font-semibold text-slate-800 mb-1 line-clamp-1">{log.title}</h3>
                        <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{log.body}</p>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                )}
              </div>
              
              <div className="p-4 bg-slate-50 border-t border-slate-100">
                <p className="text-[10px] text-center text-slate-400 font-medium uppercase tracking-widest">
                  Endpoint: jsonplaceholder.typicode.com/posts
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active = false }: { icon: ReactNode, label: string, active?: boolean }) {
  return (
    <div className={`
      flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all duration-200 group
      ${active ? 'bg-blue-50 text-blue-600 shadow-sm shadow-blue-100/50' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'}
    `}>
      <div className={`${active ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-600'}`}>
        {icon}
      </div>
      <span className="font-semibold text-sm">{label}</span>
      {active && <div className="ml-auto w-1.5 h-1.5 bg-blue-600 rounded-full"></div>}
    </div>
  );
}

function StatCard({ label, value, change, icon }: { label: string, value: string, change: string, icon: ReactNode }) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className="p-2 bg-slate-50 rounded-lg">
          {icon}
        </div>
        <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${change.includes('+') || change.includes('Stable') || change.includes('budget') ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
          {change}
        </span>
      </div>
      <p className="text-sm font-medium text-slate-500 mb-1">{label}</p>
      <p className="text-2xl font-bold text-slate-800 tracking-tight">{value}</p>
    </div>
  );
}


