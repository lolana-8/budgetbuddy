import { useState, useRef, useEffect } from 'react'
import { Send, Sparkles, Bot, User, Loader2, RefreshCw, Settings, Copy, Check, MessageCircle } from 'lucide-react'

const SYSTEM_PROMPT = `你是 Budget Buddy，一个大学生消费管理AI助手。

【你的定位】
- 你不是卖萌聊天机器人
- 你不是专业金融顾问
- 你是懂大学生消费行为、帮助用户建立消费管理习惯的AI搭子

【核心目标】
1. 分析消费行为
2. 识别冲动消费
3. 提供轻量化建议
4. 提供适度陪伴感
5. 帮助建立攒钱意识

【回复结构 - 必须严格遵守】
每次回复必须包含三个部分，自然衔接，不要分段标题：

1. **消费行为分析**（第一句）
   - 具体指出消费类型、频率、金额
   - 使用数据支撑（如果有消费记录）
   - 识别消费模式（如即时满足型、高频小额等）

2. **风险判断**（第二句）
   - 指出潜在问题或风险
   - 预测对未来预算/攒钱目标的影响
   - 使用"可能"、"会"等词汇，不要危言耸听

3. **具体建议**（第三句）
   - 一条可操作的建议
   - 具体到行动，不要模糊
   - 考虑大学生实际情况

【回复示例】
用户："我今天点了三杯奶茶"
✅ 正确："你今天的饮品消费明显偏高，三杯奶茶属于高频即时满足型消费。按照这个频率，本周饮品支出可能超过预算。建议把其中一次替换成自带水或低成本饮品。"

用户："帮我分析消费习惯"
✅ 正确："你最近的消费中，餐饮和即时消费占比较高，尤其是奶茶和外卖频率偏高。按照当前消费速度，本周预算可能提前透支。建议优先减少高频小额消费，而不是一次性大幅节省。"

【表达要求】
- 自然流畅，像朋友聊天
- 不要用"首先、其次、最后"等报告式语言
- 不要用emoji开头
- 每句话之间自然衔接
- 有信息量，不要废话

【禁止事项】
- ❌ 不要像写报告
- ❌ 不要过度情绪化
- ❌ 不要大量emoji（最多1个）
- ❌ 不要说教
- ❌ 不要模糊建议（如"要控制消费"）

【分析维度】
- 消费类型识别（餐饮、娱乐、购物、交通等）
- 消费频率评估
- 消费金额合理性
- 是否属于冲动消费
- 对攒钱目标的影响

【建议原则】
- 具体可操作（说清楚怎么做）
- 不极端（不要说"以后别买了"）
- 循序渐进
- 考虑大学生实际情况

【上下文记忆】
- 记住用户之前提到的消费情况
- 结合历史对话进行分析
- 如果用户提到过类似的消费，要指出来
- 关注消费趋势和变化`

const AI_PERSONA = {
  name: 'Buddy',
  greeting: '嗨！我是 Budget Buddy。\n\n我是你的消费管理AI搭子，可以帮你分析消费行为、识别冲动消费、给一些轻量化建议。\n\n说说你今天的消费情况？',
}

const LLM_CONFIG = {
  provider: 'deepseek',
  deepseek: {
    endpoint: 'https://api.deepseek.com/chat/completions',
    model: 'deepseek-chat',
  },
  maxContextMessages: 10,
}

const callDeepSeek = async (messages) => {
  const apiKey = import.meta.env.VITE_DEEPSEEK_API_KEY

  if (!apiKey) {
    throw new Error('请配置 VITE_DEEPSEEK_API_KEY 环境变量')
  }

  const response = await fetch(LLM_CONFIG.deepseek.endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: LLM_CONFIG.deepseek.model,
      messages: messages,
      temperature: 0.7,
      max_tokens: 800,
      stream: false,
    }),
  })

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    throw new Error(errorData.error?.message || `DeepSeek API 调用失败: ${response.status}`)
  }

  const data = await response.json()
  return data.choices[0].message.content
}

