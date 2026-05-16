import { useState, useEffect } from 'react'
import { Plus, Trash2, Coffee, Utensils, ShoppingBag, Gamepad2, Film, Home, Bus, ArrowUp, ArrowDown, TrendingUp, Sparkles, BookOpen, Calendar, PieChart, Activity, AlertCircle, Lightbulb } from 'lucide-react'

const categoryIcons = {
  food: <Utensils className="w-4 h-4" />,
  drink: <Coffee className="w-4 h-4" />,
  shopping: <ShoppingBag className="w-4 h-4" />,
  entertainment: <Film className="w-4 h-4" />,
  game: <Gamepad2 className="w-4 h-4" />,
  transport: <Bus className="w-4 h-4" />,
  daily: <Home className="w-4 h-4" />,
  study: <BookOpen className="w-4 h-4" />,
  income: <ArrowUp className="w-4 h-4" />,
}

const categoryColors = {
  food: 'from-orange-400 to-amber-500',
  drink: 'from-pink-400 to-rose-500',
  shopping: 'from-violet-400 to-purple-500',
  entertainment: 'from-blue-400 to-indigo-500',
  game: 'from-emerald-400 to-teal-500',
  transport: 'from-cyan-400 to-sky-500',
  daily: 'from-gray-400 to-slate-500',
  study: 'from-amber-400 to-orange-500',
  income: 'from-green-400 to-emerald-500',
}

const categoryNames = {
  food: '餐饮',
  drink: '饮品',
  shopping: '购物',
  entertainment: '娱乐',
  game: '游戏',
  transport: '交通',
  daily: '日常',
  study: '学习',
  income: '收入',
}

const initialTransactions = [
  { id: 15, description: '喜茶·多肉葡萄', amount: 18, category: 'drink', date: '2024-01-15', type: 'expense', note: '今天第三杯了' },
  { id: 14, description: '美团外卖·黄焖鸡米饭', amount: 26, category: 'food', date: '2024-01-15', type: 'expense' },
  { id: 13, description: '淘宝·换季卫衣', amount: 168, category: 'shopping', date: '2024-01-14', type: 'expense', note: '终于等到打折了' },
  { id: 12, description: '大地影院·年会', amount: 45, category: 'entertainment', date: '2024-01-14', type: 'expense', note: '和室友一起看的' },
  { id: 11, description: '星巴克·焦糖拿铁', amount: 32, category: 'drink', date: '2024-01-14', type: 'expense', note: '图书馆学习必备' },
  { id: 10, description: '沃尔玛超市·零食', amount: 87, category: 'shopping', date: '2024-01-13', type: 'expense', note: '囤了一周的零食' },
  { id: 9, description: '美团外卖·麻辣烫', amount: 38, category: 'food', date: '2024-01-13', type: 'expense', note: '晚上刷剧必备' },
  { id: 8, description: '一点点·椰果奶茶', amount: 15, category: 'drink', date: '2024-01-12', type: 'expense', note: '下午茶时间' },
  { id: 7, description: '地铁·市区往返', amount: 12, category: 'transport', date: '2024-01-12', type: 'expense' },
  { id: 6, description: '瑞幸咖啡·生椰拿铁', amount: 22, category: 'drink', date: '2024-01-11', type: 'expense', note: '早八续命水' },
  { id: 5, description: '文亮书店·四级词汇', amount: 45, category: 'study', date: '2024-01-11', type: 'expense', note: '备考四级' },
  { id: 4, description: '美团外卖·煲仔饭', amount: 32, category: 'food', date: '2024-01-10', type: 'expense' },
  { id: 3, description: '兼职工资', amount: 500, category: 'income', date: '2024-01-08', type: 'income', note: '家教收入' },
  { id: 2, description: '奈雪の茶·杨枝甘露', amount: 28, category: 'drink', date: '2024-01-08', type: 'expense', note: '庆祝兼职发工资' },
  { id: 1, description: '完美世界游戏·月卡', amount: 60, category: 'game', date: '2024-01-05', type: 'expense', note: '室友拉我入坑的' },
]

const weeklyStats = {
  weekTotal: 2915,
  weekDaily: 416,
  dayCount: 7,
  topCategory: '餐饮',
  topAmount: 890,
  anomalyDays: ['周六（¥680）'],
  trend: '较上周上升12%',
}

