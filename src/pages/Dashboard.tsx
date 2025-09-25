import React from 'react';
import { Card } from '../components/ui/Card';

export const Dashboard: React.FC = () => {
  const stats = [
    { title: 'Total Users', value: '1,234', change: '+12%', color: 'blue' },
    { title: 'Revenue', value: '$46,760', change: '+8%', color: 'green' },
    { title: 'Orders', value: '327', change: '-3%', color: 'yellow' },
    { title: 'Products', value: '89', change: '+5%', color: 'purple' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <Card key={index} className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div className={`text-${stat.color}-500 bg-${stat.color}-100 rounded-full p-3`}>
                <span className="text-lg">📈</span>
              </div>
            </div>
            <div className={`mt-2 text-sm ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
              {stat.change} from last month
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {['User registration', 'Order completed', 'Product added', 'Payment received'].map((activity, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-gray-700">{activity}</span>
                <span className="text-gray-400 text-sm ml-auto">2h ago</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-4">
            {['Add User', 'Create Product', 'View Reports', 'Settings'].map((action, index) => (
              <button
                key={index}
                className="p-4 bg-gray-50 hover:bg-gray-100 rounded-lg text-center transition-colors duration-200"
              >
                {action}
              </button>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};