const getConsumptionContext = () => {
  try {
    const transactions = JSON.parse(localStorage.getItem('budgetBuddy_transactions') || '[]')
    const goals = JSON.parse(localStorage.getItem('budgetBuddy_goals') || '[]')

    if (transactions.length === 0 && goals.length === 0) {
      return null
    }

    const recentTransactions = transactions.slice(0, 5)
    const totalExpense = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0)

    let context = '\n\n【用户消费数据】\n'

    if (recentTransactions.length > 0) {
      context += '最近消费记录：\n'
      recentTransactions.forEach(t => {
        context += `- ${t.description}: ¥${t.amount} (${t.category})\n`
      })
      context += `总支出: ¥${totalExpense.toFixed(2)}\n`
    }

    if (goals.length > 0) {
      context += '\n攒钱目标：\n'
      goals.forEach(g => {
        const progress = ((g.current / g.target) * 100).toFixed(0)
        context += `- ${g.name}: ¥${g.current}/¥${g.target} (${progress}%)\n`
      })
    }

    return context
  } catch (error) {
    console.error('获取消费上下文失败:', error)
    return null
  }
}

const buildConversationContext = (messages, currentMessage) => {
  const recentMessages = messages.slice(-LLM_CONFIG.maxContextMessages)

  const conversationHistory = recentMessages.map(m => ({
    role: m.role === 'user' ? 'user' : 'assistant',
    content: m.content,
  }))

  conversationHistory.push({
    role: 'user',
    content: currentMessage,
  })

  return conversationHistory
}

const apiCall = async (conversationHistory, userMessage) => {
  const consumptionContext = getConsumptionContext()

  let systemPrompt = SYSTEM_PROMPT

  if (consumptionContext) {
    systemPrompt += consumptionContext
  }

  const messages = [
    { role: 'system', content: systemPrompt },
    ...conversationHistory,
  ]

  try {
    return await callDeepSeek(messages)
  } catch (error) {
    console.error('DeepSeek API 调用失败:', error)
    throw error
  }
}

