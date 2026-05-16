import { useNavigate } from 'react-router-dom'
import { Plus, MessageSquare, Target, FileText, TrendingUp, Sparkles, ArrowRight, Coffee, Utensils, ShoppingBag, Film, ArrowDown, ArrowUp, Calendar, Activity } from 'lucide-react'

const budget = {
  total: 3000,
  spent: 2185,
  remaining: 815,
  percentage: 72.83,
}

const weeklyTrend = [
  { day: '周一', expense: 320, color: 'bg-rose-400' },
  { day: '周二', expense: 280, color: 'bg-rose-400' },
  { day: '周三', expense: 450, color: 'bg-rose-500' },
  { day: '周四', expense: 380, color: 'bg-rose-400' },
  { day: '周五', expense: 520, color: 'bg-rose-600' },
  { day: '周六', expense: 680, color: 'bg-rose-600' },
  { day: '周日', expense: 285, color: 'bg-rose-400' },
]

const maxDayExpense = Math.max(...weeklyTrend.map(d => d.expense))

const recentTransactions = [
  { id: 1, description: '喜茶·多肉葡萄', amount: 18, category: 'drink', icon: Coffee, date: '今天' },
  { id: 2, description: '美团外卖·黄焖鸡', amount: 26, category: 'food', icon: Utensils, date: '今天' },
  { id: 3, description: '淘宝·卫衣', amount: 168, category: 'shopping', icon: ShoppingBag, date: '昨天' },
  { id: 4, description: '电影票·年会', amount: 45, category: 'entertainment', icon: Film, date: '昨天' },
  { id: 5, description: '星巴克·拿铁', amount: 32, category: 'drink', icon: Coffee, date: '昨天' },
]

const categoryStats = [
  { name: '餐饮', amount: 890, percentage: 41, color: 'from-orange-400 to-amber-500', icon: Utensils },
  { name: '饮品', amount: 356, percentage: 16, color: 'from-pink-400 to-rose-500', icon: Coffee },
  { name: '购物', amount: 420, percentage: 19, color: 'from-violet-400 to-purple-500', icon: ShoppingBag },
  { name: '娱乐', amount: 289, percentage: 13, color: 'from-blue-400 to-indigo-500', icon: Film },
  { name: '其他', amount: 230, percentage: 11, color: 'from-gray-400 to-slate-500', icon: Activity },
]

const aiReminders = [
  {
    id: 1,
    icon: '🧋',
    title: '奶茶消费预警',
    message: '本周已喝5杯奶茶，共花费168元！建议减少频率，把钱攒起来去重庆喝正宗山城奶茶～',
    type: 'warning',
    gradient: 'from-amber-400 to-orange-400',
  },
  {
    id: 2,
    icon: '🍜',
    title: '外卖消费提醒',
    message: '本月外卖已达23次，占餐饮支出的65%。试试自己做饭，既能省钱又健康！',
    type: 'warning',
    gradient: 'from-orange-400 to-red-400',
  },
  {
    id: 3,
    icon: '💡',
    title: '省钱小技巧',
    message: '观察到你每周五消费最高，可能是周末前的放松消费。可以设定周五为"省钱日"哦！',
    type: 'tip',
    gradient: 'from-blue-400 to-cyan-400',
  },
  {
    id: 4,
    icon: '🎯',
    title: '攒钱进度',
    message: '重庆旅行基金已攒28%！再坚持两个月就能出发啦～ 加油！',
    type: 'success',
    gradient: 'from-emerald-400 to-teal-500',
  },
]

const savingsGoal = {
  name: '重庆旅行基金',
  icon: '🏮',
  target: 4500,
  current: 1260,
  color: 'from-rose-400 to-pink-500',
  progress: 28,
  encouragement: '离重庆火锅再近一步！已攒1260元，还需3240元',
}

