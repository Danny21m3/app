import React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { X, ChevronRight } from 'lucide-react';

const Dashboard = () => {
  const [showBanner, setShowBanner] = React.useState(true);
  const [activeTab, setActiveTab] = React.useState('Yearly');

  const tabs = ['Overview', 'Weekly', 'Monthly', 'Yearly'];

  const teamMembers = [
    { name: 'Chloe Walker', avatar: 'https://i.pravatar.cc/150?img=1' },
    { name: 'John Smith', avatar: 'https://i.pravatar.cc/150?img=3' },
    { name: 'Sarah Jones', avatar: 'https://i.pravatar.cc/150?img=5' },
  ];

  const SalesChart = () => (
    <svg width="100%" height="120" viewBox="0 0 300 120" fill="none">
      <path
        d="M 0 80 Q 50 20 100 60 T 200 50 T 300 70"
        stroke="#F59E0B"
        strokeWidth="2"
        fill="none"
      />
    </svg>
  );

  const TaxChart = () => (
    <svg width="100%" height="120" viewBox="0 0 300 120" fill="none">
      <path
        d="M 0 60 Q 75 20 150 60 Q 225 100 300 60"
        stroke="#EF4444"
        strokeWidth="2.5"
        fill="none"
      />
    </svg>
  );

  return (
    <div className="flex-1 overflow-auto bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-6">
            <h1 className="text-2xl font-semibold">Overview</h1>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">Chloe Walker</span>
          <Avatar>
            <AvatarImage src="https://i.pravatar.cc/150?img=1" />
            <AvatarFallback>CW</AvatarFallback>
          </Avatar>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white px-8 py-4 flex items-center justify-between border-b">
        <div className="flex gap-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === tab
                  ? 'bg-teal-500 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">Marketing Team</span>
          <div className="flex -space-x-2">
            {teamMembers.map((member, idx) => (
              <Avatar key={idx} className="w-8 h-8 border-2 border-white">
                <AvatarImage src={member.avatar} />
                <AvatarFallback>{member.name[0]}</AvatarFallback>
              </Avatar>
            ))}
            <div className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center">
              <span className="text-xs text-gray-600">+3</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-8">
        {/* Congratulations Banner */}
        {showBanner && (
          <div className="bg-gradient-to-r from-purple-100 to-purple-50 rounded-2xl p-6 mb-8 relative">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-200 rounded-full flex items-center justify-center">
                <span className="text-2xl">🎯</span>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-purple-900">Congratulations! 🎉</h3>
                <p className="text-sm text-purple-700">You have reached your monthly sales targets</p>
              </div>
            </div>
            <button
              onClick={() => setShowBanner(false)}
              className="absolute top-4 right-4 text-purple-400 hover:text-purple-600"
            >
              <X size={20} />
            </button>
          </div>
        )}

        {/* Team Cards */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          {/* Sam Roberts Card */}
          <Card className="p-6 bg-white hover:shadow-lg transition-shadow">
            <div className="flex flex-col items-center">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-orange-200 to-orange-100 mb-4 flex items-center justify-center overflow-hidden">
                <img src="https://i.pravatar.cc/150?img=12" alt="Sam" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-lg font-semibold">Sam Roberts</h3>
              <p className="text-sm text-gray-500 mb-4">Team Lead</p>
              <div className="flex gap-3">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M7 10l5 5 5-5z"/>
                  </svg>
                </div>
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                  </svg>
                </div>
                <div className="w-8 h-8 bg-pink-100 rounded-lg flex items-center justify-center text-pink-600">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                  </svg>
                </div>
              </div>
            </div>
          </Card>

          {/* Marketing Team Card */}
          <Card className="p-6 bg-white hover:shadow-lg transition-shadow cursor-pointer">
            <div>
              <h3 className="text-lg font-semibold mb-1">Marketing Team</h3>
              <p className="text-sm text-gray-500 mb-6">There is a meeting at 11 o'clock</p>
              <div className="flex -space-x-2 mb-4">
                {teamMembers.map((member, idx) => (
                  <Avatar key={idx} className="w-10 h-10 border-2 border-white">
                    <AvatarImage src={member.avatar} />
                    <AvatarFallback>{member.name[0]}</AvatarFallback>
                  </Avatar>
                ))}
                <div className="w-10 h-10 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center">
                  <span className="text-xs text-gray-600">+5</span>
                </div>
              </div>
            </div>
            <ChevronRight className="absolute top-6 right-6 text-gray-400" size={20} />
          </Card>

          {/* Design Team Card */}
          <Card className="p-6 bg-white hover:shadow-lg transition-shadow cursor-pointer">
            <div>
              <h3 className="text-lg font-semibold mb-1">Design Team</h3>
              <p className="text-sm text-gray-500 mb-6">There is a meeting at 11 o'clock</p>
              <div className="flex -space-x-2 mb-4">
                <Avatar className="w-10 h-10 border-2 border-white">
                  <AvatarImage src="https://i.pravatar.cc/150?img=8" />
                  <AvatarFallback>M</AvatarFallback>
                </Avatar>
                <Avatar className="w-10 h-10 border-2 border-white">
                  <AvatarImage src="https://i.pravatar.cc/150?img=9" />
                  <AvatarFallback>J</AvatarFallback>
                </Avatar>
                <Avatar className="w-10 h-10 border-2 border-white">
                  <AvatarImage src="https://i.pravatar.cc/150?img=10" />
                  <AvatarFallback>K</AvatarFallback>
                </Avatar>
                <div className="w-10 h-10 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center">
                  <span className="text-xs text-gray-600">+2</span>
                </div>
              </div>
            </div>
            <ChevronRight className="absolute top-6 right-6 text-gray-400" size={20} />
          </Card>
        </div>

        {/* Income & Expense Section */}
        <div className="grid grid-cols-2 gap-6 mb-8">
          {/* Income Section */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#14B8A6" strokeWidth="2">
                    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold">Income</h3>
                  <p className="text-sm text-gray-500">Yearly</p>
                </div>
              </div>
              <span className="text-sm text-blue-600 font-medium">📊 Compared to 2020 ↗</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Sales Card */}
              <Card className="p-6 bg-gradient-to-br from-amber-50 to-yellow-50 border-0">
                <h4 className="text-sm font-medium text-gray-700 mb-4">Sales</h4>
                <div className="mb-4">
                  <SalesChart />
                </div>
                <div className="flex items-center gap-2">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="#F59E0B" opacity="0.3"/>
                    <path d="M2 17L12 22L22 17" stroke="#F59E0B" strokeWidth="2"/>
                  </svg>
                  <span className="text-2xl font-bold">$34.00</span>
                </div>
                <p className="text-xs text-green-600 mt-1">+1.67% ↗</p>
                <p className="text-xs text-gray-500">Compared to ($34.00 last year)</p>
              </Card>

              {/* Campaigns Card */}
              <Card className="p-6 bg-gradient-to-br from-pink-50 to-rose-50 border-0">
                <h4 className="text-sm font-medium text-gray-700 mb-4">Campaigns</h4>
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-2">
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="#EC4899" opacity="0.3">
                      <path d="M20 5 L35 35 L5 35 Z"/>
                    </svg>
                    <div>
                      <p className="text-2xl font-bold">$3,265.72</p>
                      <p className="text-xs text-red-500">-14.60% ↘</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500">Compared to ($3,500.00 last year)</p>
                </div>

                <div className="mt-6 p-4 bg-purple-100 rounded-lg">
                  <h5 className="text-sm font-medium text-gray-700 mb-2">Coupons</h5>
                  <div className="flex items-center gap-2">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="#9333EA" opacity="0.4">
                      <rect x="2" y="8" width="20" height="8" rx="2"/>
                    </svg>
                    <span className="text-xl font-bold">$2,854.20</span>
                  </div>
                  <p className="text-xs text-green-600 mt-1">+18.40% ↗</p>
                  <p className="text-xs text-gray-500">Compared to ($2,800.00 last year)</p>
                </div>
              </Card>
            </div>
          </div>

          {/* Expense Section */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F97316" strokeWidth="2">
                    <path d="M12 8v13m0-13V6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 00-2 2zm0 0V5.5A2.5 2.5 0 009.5 3h-1A2.5 2.5 0 006 5.5V8"/>
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold">Expense</h3>
                  <p className="text-sm text-gray-500">Yearly</p>
                </div>
              </div>
              <span className="text-sm text-blue-600 font-medium">📊 Compared to 2020 ↗</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Tax Card */}
              <Card className="p-6 bg-gradient-to-br from-red-50 to-orange-50 border-0">
                <h4 className="text-sm font-medium text-gray-700 mb-4">Tax</h4>
                <div className="mb-4">
                  <TaxChart />
                </div>
                <div className="flex items-center gap-2">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="#EF4444" opacity="0.3">
                    <rect x="4" y="4" width="16" height="16" rx="2"/>
                  </svg>
                  <span className="text-2xl font-bold">$31.60</span>
                </div>
                <p className="text-xs text-red-600 mt-1">-7.06% ↘</p>
                <p className="text-xs text-gray-500">Compared to ($34.00 last year)</p>
              </Card>

              {/* Advertising Card */}
              <Card className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 border-0">
                <h4 className="text-sm font-medium text-gray-700 mb-4">Advertising</h4>
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-2">
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="#3B82F6" opacity="0.3">
                      <circle cx="20" cy="20" r="15"/>
                      <path d="M15 20 L20 15 L25 20" stroke="white" strokeWidth="2" fill="none"/>
                    </svg>
                    <div>
                      <p className="text-2xl font-bold">$2,865.43</p>
                      <p className="text-xs text-green-600">+15.60% ↗</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500">Compared to ($2,400.00 last year)</p>
                </div>

                <div className="mt-6 p-4 bg-teal-50 rounded-lg">
                  <h5 className="text-sm font-medium text-gray-700 mb-2">Other</h5>
                  <div className="flex items-center gap-2">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="#14B8A6" opacity="0.4">
                      <path d="M12 2L15 8L22 9L17 14L18 21L12 18L6 21L7 14L2 9L9 8L12 2Z"/>
                    </svg>
                    <span className="text-xl font-bold">$1,250.00</span>
                  </div>
                  <p className="text-xs text-red-600 mt-1">-10.86% ↘</p>
                  <p className="text-xs text-gray-500">Compared to ($1,800.00 last year)</p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;