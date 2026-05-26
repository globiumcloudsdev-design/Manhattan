'use client';

import { useEffect, useState } from 'react';
import {
  FolderTree,
  Package,
  CheckCircle,
  AlertTriangle,
  ShoppingCart,
  DollarSign,
  Activity,
  Zap,
  Target,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  TrendingUp
} from 'lucide-react';

interface Stats {
  totalCategories: number;
  totalItems: number;
  activeItems: number;
  lowStock: number;
  totalValue: number;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats>({
    totalCategories: 0,
    totalItems: 0,
    activeItems: 0,
    lowStock: 0,
    totalValue: 0
  });
  const [loading, setLoading] = useState(true);
  const [recentItems, setRecentItems] = useState<any[]>([]);

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      try {
        const [categoriesRes, itemsRes] = await Promise.all([
          fetch('/api/admin/categories?all=true'),
          fetch('/api/admin/items?all=true')
        ]);
        
        const categoriesData = await categoriesRes.json();
        const itemsData = await itemsRes.json();
        
        if (Array.isArray(categoriesData) && Array.isArray(itemsData)) {
          const items = itemsData;
          const activeItemsList = items.filter((item: any) => item.isActive);
          const lowStockItems = items.filter((item: any) => item.stock < 10);
          const totalValue = items.reduce((sum: number, item: any) => sum + (item.price * item.stock), 0);
          
          setStats({
            totalCategories: categoriesData.length,
            totalItems: items.length,
            activeItems: activeItemsList.length,
            lowStock: lowStockItems.length,
            totalValue: totalValue
          });
          
          setRecentItems(items.slice(0, 5));
        }
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statCards = [
    {
      title: 'Total Categories',
      value: stats.totalCategories,
      icon: FolderTree,
      color: 'blue',
      change: '+12%',
      changeType: 'positive'
    },
    {
      title: 'Total Items',
      value: stats.totalItems,
      icon: Package,
      color: 'teal',
      change: '+8%',
      changeType: 'positive'
    },
    {
      title: 'Active Items',
      value: stats.activeItems,
      icon: CheckCircle,
      color: 'emerald',
      change: '+5%',
      changeType: 'positive'
    },
    {
      title: 'Low Stock Alert',
      value: stats.lowStock,
      icon: AlertTriangle,
      color: 'orange',
      change: '-2%',
      changeType: 'negative'
    },
    {
      title: 'Inventory Value',
      value: `₹${stats.totalValue.toLocaleString()}`,
      icon: DollarSign,
      color: 'purple',
      change: '+15%',
      changeType: 'positive'
    },
  ];

  const getColorStyles = (color: string) => {
    const colors: Record<string, { bg: string; iconBg: string; text: string; badgeBg: string }> = {
      blue: { bg: 'bg-blue-50', iconBg: 'bg-blue-500', text: 'text-blue-600', badgeBg: 'bg-blue-100' },
      teal: { bg: 'bg-teal-50', iconBg: 'bg-teal-500', text: 'text-teal-600', badgeBg: 'bg-teal-100' },
      emerald: { bg: 'bg-emerald-50', iconBg: 'bg-emerald-500', text: 'text-emerald-600', badgeBg: 'bg-emerald-100' },
      orange: { bg: 'bg-orange-50', iconBg: 'bg-orange-500', text: 'text-orange-600', badgeBg: 'bg-orange-100' },
      purple: { bg: 'bg-purple-50', iconBg: 'bg-purple-500', text: 'text-purple-600', badgeBg: 'bg-purple-100' },
    };
    return colors[color];
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-2 border-slate-200 border-t-blue-500 mx-auto"></div>
          <p className="text-slate-600 mt-4">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h4 className="text-xl font-bold text-slate-800">Dashboard</h4>
            <p className="text-slate-500 text-sm mt-0.5">Welcome back! Here's your business overview</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-white rounded-lg border border-slate-200 px-3 py-2 shadow-sm">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-slate-400" />
                <span className="text-sm text-slate-600">{new Date().toLocaleDateString()}</span>
              </div>
            </div>
            <div className="bg-blue-50 rounded-lg p-2">
              <Activity className="h-5 w-5 text-blue-500" />
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {statCards.map((card, index) => {
            const Icon = card.icon;
            const ChangeIcon = card.changeType === 'positive' ? ArrowUpRight : ArrowDownRight;
            const styles = getColorStyles(card.color);
            return (
              <div key={index} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow duration-200">
                <div className="flex items-center justify-between mb-3">
                  <div className={`${styles.iconBg} p-2.5 rounded-xl`}>
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <div className={`flex items-center gap-0.5 px-2 py-1 rounded-full text-xs font-medium ${
                    card.changeType === 'positive' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'
                  }`}>
                    <ChangeIcon className="h-3 w-3" />
                    {card.change}
                  </div>
                </div>
                <p className="text-2xl font-bold text-slate-800">{card.value}</p>
                <p className="text-xs text-slate-500 mt-1 uppercase tracking-wide">{card.title}</p>
              </div>
            );
          })}
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Quick Actions */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2 bg-blue-500 rounded-lg">
                <Zap className="h-5 w-5 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-slate-800">Quick Actions</h4>
                <p className="text-slate-400 text-xs">Manage your store efficiently</p>
              </div>
            </div>
            <div className="space-y-3">
              <button
                onClick={() => window.location.href = '/admin/categories'}
                className="w-full bg-slate-50 hover:bg-slate-100 text-slate-700 px-4 py-2.5 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 text-sm font-medium border border-slate-200"
              >
                <FolderTree className="h-4 w-4" />
                Manage Categories
              </button>
              <button
                onClick={() => window.location.href = '/admin/items'}
                className="w-full bg-slate-50 hover:bg-slate-100 text-slate-700 px-4 py-2.5 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 text-sm font-medium border border-slate-200"
              >
                <Package className="h-4 w-4" />
                Manage Items
              </button>
              <button
                onClick={() => window.location.href = '/products'}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white px-4 py-2.5 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 text-sm font-medium shadow-sm"
              >
                <ShoppingCart className="h-4 w-4" />
                View Store
              </button>
            </div>
          </div>

          {/* Recent Items */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2 bg-emerald-500 rounded-lg">
                <Target className="h-5 w-5 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-slate-800">Recent Items</h4>
                <p className="text-slate-400 text-xs">Latest additions to your inventory</p>
              </div>
            </div>
            <div className="space-y-3">
              {recentItems.length > 0 ? (
                recentItems.map((item: any) => (
                  <div key={item._id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100 hover:border-slate-200 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-white rounded-lg shadow-sm">
                        <Package className="h-4 w-4 text-slate-500" />
                      </div>
                      <div>
                        <p className="font-medium text-slate-800 text-sm">{item.name}</p>
                        <p className="text-xs text-slate-400">Code: {item.productCode}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-emerald-600 text-sm">₹{item.price.toLocaleString()}</p>
                      <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${
                        item.stock < 10
                          ? 'bg-red-100 text-red-600'
                          : item.stock < 50
                          ? 'bg-amber-100 text-amber-600'
                          : 'bg-green-100 text-green-600'
                      }`}>
                        Stock: {item.stock}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-10">
                  <Package className="h-10 w-10 text-slate-300 mx-auto mb-2" />
                  <p className="text-slate-500 font-medium">No items found</p>
                  <p className="text-slate-400 text-sm">Start by adding your first product</p>
                </div>
              )}
              {recentItems.length > 0 && (
                <div className="pt-3 border-t border-slate-100">
                  <button
                    onClick={() => window.location.href = '/admin/items'}
                    className="w-full bg-white hover:bg-slate-50 text-slate-600 px-4 py-2 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 text-sm font-medium border border-slate-200"
                  >
                    <Package className="h-4 w-4" />
                    View All Items
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}