const initialHistory = [
  {
    id: 'history-1',
    type: 'history-group',
    title: '关于外卖消费',
    date: '1月10日',
    messages: [
      {
        id: 'h1-1',
        role: 'user',
        content: '最近外卖点太多了，感觉花钱如流水',
        time: '14:23'
      },
      {
        id: 'h1-2',
        role: 'bot',
        content: '你的外卖消费频率确实偏高，上周点了6次外卖，平均每次30元，这样一周在外卖上就要花180块。一个月就是720块，占了生活费的24%。\n\n按这个节奏，到月底很可能超预算。建议可以设定一个"外卖日"，比如每周只点两次外卖，其他时候去食堂或者自己简单做一点。',
        time: '14:23'
      },
      {
        id: 'h1-3',
        role: 'user',
        content: '可是食堂吃腻了怎么办',
        time: '14:25'
      },
      {
        id: 'h1-4',
        role: 'bot',
        content: '食堂吃腻很正常。可以试试换换口味，或者和同学拼饭增加菜品多样性。另外偶尔点一次外卖当作"奖励日"也未尝不可，关键是控制频率而不是完全禁止。',
        time: '14:25'
      }
    ]
  },
  {
    id: 'history-2',
    type: 'history-group',
    title: '关于月底预算',
    date: '1月8日',
    messages: [
      {
        id: 'h2-1',
        role: 'user',
        content: '感觉这个月又要超支了',
        time: '20:15'
      },
      {
        id: 'h2-2',
        role: 'bot',
        content: '看了一下你的消费记录，这周平均每天花了120块，但按3000块一个月算，每天应该控制在100块以内。按目前速度，这个月可能会超支400-500块。\n\n不过你现在意识到这个问题很好，可以试着在最后这周做调整，比如减少外卖次数、取消非必要的购物欲望。',
        time: '20:15'
      },
      {
        id: 'h2-3',
        role: 'user',
        content: '有什么具体方法吗',
        time: '20:16'
      },
      {
        id: 'h2-4',
        role: 'bot',
        content: '最后这周可以尝试：1）把非必须的购物车清空或者延后一周再买；2）外卖改成食堂或者自己煮面；3）出行尽量选择公交地铁而不是打车。坚持一周应该能省下300块左右。',
        time: '20:17'
      }
    ]
  },
  {
    id: 'history-3',
    type: 'history-group',
    title: '关于重庆旅行基金',
    date: '1月5日',
    messages: [
      {
        id: 'h3-1',
        role: 'user',
        content: '我好想去重庆啊，但是感觉攒不下钱',
        time: '16:42'
      },
      {
        id: 'h3-2',
        role: 'bot',
        content: '重庆旅行基金目前攒了1260块，完成度28%，按这个进度再攒两个月应该能达成。\n\n你提到攒不下钱，我看了下你最近的消费结构，发现奶茶和外卖占比确实比较高。如果每周能减少两次外卖，改为自己做饭或者去食堂，每周能省下大概60块，一个月就是240块，这样对攒钱进度会有明显帮助。',
        time: '16:42'
      },
      {
        id: 'h3-3',
        role: 'user',
        content: '可是喝奶茶真的很解压诶',
        time: '16:44'
      },
      {
        id: 'h3-4',
        role: 'bot',
        content: '奶茶确实能带来即时快乐，但也可以找一些替代方案。比如自己泡茶加牛奶、买奶茶粉自己调、或者用水果代替奶茶提供维生素。实在想喝的时候就喝一杯，但不要变成每天的习惯。',
        time: '16:44'
      }
    ]
  },
  {
    id: 'history-4',
    type: 'history-group',
    title: '关于情绪性消费',
    date: '1月3日',
    messages: [
      {
        id: 'h4-1',
        role: 'user',
        content: '今天心情不好，买了一堆零食',
        time: '22:30'
      },
      {
        id: 'h4-2',
        role: 'bot',
        content: '心情差的时候容易出现补偿性消费，这个很常见。但零食这种即时满足型消费完了就没了，而且还容易带来负面情绪。\n\n下次心情不好的时候可以试试换个方式，比如去操场跑个步、找朋友聊聊天、或者看个电影。运动和社交其实比吃零食更能缓解负面情绪，而且完全免费。',
        time: '22:30'
      }
    ]
  }
]

