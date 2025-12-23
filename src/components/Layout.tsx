import { Link, Outlet, useLocation } from 'react-router-dom';
import Breadcrumbs from './Breadcrumbs';

const navItems = [
  { text: 'Offices', path: '/' },
  { text: 'Bookings', path: '/bookings' },
  { text: 'Sites', path: '/sites' },
];

const Layout = () => {
  const location = useLocation();
  const isNavActive = (itemPath: string) => {
    if (itemPath === '/') {
      return (
        location.pathname === '/' ||
        location.pathname.startsWith('/offices')
      );
    }
    return location.pathname === itemPath;
  };

  return (
    <div className="min-h-screen w-screen flex bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md hidden md:flex flex-col">
        <div className="h-16 flex items-center justify-center border-b">
          <span className="font-bold text-lg text-blue-600">Office Admin</span>
        </div>
        <nav className="flex-1 px-4 py-6">
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.text}>
                <Link
                  to={item.path}
                  className={`block px-4 py-2 rounded transition ${
                    isNavActive(item.path)
                      ? 'bg-blue-100 text-blue-700 font-semibold'
                      : 'text-gray-700 hover:bg-blue-50'
                  }`}
                >
                  {item.text}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Topbar */}
        <header className="h-16 bg-white shadow flex items-center px-4 md:hidden">
          <span className="font-bold text-lg text-blue-600">Office Admin</span>
        </header>
        <main className="flex-1 p-4 md:p-8 w-full flex justify-center">
          <div className="w-full max-w-5xl">
            <Breadcrumbs />
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
