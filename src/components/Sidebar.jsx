import { NavLink } from 'react-router-dom'
import { Home, MessageSquare, CreditCard, Target, Wallet, Sparkles, Heart } from 'lucide-react'

const navItems = [
  { path: '/dashboard', label: '首页', icon: Home, description: '总览与概览' },
  { path: '/ai-chat', label: 'AI聊天', icon: MessageSquare, description: '智能理财搭子', badge: true },
  { path: '/transactions', label: '消费记录', icon: CreditCard, description: '记录每一笔' },
  { path: '/savings', label: '攒钱目标', icon: Target, description: '梦想储蓄罐' },
]

function Sidebar() {
  return (
    <div className="hidden md:flex md:flex-col md:w-64 md:fixed md:inset-y-0 bg-white/90 backdrop-blur-2xl border-r border-white/60 shadow-2xl shadow-purple-100/30 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-violet-50/30 via-transparent to-purple-50/30 pointer-events-none" />
      
      <div className="flex-1 flex flex-col relative z-10">
        <div className="p-6 border-b border-gray-100/60">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500 via-purple-500 to-fuchsia-500 flex items-center justify-center shadow-lg shadow-purple-500/30 animate-pulse-glow">
              <Wallet className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-xl gradient-text">Budget Buddy</h1>
              <p className="text-xs text-gray-500">AI 智能理财搭子</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item, index) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-300 group relative overflow-hidden ${
                  isActive
                    ? 'bg-gradient-to-r from-violet-500 via-purple-500 to-blue-500 text-white shadow-lg shadow-purple-500/30'
                    : 'text-gray-600 hover:bg-gradient-to-r hover:from-violet-50 hover:to-purple-50 hover:text-violet-600'
                }`
              }
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {({ isActive }) => (
                <>
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-300 ${
                    isActive 
                      ? 'bg-white/20' 
                      : 'bg-gray-100 group-hover:bg-violet-100'
                  }`}>
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">{item.label}</span>
                      {item.badge && (
                        <span className="px-2 py-0.5 bg-white/20 rounded-full text-xs">
                          AI
                        </span>
                      )}
                    </div>
                    <p className={`text-xs mt-0.5 ${isActive ? 'text-white/80' : 'text-gray-400'}`}>
                      {item.description}
                    </p>
                  </div>
                  {item.path === '/ai-chat' && !isActive && (
                    <Sparkles className="w-4 h-4 text-violet-400 animate-pulse" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-100/60">
          <div className="ai-card rounded-2xl p-5 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-400 via-purple-400 to-fuchsia-400 flex items-center justify-center shadow-md">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm font-bold text-gray-800">理财小贴士</p>
                <p className="text-xs text-gray-500">每日陪伴</p>
              </div>
            </div>
            <p className="text-xs text-gray-600 leading-relaxed">
              记录每一笔消费，让AI帮你发现省钱机会 ✨
            </p>
          </div>
          
          <div className="mt-3 flex items-center justify-center gap-2 text-xs text-gray-400">
            <Sparkles className="w-3 h-3" />
            <span>Made with ❤️</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Sidebar
