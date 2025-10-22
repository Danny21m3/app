import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  ShoppingCart,
  FileText,
  Users,
  TrendingUp,
  Edit,
  LogIn,
  UserPlus,
  PlusCircle,
  BookOpen,
  ShoppingBag,
  Calendar,
  MessageSquare,
  FileQuestion,
  ChevronRight
} from 'lucide-react';

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    {
      section: 'Main',
      items: [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/', active: true },
        { icon: ShoppingCart, label: 'Products', path: '/products', active: true },
        { icon: FileText, label: 'Summary', path: '#', active: false },
      ]
    },
    {
      section: 'Pages',
      items: [
        { icon: Users, label: 'Single Pages', path: '#', expandable: true },
        { icon: TrendingUp, label: 'List Pages', path: '#', expandable: true },
        { icon: Edit, label: 'Grid Pages', path: '#', expandable: true },
        { icon: Edit, label: 'Edit Pages', path: '#', expandable: true },
      ]
    },
    {
      section: 'Apps',
      items: [
        { icon: LogIn, label: 'Auth Pages', path: '#', expandable: true },
        { icon: BookOpen, label: 'Knowledge', path: '#', expandable: true },
        { icon: ShoppingBag, label: 'Sales', path: '#', expandable: true },
        { icon: Calendar, label: 'Appointment', path: '#', expandable: true },
        { icon: MessageSquare, label: 'Chat', path: '#', expandable: true },
        { icon: FileQuestion, label: 'Documentation', path: '#', expandable: true },
      ]
    }
  ];

  const handleNavigation = (item) => {
    if (item.active && item.path !== '#') {
      navigate(item.path);
    }
  };

  return (
    <div className="w-64 bg-gray-900 text-white h-screen overflow-y-auto flex flex-col">
      {/* Logo */}
      <div className="p-6 flex items-center gap-3 border-b border-gray-800">
        <div className="w-8 h-8 bg-gradient-to-br from-teal-400 to-teal-600 rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-lg">F</span>
        </div>
        <span className="text-xl font-bold">facit</span>
        <span className="ml-auto text-gray-400 text-sm">IK</span>
      </div>

      {/* Menu */}
      <div className="flex-1 py-4">
        {menuItems.map((section, idx) => (
          <div key={idx} className="mb-6">
            <p className="px-6 text-xs text-gray-500 uppercase tracking-wider mb-3">
              {section.section}
            </p>
            {section.items.map((item, itemIdx) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <button
                  key={itemIdx}
                  onClick={() => handleNavigation(item)}
                  disabled={!item.active}
                  className={`w-full px-6 py-3 flex items-center gap-3 transition-colors relative group ${
                    isActive
                      ? 'bg-gray-800 text-white'
                      : item.active
                      ? 'text-gray-300 hover:bg-gray-800 hover:text-white cursor-pointer'
                      : 'text-gray-600 cursor-not-allowed'
                  }`}
                >
                  {isActive && (
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-teal-500"></div>
                  )}
                  <Icon size={18} />
                  <span className="text-sm flex-1 text-left">{item.label}</span>
                  {item.expandable && (
                    <ChevronRight size={16} className="text-gray-500" />
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* User Profile */}
      <div className="p-6 border-t border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-teal-600 overflow-hidden">
            <img
              src="https://i.pravatar.cc/150?img=68"
              alt="John Doe"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium">John Doe</p>
            <p className="text-xs text-gray-500">Admin</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;