const aiWeeklySummary = {
  consumptionFeatures: [
    '本周消费呈"前低后高"趋势，周五和周六支出明显增加',
    '周末娱乐消费占比高达35%，主要集中在电影、购物等',
    '饮品消费频率偏高，已达5次，平均每次22元',
    '周五出现一次大额消费（¥680），主要是换季购物',
  ],
  frequentConsumption: {
    category: '餐饮',
    count: 12,
    amount: 890,
    percentage: 41,
    details: ['外卖消费占餐饮支出的65%', '奶茶消费5次，共¥168'],
  },
  budgetRisk: {
    status: 'medium',
    description: '本周消费已达¥3,015，超出日均预算约30%',
    warning: '按当前节奏，月底可能超支¥400-500',
    suggestion: '建议最后一周控制非必要消费',
  },
  specificAdvice: '建议将周末娱乐预算控制在¥200以内，尝试用免费活动（如校园活动、图书馆学习）替代部分消费，预计每周可节省¥150左右。',
}

const quickActions = [
  { title: '记录消费', icon: Plus, gradient: 'from-rose-400 to-pink-500', action: '/transactions', delay: '0ms' },
  { title: '去AI聊天', icon: MessageSquare, gradient: 'from-violet-400 to-purple-500', action: '/ai-chat', delay: '100ms' },
  { title: '查看目标', icon: Target, gradient: 'from-blue-400 to-indigo-500', action: '/savings', delay: '200ms' },
  { title: '收支明细', icon: FileText, gradient: 'from-emerald-400 to-teal-500', action: '/transactions', delay: '300ms' },
]

