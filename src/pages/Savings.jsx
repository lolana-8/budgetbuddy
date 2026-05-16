import { useState, useEffect } from 'react'
import { Plus, Target, Sparkles, Trash2, Heart, TrendingUp, Calendar, Flame, Clock, CheckCircle2 } from 'lucide-react'

const initialGoals = [
  {
    id: 1,
    name: '重庆旅行基金',
    icon: '🏮',
    target: 4500,
    current: 2850,
    color: 'from-rose-400 to-pink-500',
    startDate: '2024-12-25',
    weeklySavings: [
      { week: '第1周', amount: 150, date: '12月25日', balance: 150, note: '第一天开始攒钱' },
      { week: '第2周', amount: 200, date: '1月1日', balance: 350, note: '元旦红包加存' },
      { week: '第3周', amount: 180, date: '1月8日', balance: 530, note: '正常储蓄' },
      { week: '第4周', amount: 220, date: '1月15日', balance: 750, note: '兼职收入追加' },
      { week: '第5周', amount: 200, date: '1月22日', balance: 950, note: '省了奶茶钱' },
      { week: '第6周', amount: 310, date: '1月29日', balance: 1260, note: '期末奖学金' },
      { week: '第7周', amount: 250, date: '2月5日', balance: 1510, note: '春节红包' },
      { week: '第8周', amount: 190, date: '2月12日', balance: 1700, note: '开学第一周' },
      { week: '第9周', amount: 280, date: '2月19日', balance: 1980, note: '家教收入' },
      { week: '第10周', amount: 320, date: '2月26日', balance: 2300, note: '生活费结余' },
      { week: '第11周', amount: 280, date: '3月4日', balance: 2580, note: '继续努力' },
      { week: '第12周', amount: 270, date: '3月11日', balance: 2850, note: '突破2800！' },
    ],
    encouragementHistory: [
      { date: '12月25日', message: '开启重庆之旅的第一步！本周存了150元，继续加油~', emoji: '🌱', type: 'start' },
      { date: '1月1日', message: '第二周存了200元！比上周多存50元，进步明显！', emoji: '🚀', type: 'progress' },
      { date: '1月8日', message: '第三周存了180元，累计530元啦！已经完成12%~', emoji: '💪', type: 'progress' },
      { date: '1月15日', message: '第四周存了220元！总进度17%，离重庆火锅又近一步！', emoji: '🔥', type: 'excited' },
      { date: '1月22日', message: '第五周存了200元！继续保持这个节奏~', emoji: '✨', type: 'encourage' },
      { date: '1月29日', message: '第六周存了310元！创下单周最高纪录！太棒了！', emoji: '🎉', type: 'achievement' },
      { date: '2月5日', message: '春节快乐！第七周存了250元，累计1510元！', emoji: '🧧', type: 'special' },
      { date: '2月12日', message: '开学啦！第八周存了190元，稳扎稳打~', emoji: '📚', type: 'encourage' },
      { date: '2月19日', message: '第九周存了280元！家教收入给力！', emoji: '💼', type: 'progress' },
      { date: '2月26日', message: '第十周存了320元！突破2000大关！', emoji: '🏆', type: 'milestone' },
      { date: '3月4日', message: '第十一周存了280元！继续保持，重庆在等你！', emoji: '❤️', type: 'encourage' },
      { date: '3月11日', message: '第十二周存了270元！累计2850元，完成63%！', emoji: '⭐', type: 'milestone' },
    ],
    achievements: [
      { id: 1, name: '初出茅庐', icon: '🌱', date: '12月25日', description: '开启第一个攒钱目标' },
      { id: 2, name: '每周坚持', icon: '🔥', date: '1月29日', description: '连续6周储蓄打卡' },
      { id: 3, name: '千元突破', icon: '💯', date: '1月29日', description: '累计储蓄突破1000元' },
      { id: 4, name: '春节红包', icon: '🧧', date: '2月5日', description: '春节期间坚持储蓄' },
      { id: 5, name: '兼职达人', icon: '💼', date: '2月19日', description: '用兼职收入攒钱' },
      { id: 6, name: '两千里程碑', icon: '🏆', date: '2月26日', description: '累计储蓄突破2000元' },
      { id: 7, name: '半程冠军', icon: '⭐', date: '3月11日', description: '完成目标60%' },
    ]
  },
]

