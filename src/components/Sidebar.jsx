// src/components/Sidebar.jsx
import { Link, useLocation } from 'react-router-dom';

const menuItems = [
    { name: 'Dashboard', path: '/' },
    { name: 'My Task', path: '/tasks' },
    { name: 'My Projects', path: '/projects' },
    { name: 'Calendar', path: '/calendar' },
    { name: 'Inbox', path: '/inbox' },
    { name: 'Settings', path: '/settings' },
];

export default function Sidebar() {
    const location = useLocation();

    return (
        <div className="w-64 h-screen bg-gray-800 text-white flex flex-col p-4 fixed">
            <h1 className="text-2xl font-bold mb-6">Task Manager</h1>
            {menuItems.map((item) => (
                <Link
                    key={item.path}
                    to={item.path}
                    className={`py-2 px-4 rounded hover:bg-gray-700 mb-1 ${location.pathname === item.path ? 'bg-gray-700' : ''
                        }`}
                >
                    {item.name}
                </Link>
            ))}
        </div>
    );
}
