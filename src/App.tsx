import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Home from './pages/Home'
import About from './pages/About'
import Skills from './pages/Skills'
import Portfolio from './pages/Portfolio'
import Contact from './pages/Contact'
import AdminLogin from './pages/admin/AdminLogin'
import AdminInbox from './pages/admin/AdminInbox'

function PortfolioLayout() {
  return (
    <div className="app-shell">
      <aside className="app-left">
        <Sidebar />
      </aside>
      <main className="app-right" data-bs-theme="dark">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin/inbox" element={<AdminInbox />} />
      <Route path="*" element={<PortfolioLayout />} />
    </Routes>
  )
}
