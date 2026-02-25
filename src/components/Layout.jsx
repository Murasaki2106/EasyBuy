import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Package, LayoutDashboard } from 'lucide-react';
import { clsx } from 'clsx';

export default function Layout() {
  const { user, logout, sessionTimeLeft } = useAuth();
  const { itemCount } = useCart();
  const location = useLocation();

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const navItems = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/products', label: 'Products', icon: Package },
    { href: '/cart', label: 'Cart', icon: ShoppingCart, badge: itemCount },
    { href: '/profile', label: 'Profile', icon: User },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex">
              <div className="flex-shrink-0 flex items-center">
                <span className="text-xl font-bold text-indigo-600">ShopAuth</span>
              </div>
              <nav className="hidden sm:ml-6 sm:flex sm:space-x-8">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      to={item.href}
                      className={clsx(
                        isActive
                          ? 'border-indigo-500 text-gray-900'
                          : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700',
                        'inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium relative'
                      )}
                    >
                      <Icon className="w-4 h-4 mr-2" />
                      {item.label}
                      {item.badge !== undefined && item.badge > 0 && (
                        <span className="ml-2 bg-indigo-100 text-indigo-600 text-xs font-semibold px-2 py-0.5 rounded-full">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </nav>
            </div>
            <div className="flex items-center">
              <div className="hidden sm:flex sm:items-center sm:ml-6">
                <div className="text-sm text-gray-500 mr-4">
                  Session: <span className={clsx(sessionTimeLeft < 60 ? 'text-red-600 font-bold' : 'text-gray-700')}>{formatTime(sessionTimeLeft)}</span>
                </div>
                <div className="text-sm font-medium text-gray-700 mr-4">
                  {user?.name}
                </div>
                <button
                  onClick={logout}
                  className="p-2 rounded-full text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  <span className="sr-only">Log out</span>
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Mobile menu */}
        <div className="sm:hidden border-t border-gray-200">
             <div className="flex justify-between items-center px-4 py-2 bg-gray-50">
                <div className="text-xs text-gray-500">
                  Session: <span className={clsx(sessionTimeLeft < 60 ? 'text-red-600 font-bold' : 'text-gray-700')}>{formatTime(sessionTimeLeft)}</span>
                </div>
                <button onClick={logout} className="text-gray-500 hover:text-gray-700">
                    <LogOut className="h-4 w-4" />
                </button>
             </div>
             <div className="grid grid-cols-4 gap-1 p-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      to={item.href}
                      className={clsx(
                        isActive ? 'bg-indigo-50 text-indigo-600' : 'text-gray-500 hover:bg-gray-50',
                        'flex flex-col items-center justify-center p-2 rounded-md text-xs font-medium'
                      )}
                    >
                      <div className="relative">
                        <Icon className="h-5 w-5 mb-1" />
                        {item.badge !== undefined && item.badge > 0 && (
                            <span className="absolute -top-2 -right-2 bg-indigo-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[16px] text-center">
                            {item.badge}
                            </span>
                        )}
                      </div>
                      {item.label}
                    </Link>
                  );
                })}
             </div>
        </div>
      </header>
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
    </div>
  );
}
