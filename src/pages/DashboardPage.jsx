import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { ShoppingBag, User, ShoppingCart } from 'lucide-react';

export default function DashboardPage() {
  const { user, sessionTimeLeft } = useAuth();

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      <div className="bg-white shadow rounded-lg p-6">
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back, {user?.name}!
        </h1>
        <p className="mt-2 text-gray-600">
          You are currently logged in. Your session will expire in{' '}
          <span className="font-mono font-bold text-indigo-600">
            {formatTime(sessionTimeLeft)}
          </span>
          .
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <Link
          to="/products"
          className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow p-6 flex flex-col items-center text-center group"
        >
          <div className="p-3 bg-indigo-100 rounded-full group-hover:bg-indigo-200 transition-colors">
            <ShoppingBag className="h-8 w-8 text-indigo-600" />
          </div>
          <h3 className="mt-4 text-lg font-medium text-gray-900">Browse Products</h3>
          <p className="mt-2 text-sm text-gray-500">
            Explore our collection of high-quality items.
          </p>
        </Link>

        <Link
          to="/cart"
          className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow p-6 flex flex-col items-center text-center group"
        >
          <div className="p-3 bg-green-100 rounded-full group-hover:bg-green-200 transition-colors">
            <ShoppingCart className="h-8 w-8 text-green-600" />
          </div>
          <h3 className="mt-4 text-lg font-medium text-gray-900">View Cart</h3>
          <p className="mt-2 text-sm text-gray-500">
            Check out your selected items and proceed to purchase.
          </p>
        </Link>

        <Link
          to="/profile"
          className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow p-6 flex flex-col items-center text-center group"
        >
          <div className="p-3 bg-purple-100 rounded-full group-hover:bg-purple-200 transition-colors">
            <User className="h-8 w-8 text-purple-600" />
          </div>
          <h3 className="mt-4 text-lg font-medium text-gray-900">Manage Profile</h3>
          <p className="mt-2 text-sm text-gray-500">
            Update your personal information and account settings.
          </p>
        </Link>
      </div>
    </div>
  );
}
