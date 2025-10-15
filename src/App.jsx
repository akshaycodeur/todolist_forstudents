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
import Test from './pages/test';


function App() {
  return (
    <Router>
      <div className="flex w-screen overflow-x-hidden">
        <Sidebar />
        <div className="p-6 w-full ml-64">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/tasks" element={<MyTask />} />
            <Route path="/add-task" element={<AddTask />} />
            <Route path="/projects" element={<MyProjects />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="/inbox" element={<Inbox />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/edit-task/:id" element={<EditTask />} />
            <Route path="/test" element={<Test />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
