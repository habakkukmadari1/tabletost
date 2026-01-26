import { TrendingUp, Users, ShoppingBag, DollarSign, ArrowUp, ArrowDown } from 'lucide-react';

const BarChart = ({ data, height = 200 }: { data: { labels: string[]; values: number[] }; height?: number }) => {
  const maxValue = Math.max(...data.values);
  const chartHeight = height;

  return (
    <div className="w-full bg-white rounded-lg p-6 shadow-lg">
      <h3 className="text-lg font-bold text-gray-900 mb-6">Weekly Sales</h3>
      <div className="flex items-end justify-around" style={{ height: chartHeight }}>
        {data.values.map((value, idx) => (
          <div key={idx} className="flex flex-col items-center space-y-2">
            <div
              className="w-8 bg-gradient-to-t from-red-500 to-red-400 rounded-t-md transition-all hover:shadow-lg hover:from-red-600 hover:to-red-500"
              style={{ height: `${(value / maxValue) * chartHeight}px` }}
            />
            <span className="text-xs text-gray-600 font-semibold">{data.labels[idx]}</span>
            <span className="text-xs font-bold text-gray-900">${value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const PieChart = ({ data }: { data: { labels: string[]; values: number[] } }) => {
  const total = data.values.reduce((a, b) => a + b, 0);
  const colors = ['#ef4444', '#f97316', '#eab308', '#84cc16'];
  let rotation = 0;

  const slices = data.values.map((value, idx) => {
    const sliceAngle = (value / total) * 360;
    const startRotation = rotation;
    rotation += sliceAngle;
    return { value, label: data.labels[idx], angle: sliceAngle, start: startRotation, color: colors[idx] };
  });

  const svgSlices = slices.map((slice) => {
    const startAngle = (slice.start * Math.PI) / 180;
    const endAngle = ((slice.start + slice.angle) * Math.PI) / 180;
    const x1 = 50 + 40 * Math.cos(startAngle);
    const y1 = 50 + 40 * Math.sin(startAngle);
    const x2 = 50 + 40 * Math.cos(endAngle);
    const y2 = 50 + 40 * Math.sin(endAngle);
    const largeArc = slice.angle > 180 ? 1 : 0;
    const pathData = `M 50 50 L ${x1} ${y1} A 40 40 0 ${largeArc} 1 ${x2} ${y2} Z`;
    return { pathData, color: slice.color, label: slice.label, percentage: ((slice.value / total) * 100).toFixed(0) };
  });

  return (
    <div className="w-full bg-white rounded-lg p-6 shadow-lg">
      <h3 className="text-lg font-bold text-gray-900 mb-6">Revenue by Category</h3>
      <div className="flex items-center justify-between">
        <svg width="150" height="150" viewBox="0 0 100 100" className="mb-4">
          {svgSlices.map((slice, idx) => (
            <path key={idx} d={slice.pathData} fill={slice.color} stroke="white" strokeWidth="2" />
          ))}
        </svg>
        <div className="flex flex-col space-y-3 flex-1 ml-6">
          {slices.map((slice, idx) => (
            <div key={idx} className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: slice.color }} />
              <span className="text-sm font-semibold text-gray-700">{slice.label}</span>
              <span className="ml-auto text-sm font-bold text-gray-900">{svgSlices[idx].percentage}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const DonutChart = ({ data }: { data: { labels: string[]; values: number[] } }) => {
  const total = data.values.reduce((a, b) => a + b, 0);
  const colors = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444'];
  let rotation = 0;

  const slices = data.values.map((value, idx) => {
    const sliceAngle = (value / total) * 360;
    const startRotation = rotation;
    rotation += sliceAngle;
    return { value, label: data.labels[idx], angle: sliceAngle, start: startRotation, color: colors[idx] };
  });

  const svgSlices = slices.map((slice) => {
    const startAngle = (slice.start * Math.PI) / 180;
    const endAngle = ((slice.start + slice.angle) * Math.PI) / 180;
    const x1 = 50 + 35 * Math.cos(startAngle);
    const y1 = 50 + 35 * Math.sin(startAngle);
    const x2 = 50 + 35 * Math.cos(endAngle);
    const y2 = 50 + 35 * Math.sin(endAngle);
    const largeArc = slice.angle > 180 ? 1 : 0;
    const pathData = `M ${50 + 18 * Math.cos(startAngle)} ${50 + 18 * Math.sin(startAngle)} L ${x1} ${y1} A 35 35 0 ${largeArc} 1 ${x2} ${y2} L ${50 + 18 * Math.cos(endAngle)} ${50 + 18 * Math.sin(endAngle)} Z`;
    return { pathData, color: slice.color, label: slice.label, value: slice.value };
  });

  return (
    <div className="w-full bg-white rounded-lg p-6 shadow-lg">
      <h3 className="text-lg font-bold text-gray-900 mb-6">Order Status Distribution</h3>
      <div className="flex items-center justify-between">
        <svg width="150" height="150" viewBox="0 0 100 100" className="mb-4">
          {svgSlices.map((slice, idx) => (
            <path key={idx} d={slice.pathData} fill={slice.color} stroke="white" strokeWidth="2" />
          ))}
        </svg>
        <div className="flex flex-col space-y-3 flex-1 ml-6">
          {slices.map((slice, idx) => (
            <div key={idx} className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: slice.color }} />
              <span className="text-sm font-semibold text-gray-700">{slice.label}</span>
              <span className="ml-auto text-sm font-bold text-gray-900">{slice.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default function AdminDashboard() {
  const stats = [
    {
      title: 'Total Revenue',
      value: '$12,450',
      icon: DollarSign,
      trend: '+12.5%',
      trendUp: true,
      color: 'bg-green-100 text-green-600'
    },
    {
      title: 'Total Orders',
      value: '324',
      icon: ShoppingBag,
      trend: '+8.2%',
      trendUp: true,
      color: 'bg-blue-100 text-blue-600'
    },
    {
      title: 'Total Customers',
      value: '156',
      icon: Users,
      trend: '+5.4%',
      trendUp: true,
      color: 'bg-purple-100 text-purple-600'
    },
    {
      title: 'Avg Order Value',
      value: '$38.40',
      icon: TrendingUp,
      trend: '-2.1%',
      trendUp: false,
      color: 'bg-orange-100 text-orange-600'
    }
  ];

  const recentOrders = [
    { orderNumber: 'ORD001', customer: 'John Doe', total: '$25.50', status: 'Delivered', date: '2024-12-05' },
    { orderNumber: 'ORD002', customer: 'Jane Smith', total: '$45.99', status: 'Processing', date: '2024-12-06' },
    { orderNumber: 'ORD003', customer: 'Bob Johnson', total: '$15.00', status: 'Confirmed', date: '2024-12-06' },
    { orderNumber: 'ORD004', customer: 'Alice Brown', total: '$55.50', status: 'Pending', date: '2024-12-07' }
  ];

  const salesData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    values: [1200, 1900, 1500, 2200, 1800, 2500, 2100]
  };

  const categoryData = {
    labels: ['Donuts', 'Cakes', 'Cookies', 'Merch'],
    values: [45, 30, 20, 5]
  };

  const statusData = {
    labels: ['Delivered', 'Processing', 'Confirmed', 'Pending'],
    values: [65, 20, 10, 5]
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered':
        return 'bg-green-100 text-green-800';
      case 'Processing':
        return 'bg-blue-100 text-blue-800';
      case 'Confirmed':
        return 'bg-yellow-100 text-yellow-800';
      case 'Pending':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Dashboard Overview</h2>
        <p className="text-gray-600 mt-1">Welcome back! Here's your sales summary</p>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-4 gap-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div
              key={idx}
              className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-all animate-slide-up"
              style={{ animationDelay: `${idx * 50}ms` }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                  <div className="flex items-center mt-2">
                    {stat.trendUp ? (
                      <>
                        <ArrowUp size={16} className="text-green-600 mr-1" />
                        <span className="text-xs font-semibold text-green-600">{stat.trend}</span>
                      </>
                    ) : (
                      <>
                        <ArrowDown size={16} className="text-red-600 mr-1" />
                        <span className="text-xs font-semibold text-red-600">{stat.trend}</span>
                      </>
                    )}
                  </div>
                </div>
                <div className={`w-14 h-14 rounded-lg flex items-center justify-center ${stat.color}`}>
                  <Icon size={28} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="animate-slide-up" style={{ animationDelay: '200ms' }}>
          <BarChart data={salesData} height={250} />
        </div>
        <div className="animate-slide-up" style={{ animationDelay: '250ms' }}>
          <PieChart data={categoryData} />
        </div>
      </div>

      {/* Order Status */}
      <div className="animate-slide-up" style={{ animationDelay: '300ms' }}>
        <DonutChart data={statusData} />
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-lg shadow-lg p-6 animate-slide-up" style={{ animationDelay: '350ms' }}>
        <h3 className="text-lg font-bold text-gray-900 mb-6">Recent Orders</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-gray-200">
              <tr>
                <th className="text-left py-3 px-4 text-gray-600 font-semibold text-sm">Order #</th>
                <th className="text-left py-3 px-4 text-gray-600 font-semibold text-sm">Customer</th>
                <th className="text-left py-3 px-4 text-gray-600 font-semibold text-sm">Total</th>
                <th className="text-left py-3 px-4 text-gray-600 font-semibold text-sm">Status</th>
                <th className="text-left py-3 px-4 text-gray-600 font-semibold text-sm">Date</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order, idx) => (
                <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-4 font-semibold text-gray-900">{order.orderNumber}</td>
                  <td className="py-4 px-4 text-gray-700">{order.customer}</td>
                  <td className="py-4 px-4 font-semibold text-gray-900">{order.total}</td>
                  <td className="py-4 px-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-gray-700">{order.date}</td>
                </tr>
              ))}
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
