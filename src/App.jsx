import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import AIChat from './pages/AIChat'
import Transactions from './pages/Transactions'
import Savings from './pages/Savings'

function App() {
  return (
    <Router>
      <div className="flex min-h-screen relative">
        <Sidebar />
        <main className="flex-1 ml-0 md:ml-64 p-8 relative z-10">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/ai-chat" element={<AIChat />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/savings" element={<Savings />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