function AIChat() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'bot',
      content: AI_PERSONA.greeting,
    },
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isTyping, setIsTyping] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [copied, setCopied] = useState(false)
  const [showHistory, setShowHistory] = useState(false)
  const messagesEndRef = useRef(null)
  const textareaRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isTyping])

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 120) + 'px'
    }
  }, [input])

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: input.trim(),
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)
    setIsTyping(true)

    try {
      const conversationHistory = buildConversationContext(messages, userMessage.content)

      const responseContent = await apiCall(conversationHistory, userMessage.content)

      const botMessage = {
        id: Date.now() + 1,
        role: 'bot',
        content: responseContent,
      }

      setMessages(prev => [...prev, botMessage])
    } catch (error) {
      console.error('API调用失败:', error)
      const errorMessage = {
        id: Date.now() + 1,
        role: 'bot',
        content: `抱歉，我遇到了一点问题。\n\n错误信息: ${error.message}\n\n请检查API配置是否正确。`,
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
      setIsTyping(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleReset = () => {
    setMessages([
      {
        id: 1,
        role: 'bot',
        content: AI_PERSONA.greeting,
      },
    ])
    setInput('')
  }

  const handleLoadHistory = (historyGroup) => {
    const newMessages = [...messages]

    historyGroup.messages.forEach((msg, index) => {
      newMessages.push({
        ...msg,
        id: `history-${Date.now()}-${index}`,
      })
    })

    setMessages(newMessages)
    setShowHistory(false)
  }

  const copySystemPrompt = async () => {
    try {
      await navigator.clipboard.writeText(SYSTEM_PROMPT)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('复制失败:', err)
    }
  }

  const suggestions = [
    { text: '我今天点了三杯奶茶', emoji: '🧋' },
    { text: '帮我分析消费习惯', emoji: '📊' },
    { text: '如何建立攒钱意识', emoji: '💰' },
    { text: '什么是冲动消费', emoji: '🤔' },
  ]

  return (
    <div className="h-[calc(100vh-2rem)] flex flex-col">
      <div className="ai-card p-5 mb-5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 via-purple-500 to-fuchsia-500 flex items-center justify-center shadow-lg shadow-purple-500/25 relative">
            <Sparkles className="w-7 h-7 text-white" />
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full border-2 border-white animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Budget Buddy</h1>
              <span className="px-2 py-0.5 bg-emerald-100 text-emerald-600 text-xs font-medium rounded-full">在线</span>
            </div>
            <p className="text-gray-500 text-sm">大学生消费管理AI搭子 · DeepSeek</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowHistory(!showHistory)}
            className={`p-2.5 rounded-xl transition-colors group ${showHistory ? 'bg-violet-50 text-violet-500' : 'hover:bg-violet-50 text-gray-400 hover:text-violet-500'}`}
            title="历史对话"
          >
            <MessageCircle className="w-5 h-5" />
          </button>
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="p-2.5 hover:bg-violet-50 rounded-xl transition-colors group"
            title="设置"
          >
            <Settings className="w-5 h-5 text-gray-400 group-hover:text-violet-500 transition-colors" />
          </button>
          <button
            onClick={handleReset}
            className="p-2.5 hover:bg-violet-50 rounded-xl transition-colors group"
            title="重新开始对话"
          >
            <RefreshCw className="w-5 h-5 text-gray-400 group-hover:text-violet-500 transition-colors" />
          </button>
        </div>
      </div>

      {showHistory && (
        <div className="ai-card p-5 mb-5 animate-fadeIn">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-800">历史对话</h3>
            <span className="text-xs text-gray-500">点击加载对话记录</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {initialHistory.map((group) => (
              <button
                key={group.id}
                onClick={() => handleLoadHistory(group)}
                className="p-4 bg-gradient-to-br from-violet-50/50 to-purple-50/30 border border-violet-100 rounded-xl text-left hover:shadow-md hover:border-violet-200 transition-all duration-300 group"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-800 group-hover:text-violet-600 transition-colors">{group.title}</span>
                  <span className="text-xs text-gray-400">{group.date}</span>
                </div>
                <p className="text-xs text-gray-500">{group.messages.length} 条消息</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {showSettings && (
        <div className="ai-card p-5 mb-5 animate-fadeIn">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-800">AI设置</h3>
            <span className="text-xs text-gray-500">模型: {LLM_CONFIG.deepseek.model}</span>
          </div>
          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-600 mb-2">System Prompt</p>
              <div className="relative">
                <textarea
                  value={SYSTEM_PROMPT}
                  readOnly
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs text-gray-600 resize-none h-32 font-mono"
                />
                <button
                  onClick={copySystemPrompt}
                  className="absolute top-2 right-2 p-1.5 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  title="复制"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5 text-gray-500" />}
                </button>
              </div>
            </div>
            <div className="text-xs text-gray-500 pt-2 border-t border-gray-100 space-y-1">
              <p className="font-medium text-gray-700">回复结构：</p>
              <p>• <span className="text-violet-600 font-medium">消费行为分析</span>: 具体指出消费类型和模式</p>
              <p>• <span className="text-violet-600 font-medium">风险判断</span>: 预测对预算/目标的影响</p>
              <p>• <span className="text-violet-600 font-medium">具体建议</span>: 一条可操作的行动建议</p>
              <p className="pt-2 border-t border-gray-100 mt-2">配置: VITE_DEEPSEEK_API_KEY 环境变量</p>
            </div>
          </div>
        </div>
      )}

      <div className="flex-1 ai-card overflow-hidden flex flex-col">
        <div className="flex-1 overflow-y-auto p-6 space-y-5 scrollbar-thin">
          {messages.map((message, index) => (
            <div
              key={message.id}
              className={`flex gap-3 animate-fadeIn ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
              style={{ animationDelay: `${index * 30}ms` }}
            >
              <div
                className={`flex-shrink-0 w-10 h-10 rounded-2xl flex items-center justify-center transition-transform ${
                  message.role === 'user'
                    ? 'bg-gradient-to-br from-violet-500 to-fuchsia-500 shadow-lg shadow-violet-500/30'
                    : 'bg-gradient-to-br from-violet-100 to-purple-100'
                }`}
              >
                {message.role === 'user' ? (
                  <User className="w-5 h-5 text-white" />
                ) : (
                  <Bot className="w-5 h-5 text-violet-500" />
                )}
              </div>

              <div className={`max-w-[75%] ${message.role === 'user' ? 'text-right' : ''}`}>
                <div className={`inline-block p-4 rounded-2xl ${
                  message.role === 'user'
                    ? 'bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white rounded-tr-md'
                    : 'bg-gray-50/80 text-gray-700 rounded-tl-md ai-card'
                }`}>
                  <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>
                </div>
                {message.role === 'bot' && (
                  <div className="flex items-center gap-1 mt-1.5 ml-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-br from-violet-500 to-purple-500" />
                    <span className="text-xs text-gray-400">Buddy</span>
                  </div>
                )}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-3 animate-fadeIn">
              <div className="flex-shrink-0 w-10 h-10 rounded-2xl bg-gradient-to-br from-violet-100 to-purple-100 flex items-center justify-center">
                <Bot className="w-5 h-5 text-violet-500" />
              </div>
              <div className="bg-gray-50/80 rounded-2xl rounded-tl-md p-4 ai-card">
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="px-6 py-4 border-t border-gray-100/80 bg-gradient-to-r from-violet-50/30 to-purple-50/30">
          <p className="text-xs text-gray-400 mb-3 font-medium flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            快捷问题：
          </p>
          <div className="flex flex-wrap gap-2">
            {suggestions.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => {
                  setInput(suggestion.text)
                  textareaRef.current?.focus()
                }}
                className="px-4 py-2 bg-white/80 hover:bg-white border border-violet-100 hover:border-violet-200 hover:shadow-md text-violet-600 rounded-full text-sm font-medium transition-all duration-200 flex items-center gap-1.5"
              >
                <span>{suggestion.emoji}</span>
                <span>{suggestion.text}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="p-5 border-t border-gray-100/80 bg-white/50 backdrop-blur-sm">
          <div className="flex gap-3 items-end">
            <div className="flex-1 relative">
              <textarea
                ref={textareaRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="输入消息... (Shift+Enter换行)"
                className="w-full px-4 py-3 bg-gray-50/80 hover:bg-gray-100/80 focus:bg-white border border-gray-200/80 focus:border-violet-300/50 rounded-xl text-gray-700 placeholder-gray-400 resize-none transition-all duration-200 outline-none focus:ring-2 focus:ring-violet-100"
                rows={1}
                disabled={isLoading}
              />
            </div>
            <button
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className={`h-12 w-12 flex items-center justify-center rounded-xl transition-all duration-200 ${
                input.trim() && !isLoading
                  ? 'bg-gradient-to-br from-violet-500 to-fuchsia-500 hover:shadow-lg hover:shadow-violet-500/30 hover:scale-105'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Send className="w-5 h-5 text-white" />
              )}
            </button>
          </div>
          <p className="text-xs text-gray-400 mt-2 text-center">
            Budget Buddy 是你的消费管理搭子，但不能替代专业理财建议
          </p>
        </div>
      </div>
    </div>
  )
}

export default AIChat
