
import { NavLink } from 'react-router-dom'
import { House, Map, Swords, UserRound } from 'lucide-react'

const navigation = [
  { label: 'Home', path: '/', icon: House },
  { label: 'Map', path: '/map', icon: Map },
  { label: 'Dares', path: '/dares', icon: Swords },
  { label: 'Profile', path: '/profile', icon: UserRound },
]

function BottomNav() {
  return (
    <nav className="fixed bottom-5 left-1/2 z-50 w-[calc(100%-32px)] max-w-md -translate-x-1/2 rounded-2xl border border-white/10 bg-[#101A10]/90 px-3 py-3 shadow-2xl backdrop-blur-xl">
      <div className="flex items-center justify-around">

        {navigation.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `flex min-w-0 flex-col items-center gap-1 px-3 py-1 transition ${
                  isActive
                    ? 'text-[#B7FF00]'
                    : 'text-[#A4AEA5]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    size={21}
                    strokeWidth={isActive ? 2.5 : 1.8}
                  />

                  <span className="text-[10px] font-semibold">
                    {item.label}
                  </span>
                </>
              )}
            </NavLink>
          )
        })}

      </div>
    </nav>
  )
}

export default BottomNav
