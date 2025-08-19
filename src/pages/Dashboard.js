import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Users, 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  Plane,
  Home,
  Smartphone,
  Gift,
  Bell,
  Settings,
  LogOut
} from 'lucide-react';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');

  const mockUser = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
  };

  const mockStats = [
    { label: 'Active Groups', value: '12', change: '+2', icon: Users, color: 'text-blue-600' },
    { label: 'Total Savings', value: '$1,247', change: '+$89', icon: TrendingUp, color: 'text-green-600' },
    { label: 'Pending Deals', value: '3', change: '-1', icon: Clock, color: 'text-yellow-600' },
    { label: 'Completed', value: '8', change: '+1', icon: CheckCircle, color: 'text-purple-600' }
  ];

  const mockGroups = [
    {
      id: 1,
      title: 'NYC to LA Flight Tickets',
      category: 'Flight Tickets',
      icon: Plane,
      currentMembers: 23,
      targetMembers: 30,
      discount: '25%',
      originalPrice: '$450',
      groupPrice: '$338',
      daysLeft: 5,
      status: 'active'
    },
    {
      id: 2,
      title: 'MacBook Pro M2 14"',
      category: 'Electronics',
      icon: Smartphone,
      currentMembers: 15,
      targetMembers: 20,
      discount: '30%',
      originalPrice: '$1,999',
      groupPrice: '$1,399',
      daysLeft: 12,
      status: 'active'
    },
    {
      id: 3,
      title: 'Office Furniture Set',
      category: 'Home Appliances',
      icon: Home,
      currentMembers: 8,
      targetMembers: 10,
      discount: '20%',
      originalPrice: '$800',
      groupPrice: '$640',
      daysLeft: 8,
      status: 'active'
    }
  ];

  const mockRecentActivity = [
    { action: 'Joined group', item: 'NYC to LA Flight Tickets', time: '2 hours ago', type: 'join' },
    { action: 'Group reached target', item: 'iPhone 15 Pro', time: '1 day ago', type: 'success' },
    { action: 'Payment completed', item: 'Office Furniture Set', time: '2 days ago', type: 'payment' },
    { action: 'Created group', item: 'Gaming Laptops', time: '3 days ago', type: 'create' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-400 hover:text-gray-500">
                <Bell className="w-6 h-6" />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-500">
                <Settings className="w-6 h-6" />
              </button>
              <div className="flex items-center space-x-3">
                <img
                  className="w-8 h-8 rounded-full"
                  src={mockUser.avatar}
                  alt={mockUser.name}
                />
                <span className="text-sm font-medium text-gray-700">{mockUser.name}</span>
                <button className="p-1 text-gray-400 hover:text-gray-500">
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {mockStats.map((stat, index) => (
            <div key={index} className="card">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <stat.icon className={`w-8 h-8 ${stat.color}`} />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                  <p className="text-sm text-green-600">{stat.change} from last month</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search groups, products, or categories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <button className="btn-secondary flex items-center justify-center">
            <Filter className="w-5 h-5 mr-2" />
            Filters
          </button>
          <button className="btn-primary flex items-center justify-center">
            <Plus className="w-5 h-5 mr-2" />
            Create Group
          </button>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 mb-8">
          <nav className="-mb-px flex space-x-8">
            {['overview', 'my-groups', 'saved', 'history'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-2 px-1 border-b-2 font-medium text-sm capitalize ${
                  activeTab === tab
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.replace('-', ' ')}
              </button>
            ))}
          </nav>
        </div>

        {/* Main Content */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Active Groups */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Active Groups</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {mockGroups.map((group) => (
                  <div key={group.id} className="card hover:shadow-lg transition-shadow duration-200">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-12 h-12 ${group.icon === Plane ? 'bg-blue-500' : group.icon === Smartphone ? 'bg-purple-500' : 'bg-green-500'} rounded-lg flex items-center justify-center`}>
                        <group.icon className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-sm font-medium text-gray-500">{group.category}</span>
                    </div>
                    
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{group.title}</h3>
                    
                    <div className="space-y-3 mb-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Members:</span>
                        <span className="font-medium">{group.currentMembers}/{group.targetMembers}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${(group.currentMembers / group.targetMembers) * 100}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Discount:</span>
                        <span className="font-medium text-green-600">{group.discount}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Price:</span>
                        <span className="font-medium">
                          <span className="line-through text-gray-400">{group.originalPrice}</span>
                          <span className="ml-2 text-lg text-green-600">{group.groupPrice}</span>
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">
                        <Clock className="w-4 h-4 inline mr-1" />
                        {group.daysLeft} days left
                      </span>
                      <button className="btn-primary text-sm py-2 px-4">
                        Join Group
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h2>
                <div className="space-y-3">
                  {mockRecentActivity.map((activity, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-white rounded-lg border border-gray-200">
                      <div className={`w-2 h-2 rounded-full ${
                        activity.type === 'join' ? 'bg-blue-500' :
                        activity.type === 'success' ? 'bg-green-500' :
                        activity.type === 'payment' ? 'bg-purple-500' : 'bg-orange-500'
                      }`} />
                      <div className="flex-1">
                        <p className="text-sm text-gray-900">
                          <span className="font-medium">{activity.action}</span> - {activity.item}
                        </p>
                        <p className="text-xs text-gray-500">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
                <div className="space-y-3">
                  <button className="w-full p-4 bg-white border border-gray-200 rounded-lg text-left hover:border-primary-300 hover:bg-primary-50 transition-colors duration-200">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                        <Plus className="w-5 h-5 text-primary-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Create New Group</p>
                        <p className="text-sm text-gray-500">Start a group for products you want</p>
                      </div>
                    </div>
                  </button>
                  
                  <button className="w-full p-4 bg-white border border-gray-200 rounded-lg text-left hover:border-primary-300 hover:bg-primary-50 transition-colors duration-200">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <Users className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Invite Friends</p>
                        <p className="text-sm text-gray-500">Share deals with your network</p>
                      </div>
                    </div>
                  </button>
                  
                  <button className="w-full p-4 bg-white border border-gray-200 rounded-lg text-left hover:border-primary-300 hover:bg-primary-50 transition-colors duration-200">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                        <TrendingUp className="w-5 h-5 text-purple-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">View Analytics</p>
                        <p className="text-sm text-gray-500">Track your savings and activity</p>
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'my-groups' && (
          <div className="text-center py-12">
            <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">My Groups</h3>
            <p className="text-gray-500">You haven't joined any groups yet.</p>
            <button className="btn-primary mt-4">Browse Available Groups</button>
          </div>
        )}

        {activeTab === 'saved' && (
          <div className="text-center py-12">
            <Gift className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Saved Items</h3>
            <p className="text-gray-500">No saved items yet.</p>
            <button className="btn-primary mt-4">Start Browsing</button>
          </div>
        )}

        {activeTab === 'history' && (
          <div className="text-center py-12">
            <Clock className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Purchase History</h3>
            <p className="text-gray-500">No completed purchases yet.</p>
            <button className="btn-primary mt-4">Join Your First Group</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard; 