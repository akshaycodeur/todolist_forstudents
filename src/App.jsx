// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';

import Dashboard from './pages/Dashboard';
import MyTask from './pages/MyTask';
import MyProjects from './pages/MyProjects';
import Calendar from './pages/Calendar';
import Inbox from './pages/Inbox';
import AddTask from './pages/AddTask';
import Settings from './pages/Settings';
import EditTask from './pages/EditTask';


function App() {
  return (
    <Router>
      <div className="flex">
        <Sidebar />
        <div className="ml-64 p-6 w-full">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/tasks" element={<MyTask />} />
            <Route path="/add-task" element={<AddTask />} />
            <Route path="/projects" element={<MyProjects />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="/inbox" element={<Inbox />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/edit-task/:id" element={<EditTask />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
