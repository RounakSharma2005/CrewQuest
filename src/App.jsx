
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'

import BottomNav from './components/BottomNav'

import Comeback from './pages/Comeback'
import Home from './pages/Home'
import Map from './pages/Map'
import Dares from './pages/Dares'
import Profile from './pages/Profile'
import CrewSetup from './pages/CrewSetup'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen">

        <header className="mx-auto flex max-w-md items-center justify-between px-6 pt-8 pb-8">

          <Link to="/" className="text-xl font-extrabold tracking-tight">
            CREW<span className="text-[#B7FF00]">QUEST</span>
          </Link>

          <Link
            to="/crew"
            className="rounded-full border border-[#B7FF00]/20 bg-[#B7FF00]/10 px-3 py-1 text-xs font-semibold text-[#B7FF00]"
          >
            YOUR CREW
          </Link>

        </header>

        <main className="mx-auto max-w-md px-6 pb-32">

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/map" element={<Map />} />
            <Route path="/dares" element={<Dares />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/comeback" element={<Comeback />} />

            <Route path="/crew" element={<CrewSetup />} />
            <Route path="/join/:inviteCode" element={<CrewSetup />} />
          </Routes>

        </main>

        <BottomNav />

      </div>
    </BrowserRouter>
  )
}

export default App