const aiSummary = {
  score: 7.2,
  summary: '本周消费结构不太健康，饮品和外卖支出占比过高。建议减少奶茶消费频率，外卖控制在每周3次以内。',
  warnings: [
    { type: 'high', icon: '🧋', text: '奶茶消费5次，共¥115元' },
    { type: 'high', icon: '🍜', text: '外卖消费4次，共¥126元' },
    { type: 'warning', icon: '📊', text: '周六消费异常偏高（¥680）' },
  ],
  suggestions: [
    '自带水杯，减少奶茶次数',
    '周末自己做饭或去食堂',
    '将非必要购物延后至下半月',
  ],
  savingsPotential: '约¥180/月',
}

function Transactions() {
  const [transactions, setTransactions] = useState(() => {
    return initialTransactions
  })
  const [showModal, setShowModal] = useState(false)
  const [newTransaction, setNewTransaction] = useState({
    description: '',
    amount: '',
    category: 'food',
    type: 'expense',
  })

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0)
  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0)
  const net = totalIncome - totalExpense

  const categoryStats = Object.keys(categoryNames)
    .filter(cat => cat !== 'income')
    .map(category => ({
      category,
      name: categoryNames[category],
      amount: transactions
        .filter(t => t.category === category && t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0),
      count: transactions.filter(t => t.category === category && t.type === 'expense').length,
      percentage: totalExpense > 0
        ? (transactions.filter(t => t.category === category && t.type === 'expense').reduce((sum, t) => sum + t.amount, 0) / totalExpense * 100).toFixed(1)
        : 0,
    }))
    .filter(stat => stat.amount > 0)
    .sort((a, b) => b.amount - a.amount)

  const handleAddTransaction = () => {
    if (!newTransaction.description || !newTransaction.amount) return

    let category = autoCategorize(newTransaction.description)

    const transaction = {
      id: Date.now(),
      description: newTransaction.description,
      amount: parseFloat(newTransaction.amount),
      category,
      type: newTransaction.type,
      date: new Date().toISOString().split('T')[0],
    }

    setTransactions([transaction, ...transactions])
    setShowModal(false)
    setNewTransaction({
      description: '',
      amount: '',
      category: 'food',
      type: 'expense',
    })
  }

  const handleDeleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id))
  }

  return (
    <div className="space-y-6 relative z-10">
      <div className="flex items-center justify-between animate-fadeInDown">
        <div>
          <h1 className="text-4xl font-bold gradient-text mb-2">消费记录</h1>
          <p className="text-gray-500 text-lg">2024年1月 · 共 {transactions.length} 笔记录</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="btn-primary px-6 py-3.5 rounded-2xl flex items-center gap-2 text-lg"
        >
          <Plus className="w-5 h-5" />
          记录消费
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="ai-card rounded-2xl p-5 animate-fadeInUp" style={{ animationDelay: '50ms' }}>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
              <ArrowUp className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm text-gray-500">本月收入</span>
          </div>
          <p className="text-2xl font-bold text-emerald-500">¥{totalIncome.toFixed(0)}</p>
          <p className="text-xs text-gray-400 mt-1">含兼职 ¥500</p>
        </div>
        <div className="ai-card rounded-2xl p-5 animate-fadeInUp" style={{ animationDelay: '100ms' }}>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center">
              <ArrowDown className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm text-gray-500">本月支出</span>
          </div>
          <p className="text-2xl font-bold text-rose-500">¥{totalExpense.toFixed(0)}</p>
          <p className="text-xs text-gray-400 mt-1">共 {transactions.filter(t => t.type === 'expense').length} 笔</p>
        </div>
        <div className="ai-card rounded-2xl p-5 animate-fadeInUp" style={{ animationDelay: '150ms' }}>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-400 to-purple-500 flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm text-gray-500">预算剩余</span>
          </div>
          <p className="text-2xl font-bold text-violet-500">¥{Math.max(0, 3000 - totalExpense).toFixed(0)}</p>
          <p className="text-xs text-gray-400 mt-1">总预算 ¥3000</p>
        </div>
        <div className="ai-card rounded-2xl p-5 animate-fadeInUp" style={{ animationDelay: '200ms' }}>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
              <Activity className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm text-gray-500">日均消费</span>
          </div>
          <p className="text-2xl font-bold text-amber-500">¥{(totalExpense / 15).toFixed(0)}</p>
          <p className="text-xs text-gray-400 mt-1">近15天平均</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="ai-card rounded-3xl p-6 animate-fadeInUp" style={{ animationDelay: '250ms' }}>
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-400 to-purple-500 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-gray-800">消费明细</h2>
                  <p className="text-sm text-gray-500">按时间倒序排列</p>
                </div>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-violet-50 rounded-full">
                <Sparkles className="w-4 h-4 text-violet-500" />
                <span className="text-xs text-violet-600 font-medium">智能分类</span>
              </div>
            </div>
            <div className="space-y-2">
              {transactions.map((transaction, index) => (
                <div
                  key={transaction.id}
                  className="p-4 rounded-xl hover:bg-gray-50/80 transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${categoryColors[transaction.category]} flex items-center justify-center text-white shadow-sm`}>
                      {categoryIcons[transaction.category]}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-gray-800">{transaction.description}</p>
                        {transaction.note && (
                          <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{transaction.note}</span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-xs text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded">{categoryNames[transaction.category]}</span>
                        <span className="text-xs text-gray-400">{transaction.date}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`font-semibold ${transaction.type === 'income' ? 'text-emerald-500' : 'text-gray-800'}`}>
                      {transaction.type === 'income' ? '+' : '-'}¥{transaction.amount}
                    </span>
                    <button
                      onClick={() => handleDeleteTransaction(transaction.id)}
                      className="p-1.5 hover:bg-rose-50 rounded-lg text-gray-300 hover:text-rose-500 transition-all opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="ai-card rounded-3xl p-5 animate-fadeInUp" style={{ animationDelay: '300ms' }}>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-violet-400 to-purple-500 flex items-center justify-center">
                <PieChart className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-bold text-gray-800">消费分类</h3>
            </div>
            <div className="space-y-3">
              {categoryStats.map((stat, index) => (
                <div key={stat.category} className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${categoryColors[stat.category]} flex items-center justify-center text-white text-xs font-bold`}>
                    {stat.count}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700">{stat.name}</span>
                      <span className="text-sm font-semibold text-gray-800">¥{stat.amount}</span>
                    </div>
                    <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${categoryColors[stat.category]} rounded-full transition-all duration-500`}
                        style={{ width: `${stat.percentage}%` }}
                      />
                    </div>
                  </div>
                  <span className="text-xs text-gray-400 w-10 text-right">{stat.percentage}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="ai-card rounded-3xl p-5 animate-fadeInUp" style={{ animationDelay: '350ms' }}>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-bold text-gray-800">本周统计</h3>
            </div>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="text-center p-3 bg-gray-50 rounded-xl">
                <p className="text-xl font-bold text-gray-800">¥{weeklyStats.weekTotal}</p>
                <p className="text-xs text-gray-500">本周支出</p>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-xl">
                <p className="text-xl font-bold text-amber-500">¥{weeklyStats.weekDaily}</p>
                <p className="text-xs text-gray-500">日均</p>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-gray-500">最高消费日</span>
                <span className="text-rose-500 font-medium">周六 ¥680</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-500">消费最多品类</span>
                <span className="text-gray-800 font-medium">{weeklyStats.topCategory}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-500">较上周变化</span>
                <span className="text-rose-500 font-medium">{weeklyStats.trend}</span>
              </div>
            </div>
          </div>

          <div className="ai-card rounded-3xl p-5 animate-fadeInUp" style={{ animationDelay: '400ms' }}>
            <div className="flex items-center gap-2 mb-4">
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                aiSummary.score >= 7 ? 'bg-gradient-to-br from-emerald-400 to-teal-500' :
                aiSummary.score >= 5 ? 'bg-gradient-to-br from-amber-400 to-orange-500' :
                'bg-gradient-to-br from-rose-400 to-pink-500'
              }`}>
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-bold text-gray-800">AI 消费分析</h3>
              <span className="ml-auto text-2xl font-bold gradient-text">{aiSummary.score}</span>
            </div>

            <p className="text-sm text-gray-600 mb-4 leading-relaxed">{aiSummary.summary}</p>

            <div className="space-y-2 mb-4">
              {aiSummary.warnings.map((warning, index) => (
                <div key={index} className={`flex items-start gap-2 p-2.5 rounded-lg ${
                  warning.type === 'high' ? 'bg-rose-50' : 'bg-amber-50'
                }`}>
                  <span>{warning.icon}</span>
                  <span className={`text-sm ${warning.type === 'high' ? 'text-rose-700' : 'text-amber-700'}`}>{warning.text}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-100 pt-4">
              <div className="flex items-center gap-2 mb-3">
                <Lightbulb className="w-4 h-4 text-violet-500" />
                <span className="text-sm font-medium text-gray-700">优化建议</span>
              </div>
              <div className="space-y-2">
                {aiSummary.suggestions.map((suggestion, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <span className="text-violet-500 font-bold">·</span>
                    <span className="text-sm text-gray-600">{suggestion}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 p-3 bg-gradient-to-r from-violet-50 to-purple-50 rounded-xl">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">潜在节省</span>
                <span className="text-lg font-bold text-emerald-500">{aiSummary.savingsPotential}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn p-4">
          <div className="ai-card rounded-3xl p-8 w-full max-w-md animate-scale-in">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-400 to-purple-500 flex items-center justify-center">
                <Plus className="w-5 h-5 text-white" />
              </div>
              记录一笔
            </h2>

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">描述</label>
                <input
                  type="text"
                  value={newTransaction.description}
                  onChange={(e) => setNewTransaction({ ...newTransaction, description: e.target.value })}
                  className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:border-violet-400 focus:ring-4 focus:ring-violet-100 outline-none transition-all text-gray-700"
                  placeholder="比如：喝了一杯奶茶"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">金额</label>
                <input
                  type="number"
                  value={newTransaction.amount}
                  onChange={(e) => setNewTransaction({ ...newTransaction, amount: e.target.value })}
                  className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:border-violet-400 focus:ring-4 focus:ring-violet-100 outline-none transition-all text-gray-700"
                  placeholder="0.00"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">类型</label>
                <div className="flex gap-3">
                  <button
                    onClick={() => setNewTransaction({ ...newTransaction, type: 'expense' })}
                    className={`flex-1 py-3.5 rounded-xl font-semibold transition-all duration-300 ${
                      newTransaction.type === 'expense'
                        ? 'bg-gradient-to-r from-rose-400 to-pink-500 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    支出
                  </button>
                  <button
                    onClick={() => setNewTransaction({ ...newTransaction, type: 'income' })}
                    className={`flex-1 py-3.5 rounded-xl font-semibold transition-all duration-300 ${
                      newTransaction.type === 'income'
                        ? 'bg-gradient-to-r from-emerald-400 to-teal-500 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    收入
                  </button>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 btn-secondary py-3.5 rounded-xl text-base"
                >
                  取消
                </button>
                <button
                  onClick={handleAddTransaction}
                  className="flex-1 btn-primary py-3.5 rounded-xl text-base"
                >
                  保存记录
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function autoCategorize(description) {
  const desc = description.toLowerCase()

  const patterns = {
    food: ['午餐', '晚餐', '早饭', '早餐', '宵夜', '快餐', '食堂', '饭', '面', '米线', '麻辣烫', '烧烤', '炸鸡', '汉堡', '披萨', '饺子', '包子', '外卖', '黄焖鸡', '煲仔饭', '麻辣香锅'],
    drink: ['奶茶', '咖啡', '果茶', '饮料', '汽水', '酸奶', '水', '茶', '喜茶', '奈雪', '一点点', '蜜雪', '瑞幸', '星巴克', '拿铁', '杨枝甘露', '生椰'],
    transport: ['地铁', '公交', '打车', '滴滴', '出租', '高铁', '火车', '飞机', '油费', '停车', '摩的'],
    entertainment: ['电影', '演唱会', 'live', 'KTV', '酒吧', '桌游', '密室', '剧本杀', '游乐场', '景点', '门票', '年会', '影院'],
    shopping: ['淘宝', '京东', '拼多多', '超市', '便利店', '衣服', '鞋子', '包包', '化妆品', '护肤', '日用品', '零食', '购物', '沃尔玛'],
    game: ['游戏', '氪金', '皮肤', '道具', '月卡', '点券', 'steam', 'epic', '完美世界'],
    study: ['书', '教材', '四级', '六级', '考研', '文具', '笔记本', '打印', '书店', '词汇'],
    daily: ['水电', '房租', '话费', '网费', '医药', '理发', '健身', '公交卡'],
  }

  for (const [category, keywords] of Object.entries(patterns)) {
    if (keywords.some(keyword => desc.includes(keyword))) {
      return category
    }
  }

  return 'daily'
}

export default Transactions