const goalIcons = ['✈️', '📱', '🎮', '👟', '🎓', '🏠', '🚗', '💎', '🎨', '🎵', '📚', '🏖️', '🏮', '🎸', '📷']

function Savings() {
  const [goals, setGoals] = useState(() => {
    const saved = localStorage.getItem('budgetBuddy_goals')
    let shouldUseInitial = false
    
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        if (parsed && Array.isArray(parsed)) {
          const validGoals = parsed.filter(goal => goal && goal.name && goal.target)
          if (validGoals.length > 0) {
            return validGoals.map(goal => ({
              ...goal,
              id: goal.id || Date.now(),
              current: goal.current || 0,
              icon: goal.icon || '✈️',
              color: goal.color || 'from-blue-400 to-indigo-500',
              startDate: goal.startDate || new Date().toISOString().split('T')[0],
              weeklySavings: goal.weeklySavings || [],
              encouragementHistory: goal.encouragementHistory || [],
              achievements: goal.achievements || [],
            }))
          } else {
            shouldUseInitial = true
          }
        } else {
          shouldUseInitial = true
        }
      } catch (e) {
        console.error('Failed to parse goals:', e)
        shouldUseInitial = true
      }
    } else {
      shouldUseInitial = true
    }
    
    if (shouldUseInitial) {
      localStorage.setItem('budgetBuddy_goals', JSON.stringify(initialGoals))
      return initialGoals
    }
    
    return initialGoals
  })
  const [showModal, setShowModal] = useState(false)
  const [newGoal, setNewGoal] = useState({
    name: '',
    target: '',
    icon: '✈️',
    color: 'from-blue-400 to-indigo-500',
  })

  useEffect(() => {
    localStorage.setItem('budgetBuddy_goals', JSON.stringify(goals))
  }, [goals])

  const handleAddGoal = () => {
    if (!newGoal.name || !newGoal.target) return

    const goal = {
      id: Date.now(),
      name: newGoal.name,
      target: parseFloat(newGoal.target),
      current: 0,
      icon: newGoal.icon,
      color: newGoal.color,
      startDate: new Date().toISOString().split('T')[0],
      weeklySavings: [],
      encouragementHistory: [],
      achievements: [],
    }

    setGoals([goal, ...goals])
    setShowModal(false)
    setNewGoal({
      name: '',
      target: '',
      icon: '✈️',
      color: 'from-blue-400 to-indigo-500',
    })
  }

  const handleDeleteGoal = (id) => {
    setGoals(goals.filter(g => g.id !== id))
  }

  const handleAddToGoal = (id, amount) => {
    setGoals(goals.map(goal => {
      if (goal.id === id) {
        return {
          ...goal,
          current: Math.min(goal.current + amount, goal.target),
        }
      }
      return goal
    }))
  }

  const calculateGoalMetrics = (goal) => {
    const progress = Math.min((goal.current / goal.target) * 100, 100)
    const remaining = goal.target - goal.current
    const weeksLeft = Math.ceil(remaining / 200)
    const weeklySavingsTotal = goal.weeklySavings?.reduce((sum, week) => sum + week.amount, 0) || 0
    const avgWeekly = goal.weeklySavings?.length > 0 
      ? (weeklySavingsTotal / goal.weeklySavings.length).toFixed(0) 
      : 0
    const completionDate = new Date()
    completionDate.setDate(completionDate.getDate() + weeksLeft * 7)

    return {
      progress,
      remaining,
      weeksLeft,
      avgWeekly,
      completionDate: completionDate.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' }),
    }
  }

  const colorOptions = [
    { value: 'from-blue-400 to-indigo-500', name: '蓝色' },
    { value: 'from-violet-400 to-purple-500', name: '紫色' },
    { value: 'from-pink-400 to-rose-500', name: '粉色' },
    { value: 'from-emerald-400 to-teal-500', name: '绿色' },
    { value: 'from-amber-400 to-orange-500', name: '橙色' },
    { value: 'from-rose-400 to-pink-500', name: '红色' },
  ]

  const getLatestEncouragement = (goal) => {
    if (!goal.encouragementHistory || goal.encouragementHistory.length === 0) {
      return { emoji: '💫', message: '开始你的攒钱之旅吧！', type: 'new' }
    }
    const latest = goal.encouragementHistory[goal.encouragementHistory.length - 1]
    return { emoji: latest.emoji, message: latest.message, type: 'encouraging' }
  }

  return (
    <div className="space-y-8 relative z-10">
      <div className="flex items-center justify-between animate-fadeInDown">
        <div>
          <h1 className="text-4xl font-bold gradient-text mb-2">攒钱目标</h1>
          <p className="text-gray-500 text-lg">设定目标，一步步实现它！✨</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="btn-primary px-6 py-3.5 rounded-2xl flex items-center gap-2 text-lg"
        >
          <Plus className="w-5 h-5" />
          新建目标
        </button>
      </div>

      {goals.length === 0 ? (
        <div className="ai-card rounded-3xl p-16 text-center animate-fadeInUp">
          <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-violet-100 to-purple-100 flex items-center justify-center">
            <Target className="w-10 h-10 text-violet-400" />
          </div>
          <p className="text-gray-400 text-xl mb-2">还没有目标</p>
          <p className="text-gray-400 mb-6">快去创建一个吧！</p>
          <button
            onClick={() => setShowModal(true)}
            className="btn-primary px-8 py-3 rounded-2xl"
          >
            创建第一个目标
          </button>
        </div>
      ) : (
        goals.map((goal, goalIndex) => {
          const metrics = calculateGoalMetrics(goal)
          const latestEncouragement = getLatestEncouragement(goal)
          const hasHistory = goal.weeklySavings && goal.weeklySavings.length > 0
          const maxSavings = hasHistory ? Math.max(...goal.weeklySavings.map(s => s.balance)) : 100

          return (
            <div key={goal.id} className="space-y-6">
              {hasHistory && (
                <div className="ai-card rounded-3xl p-6 animate-fadeInUp" style={{ animationDelay: `${goalIndex * 100 + 100}ms` }}>
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${goal.color} flex items-center justify-center`}>
                        <TrendingUp className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-800">{goal.name} · 储蓄趋势</h3>
                        <p className="text-sm text-gray-500">已坚持 {goal.weeklySavings.length} 周</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteGoal(goal.id)}
                      className="p-2.5 hover:bg-rose-50 rounded-xl text-gray-400 hover:text-rose-500 transition-all duration-300 hover:scale-110"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-end gap-2 h-48 mb-4">
                    {goal.weeklySavings.map((item, index) => {
                      const heightPercent = (item.balance / maxSavings) * 100
                      const isLast = index === goal.weeklySavings.length - 1
                      return (
                        <div key={item.week} className="flex-1 flex flex-col items-center gap-2">
                          <div className="w-full flex flex-col items-center justify-end h-36">
                            <div 
                              className={`w-full rounded-t-xl transition-all duration-500 ${
                                isLast 
                                  ? 'bg-gradient-to-t from-rose-400 to-pink-400' 
                                  : 'bg-gradient-to-t from-violet-300 to-purple-300'
                              }`}
                              style={{ 
                                height: `${heightPercent}%`,
                                animationDelay: `${index * 100}ms`
                              }}
                            />
                          </div>
                          <div className="text-center">
                            <p className="text-xs text-gray-400 font-medium">{item.date}</p>
                            <p className={`text-sm font-bold ${isLast ? 'text-rose-500' : 'text-gray-600'}`}>
                              ¥{item.balance}
                            </p>
                          </div>
                        </div>
                      )
                    })}
                  </div>

                  <div className="grid grid-cols-4 gap-3 mt-6 pt-5 border-t border-gray-100">
                    <div className="text-center p-3 bg-gradient-to-br from-rose-50 to-pink-50/50 rounded-2xl">
                      <p className="text-2xl font-bold text-rose-500">¥{goal.current}</p>
                      <p className="text-xs text-gray-500 mt-1">已攒金额</p>
                    </div>
                    <div className="text-center p-3 bg-gradient-to-br from-violet-50 to-purple-50/50 rounded-2xl">
                      <p className="text-2xl font-bold text-violet-500">{goal.weeklySavings.length}周</p>
                      <p className="text-xs text-gray-500 mt-1">持续时间</p>
                    </div>
                    <div className="text-center p-3 bg-gradient-to-br from-amber-50 to-orange-50/50 rounded-2xl">
                      <p className="text-2xl font-bold text-amber-500">¥{metrics.avgWeekly}</p>
                      <p className="text-xs text-gray-500 mt-1">周均储蓄</p>
                    </div>
                    <div className="text-center p-3 bg-gradient-to-br from-emerald-50 to-teal-50/50 rounded-2xl">
                      <p className="text-2xl font-bold text-emerald-500">¥{metrics.remaining}</p>
                      <p className="text-xs text-gray-500 mt-1">距离目标</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="ai-card ai-card-hover rounded-3xl p-7 animate-fadeInUp" style={{ animationDelay: `${goalIndex * 100 + 200}ms` }}>
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${goal.color} flex items-center justify-center`}>
                      <Target className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800">目标详情</h3>
                      <p className="text-sm text-gray-500">{goal.name}</p>
                    </div>
                  </div>

                  <div className="text-center mb-6">
                    <div className={`w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${goal.color} flex items-center justify-center shadow-lg`} style={{ opacity: 0.15 }}>
                      <span className="text-5xl">{goal.icon}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">{goal.name}</h3>
                    <div className="flex items-baseline justify-center gap-2">
                      <span className="text-5xl font-bold gradient-text">¥{goal.current}</span>
                      <span className="text-gray-400 text-xl">/ ¥{goal.target}</span>
                    </div>
                  </div>

                  <div className="progress-bar mb-3">
                    <div
                      className={`h-full bg-gradient-to-r ${goal.color} rounded-full transition-all duration-700`}
                      style={{ width: `${metrics.progress}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-sm text-gray-500 mb-6">
                    <span>{metrics.progress.toFixed(0)}% 已完成</span>
                    <span>还差 ¥{metrics.remaining}</span>
                  </div>

                  <div className="bg-gradient-to-br from-rose-50 to-pink-50/50 rounded-2xl p-4 mb-6">
                    <div className="flex items-start gap-3">
                      <span className="text-3xl">{latestEncouragement.emoji}</span>
                      <div>
                        <p className="text-sm font-semibold text-rose-600 mb-1">AI鼓励</p>
                        <p className="text-gray-700 leading-relaxed">{latestEncouragement.message}</p>
                      </div>
                    </div>
                  </div>

                  {metrics.progress < 100 && (
                    <div className="flex gap-2">
                      {[50, 100, 200].map((amount) => (
                        <button
                          key={amount}
                          onClick={() => handleAddToGoal(goal.id, amount)}
                          className={`flex-1 py-3 rounded-xl text-sm font-semibold transition-all duration-300 bg-gradient-to-r ${goal.color} text-white hover:shadow-lg hover:scale-105`}
                        >
                          +¥{amount}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="ai-card ai-card-hover rounded-3xl p-7 animate-fadeInUp" style={{ animationDelay: `${goalIndex * 100 + 300}ms` }}>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-400 to-purple-500 flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800">储蓄记录</h3>
                      <p className="text-sm text-gray-500">每周攒钱轨迹</p>
                    </div>
                  </div>

                  {hasHistory ? (
                    <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
                      {goal.weeklySavings.slice().reverse().map((record, index) => (
                        <div 
                          key={record.week}
                          className="flex items-center gap-4 p-4 bg-gradient-to-br from-gray-50 to-white rounded-2xl hover:shadow-md transition-all duration-300"
                        >
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-100 to-purple-100 flex items-center justify-center">
                            <span className="text-lg font-bold text-violet-600">{record.week.replace('第', '').replace('周', '')}</span>
                          </div>
                          <div className="flex-1">
                            <p className="font-semibold text-gray-800">+¥{record.amount}</p>
                            <p className="text-sm text-gray-400">{record.date}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-bold text-violet-600">¥{record.balance}</p>
                            <p className="text-xs text-gray-400">累计</p>
                          </div>
                          {index === 0 && (
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center">
                              <Flame className="w-4 h-4 text-white" />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                      <p className="text-gray-400">还没有储蓄记录</p>
                      <p className="text-sm text-gray-400">点击下方按钮开始攒钱吧！</p>
                    </div>
                  )}
                </div>
              </div>

              {goal.encouragementHistory && goal.encouragementHistory.length > 0 && (
                <div className="ai-card rounded-3xl p-6 animate-fadeInUp" style={{ animationDelay: `${goalIndex * 100 + 400}ms` }}>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800">AI鼓励语录</h3>
                      <p className="text-sm text-gray-500">这一路走来的温暖瞬间</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {goal.encouragementHistory.slice().reverse().map((record, index) => (
                      <div 
                        key={record.date}
                        className={`p-5 rounded-2xl transition-all duration-300 hover:shadow-md hover:-translate-y-1 ${
                          index === 0 
                            ? 'bg-gradient-to-br from-amber-50 to-orange-50/50 border-2 border-amber-200' 
                            : 'bg-gradient-to-br from-violet-50 to-purple-50/50 border-2 border-violet-100'
                        }`}
                      >
                        <div className="flex items-start gap-3 mb-3">
                          <span className="text-3xl">{record.emoji}</span>
                          <div className="flex-1">
                            <p className="text-sm font-semibold text-gray-700">{record.date}</p>
                            {index === 0 && (
                              <span className="inline-block px-2 py-0.5 bg-amber-100 text-amber-600 text-xs rounded-full mt-1">
                                最新
                              </span>
                            )}
                          </div>
                        </div>
                        <p className="text-gray-600 text-sm leading-relaxed">{record.message}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="ai-card rounded-3xl p-6 animate-fadeInUp" style={{ animationDelay: `${goalIndex * 100 + 500}ms` }}>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">目标预测</h3>
                    <p className="text-sm text-gray-500">按当前节奏预计完成时间</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-5 bg-gradient-to-br from-rose-50 to-pink-50/50 rounded-2xl">
                    <div className="flex items-center gap-3 mb-3">
                      <Clock className="w-5 h-5 text-rose-500" />
                      <span className="font-semibold text-gray-700">预计完成</span>
                    </div>
                    <p className="text-2xl font-bold text-rose-500">{metrics.completionDate}</p>
                    <p className="text-sm text-gray-500 mt-1">约 {metrics.weeksLeft} 周后</p>
                  </div>

                  <div className="p-5 bg-gradient-to-br from-violet-50 to-purple-50/50 rounded-2xl">
                    <div className="flex items-center gap-3 mb-3">
                      <TrendingUp className="w-5 h-5 text-violet-500" />
                      <span className="font-semibold text-gray-700">周均储蓄</span>
                    </div>
                    <p className="text-2xl font-bold text-violet-500">¥{metrics.avgWeekly}</p>
                    <p className="text-sm text-gray-500 mt-1">按当前平均计算</p>
                  </div>

                  <div className="p-5 bg-gradient-to-br from-amber-50 to-orange-50/50 rounded-2xl">
                    <div className="flex items-center gap-3 mb-3">
                      <Target className="w-5 h-5 text-amber-500" />
                      <span className="font-semibold text-gray-700">完成进度</span>
                    </div>
                    <p className="text-2xl font-bold text-amber-500">{metrics.progress.toFixed(0)}%</p>
                    <p className="text-sm text-gray-500 mt-1">还差 ¥{metrics.remaining}</p>
                  </div>
                </div>
              </div>

              {goal.achievements && goal.achievements.length > 0 && (
                <div className="ai-card rounded-3xl p-6 animate-fadeInUp" style={{ animationDelay: `${goalIndex * 100 + 600}ms` }}>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800">获得成就</h3>
                      <p className="text-sm text-gray-500">这一路的里程碑</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
                    {goal.achievements.map((achievement) => (
                      <div 
                        key={achievement.id}
                        className="text-center p-3 bg-gradient-to-br from-yellow-50 to-amber-50/50 rounded-2xl border-2 border-yellow-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                      >
                        <div className="w-12 h-12 mx-auto mb-2 rounded-xl bg-gradient-to-br from-yellow-100 to-amber-100 flex items-center justify-center">
                          <span className="text-2xl">{achievement.icon}</span>
                        </div>
                        <p className="text-xs font-semibold text-gray-700 mb-1">{achievement.name}</p>
                        <p className="text-xs text-gray-400">{achievement.date}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )
        })
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn p-4">
          <div className="ai-card rounded-3xl p-8 w-full max-w-md animate-scale-in">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-400 to-purple-500 flex items-center justify-center">
                <Target className="w-5 h-5 text-white" />
              </div>
              新建目标
            </h2>

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">目标名称</label>
                <input
                  type="text"
                  value={newGoal.name}
                  onChange={(e) => setNewGoal({ ...newGoal, name: e.target.value })}
                  className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:border-violet-400 focus:ring-4 focus:ring-violet-100 outline-none transition-all text-gray-700"
                  placeholder="比如：旅行基金"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">目标金额</label>
                <input
                  type="number"
                  value={newGoal.target}
                  onChange={(e) => setNewGoal({ ...newGoal, target: e.target.value })}
                  className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:border-violet-400 focus:ring-4 focus:ring-violet-100 outline-none transition-all text-gray-700"
                  placeholder="5000"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">图标</label>
                <div className="flex flex-wrap gap-2">
                  {goalIcons.map((icon) => (
                    <button
                      key={icon}
                      onClick={() => setNewGoal({ ...newGoal, icon })}
                      className={`w-12 h-12 rounded-xl text-2xl flex items-center justify-center transition-all duration-300 ${
                        newGoal.icon === icon
                          ? 'bg-gradient-to-br from-violet-100 to-purple-100 ring-2 ring-violet-500 scale-110'
                          : 'bg-gray-100 hover:bg-gray-200 hover:scale-105'
                      }`}
                    >
                      {icon}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">颜色</label>
                <div className="flex flex-wrap gap-2">
                  {colorOptions.map((color) => (
                    <button
                      key={color.value}
                      onClick={() => setNewGoal({ ...newGoal, color: color.value })}
                      className={`w-14 h-11 rounded-xl bg-gradient-to-r ${color.value} transition-all duration-300 ${
                        newGoal.color === color.value
                          ? 'ring-2 ring-gray-800 ring-offset-2 scale-110'
                          : 'hover:opacity-80 hover:scale-105'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-3.5 rounded-xl text-base border-2 border-gray-200 text-gray-600 hover:bg-gray-50 transition-all"
                >
                  取消
                </button>
                <button
                  onClick={handleAddGoal}
                  className="flex-1 btn-primary py-3.5 rounded-xl text-base"
                >
                  创建目标
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Savings