function Dashboard() {
  const navigate = useNavigate()

  return (
    <div className="space-y-8 relative z-10">
      <div className="flex items-center justify-between animate-fadeInDown">
        <div>
          <h1 className="text-4xl font-bold gradient-text mb-2">欢迎回来！</h1>
          <p className="text-gray-500 text-lg">今天是1月15日，周三 · 本月第3周</p>
        </div>
        <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-violet-50 to-purple-50 rounded-full border border-violet-100">
          <Sparkles className="w-4 h-4 text-violet-500" />
          <span className="text-sm text-violet-600 font-medium">AI 已就绪</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {quickActions.map((action, index) => (
          <button
            key={index}
            onClick={() => navigate(action.action)}
            className="ai-card ai-card-hover p-6 rounded-2xl text-left group animate-fadeInUp"
            style={{ animationDelay: action.delay }}
          >
            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${action.gradient} flex items-center justify-center shadow-lg mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
              <action.icon className="w-7 h-7 text-white" />
            </div>
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-800 text-lg">{action.title}</h3>
              <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-violet-500 group-hover:translate-x-1 transition-all" />
            </div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 space-y-6">
          <div className="ai-card rounded-3xl p-7 animate-fadeInUp" style={{ animationDelay: '400ms' }}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-400 to-purple-500 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                本月预算
              </h2>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Calendar className="w-4 h-4" />
                <span>2024年1月</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center p-5 bg-gradient-to-br from-gray-50 to-gray-100/50 rounded-2xl hover:shadow-lg transition-shadow duration-300">
                <p className="text-3xl font-bold text-gray-800 mb-1">¥{budget.total}</p>
                <p className="text-sm text-gray-500">生活费</p>
              </div>
              <div className="text-center p-5 bg-gradient-to-br from-rose-50 to-pink-50/50 rounded-2xl hover:shadow-lg transition-shadow duration-300">
                <p className="text-3xl font-bold text-rose-500 mb-1">¥{budget.spent}</p>
                <p className="text-sm text-gray-500">已花费</p>
              </div>
              <div className="text-center p-5 bg-gradient-to-br from-emerald-50 to-teal-50/50 rounded-2xl hover:shadow-lg transition-shadow duration-300">
                <p className="text-3xl font-bold text-emerald-500 mb-1">¥{budget.remaining}</p>
                <p className="text-sm text-gray-500">剩余</p>
              </div>
            </div>

            <div className="progress-bar mb-3">
              <div
                className="progress-fill"
                style={{ width: `${budget.percentage}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">已使用 {budget.percentage.toFixed(1)}%</span>
              <span className="text-violet-600 font-medium">剩余 {100 - budget.percentage.toFixed(1)}%</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="ai-card rounded-3xl p-6 animate-fadeInUp" style={{ animationDelay: '500ms' }}>
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Activity className="w-5 h-5 text-violet-500" />
                本周消费趋势
              </h3>
              <div className="flex items-end justify-between h-32 gap-2">
                {weeklyTrend.map((day, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center gap-2">
                    <span className="text-xs text-gray-500">{day.day}</span>
                    <div className="w-full flex flex-col items-center">
                      <span className="text-xs text-gray-600 font-medium mb-1">¥{day.expense}</span>
                      <div
                        className={`w-full ${day.color} rounded-t-lg transition-all duration-500 hover:opacity-80`}
                        style={{ height: `${(day.expense / maxDayExpense) * 100}%`, minHeight: '8px' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100/60 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ArrowUp className="w-4 h-4 text-rose-500" />
                  <span className="text-sm text-gray-600">本周已花 <span className="font-bold text-rose-500">¥3,015</span></span>
                </div>
                <span className="text-xs text-gray-400">日均 ¥431</span>
              </div>
            </div>

            <div className="ai-card rounded-3xl p-6 animate-fadeInUp" style={{ animationDelay: '600ms' }}>
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-violet-500" />
                消费分类
              </h3>
              <div className="space-y-3">
                {categoryStats.map((category, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center text-white`}>
                      <category.icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-gray-700">{category.name}</span>
                        <span className="text-sm text-gray-600">¥{category.amount}</span>
                      </div>
                      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r ${category.color} rounded-full transition-all duration-500`}
                          style={{ width: `${category.percentage}%` }}
                        />
                      </div>
                    </div>
                    <span className="text-xs text-gray-400">{category.percentage}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="ai-card rounded-3xl p-6 animate-fadeInUp" style={{ animationDelay: '650ms' }}>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-400 to-purple-500 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-gray-800">AI本周消费总结</h3>
                <p className="text-sm text-gray-500">智能分析你的消费行为</p>
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-violet-500" />
                  本周消费特点
                </h4>
                <div className="space-y-2">
                  {aiWeeklySummary.consumptionFeatures.map((feature, index) => (
                    <p key={index} className="text-sm text-gray-600 flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-violet-400 mt-2 flex-shrink-0" />
                      {feature}
                    </p>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-gradient-to-br from-orange-50 to-amber-50/50 rounded-xl border border-orange-200">
                <h4 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                  <Coffee className="w-4 h-4 text-orange-500" />
                  高频消费分析
                </h4>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">
                    餐饮类消费最多，共 <span className="font-bold text-orange-600">{aiWeeklySummary.frequentConsumption.count}次</span>，
                    花费 <span className="font-bold text-orange-600">¥{aiWeeklySummary.frequentConsumption.amount}</span>
                  </span>
                  <span className="text-xs px-2 py-1 bg-orange-200 text-orange-700 rounded-full">
                    占比{aiWeeklySummary.frequentConsumption.percentage}%
                  </span>
                </div>
                <div className="space-y-1">
                  {aiWeeklySummary.frequentConsumption.details.map((detail, index) => (
                    <p key={index} className="text-xs text-orange-600">{detail}</p>
                  ))}
                </div>
              </div>

              <div className={`p-4 rounded-xl border-2 ${
                aiWeeklySummary.budgetRisk.status === 'high' 
                  ? 'bg-gradient-to-br from-rose-50 to-red-50/50 border-rose-200' 
                  : 'bg-gradient-to-br from-amber-50 to-orange-50/50 border-amber-200'
              }`}>
                <h4 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                  <TrendingUp className={`w-4 h-4 ${
                    aiWeeklySummary.budgetRisk.status === 'high' ? 'text-rose-500' : 'text-amber-500'
                  }`} />
                  预算风险判断
                </h4>
                <p className="text-sm text-gray-600 mb-2">{aiWeeklySummary.budgetRisk.description}</p>
                <p className="text-xs font-medium text-amber-600">{aiWeeklySummary.budgetRisk.warning}</p>
              </div>

              <div className="p-4 bg-gradient-to-br from-violet-50 to-purple-50/50 rounded-xl border border-violet-200">
                <h4 className="text-sm font-semibold text-violet-700 mb-2 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-violet-500" />
                  智能建议
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed">{aiWeeklySummary.specificAdvice}</p>
              </div>
            </div>
          </div>

          <div className="ai-card rounded-3xl p-6 animate-fadeInUp" style={{ animationDelay: '700ms' }}>
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <ArrowDown className="w-5 h-5 text-violet-500" />
              最近消费
            </h3>
            <div className="space-y-3">
              {recentTransactions.map((transaction, index) => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50/50 transition-colors duration-300 group cursor-pointer"
                  style={{ animationDelay: `${750 + index * 50}ms` }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-100 to-purple-100 flex items-center justify-center text-violet-500">
                      <transaction.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">{transaction.description}</p>
                      <p className="text-xs text-gray-500">{transaction.date}</p>
                    </div>
                  </div>
                  <span className="font-semibold text-rose-500">-¥{transaction.amount}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="ai-card rounded-3xl p-7 animate-fadeInUp animate-float" style={{ animationDelay: '500ms' }}>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-bold text-gray-800 flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center">
                  <Target className="w-5 h-5 text-white" />
                </div>
                攒钱目标
              </h2>
              <span className="text-2xl">{savingsGoal.icon}</span>
            </div>

            <div className="text-center mb-5">
              <h3 className="text-xl font-bold text-gray-800 mb-3">{savingsGoal.name}</h3>
              <div className="flex items-baseline justify-center gap-2">
                <span className="text-4xl font-bold gradient-text">¥{savingsGoal.current}</span>
                <span className="text-gray-400 text-lg">/ ¥{savingsGoal.target}</span>
              </div>
            </div>

            <div className="progress-bar mb-3">
              <div
                className={`h-full bg-gradient-to-r ${savingsGoal.color} rounded-full transition-all duration-700`}
                style={{ width: `${savingsGoal.progress}%` }}
              />
            </div>
            <p className="text-center text-sm text-gray-500 mb-4">{savingsGoal.progress}% 已完成</p>

            <div className="p-4 bg-gradient-to-r from-rose-50 to-pink-50/50 rounded-xl border border-rose-200">
              <p className="text-sm text-rose-700 text-center">
                {savingsGoal.encouragement}
              </p>
            </div>

            <div className="mt-4 flex gap-2">
              <button className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-rose-400 to-pink-500 text-white text-sm font-semibold hover:shadow-lg transition-all duration-300">
                去攒钱
              </button>
              <button className="flex-1 py-2.5 rounded-xl bg-gray-100 text-gray-600 text-sm font-semibold hover:bg-gray-200 transition-all duration-300">
                查看
              </button>
            </div>
          </div>

          <div className="ai-card rounded-3xl p-6 animate-fadeInUp" style={{ animationDelay: '600ms' }}>
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-violet-500" />
              AI 消费提醒
            </h3>
            <div className="space-y-3 max-h-80 overflow-y-auto scrollbar-thin">
              {aiReminders.map((reminder, index) => (
                <div
                  key={reminder.id}
                  className={`p-4 rounded-xl border-2 transition-all duration-300 hover:shadow-md ${
                    reminder.type === 'warning'
                      ? 'bg-gradient-to-br from-amber-50/50 to-orange-50/30 border-amber-200'
                      : reminder.type === 'success'
                      ? 'bg-gradient-to-br from-emerald-50/50 to-teal-50/30 border-emerald-200'
                      : 'bg-gradient-to-br from-blue-50/50 to-cyan-50/30 border-blue-200'
                  }`}
                  style={{ animationDelay: `${650 + index * 100}ms` }}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-xl">{reminder.icon}</span>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-800 text-sm mb-1">{reminder.title}</h4>
                      <p className="text-xs text-gray-600 leading-relaxed">{reminder.message}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="ai-card rounded-3xl p-5 animate-fadeInUp" style={{ animationDelay: '700ms' }}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-400 to-purple-500 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-semibold text-gray-800 text-sm">今日省钱建议</p>
                <p className="text-xs text-gray-500">AI 智能推荐</p>
              </div>
            </div>
            <p className="mt-3 text-sm text-gray-600 leading-relaxed">
              💡 今天食堂有特价套餐，中午可以去食堂吃，比外卖省15元哦！
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
