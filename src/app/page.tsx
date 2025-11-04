"use client"

import { useState, useEffect } from 'react'
import { Heart, MessageCircle, Target, Star, Trophy, Send, Bookmark, CheckCircle, RotateCcw } from 'lucide-react'

// Dados de frases motivacionais
const motivationalQuotes = [
  "Cada novo dia é uma oportunidade de recomeçar.",
  "O primeiro passo é sempre o mais difícil, mas também o mais importante.",
  "Acredita em ti mesmo, mesmo quando ninguém mais acreditar.",
  "Pequenos progressos diários levam a grandes resultados.",
  "A mudança começa quando decides que mereces algo melhor.",
  "Não esperes pelo momento perfeito, cria-o.",
  "A tua única limitação és tu mesmo.",
  "Cada desafio é uma oportunidade disfarçada.",
  "O sucesso é a soma de pequenos esforços repetidos diariamente.",
  "Sê gentil contigo mesmo, estás a fazer o teu melhor."
]

// Dados de desafios diários
const dailyChallenges = [
  "Escreve 3 coisas pelas quais estás grato hoje",
  "Faz algo gentil por alguém sem esperar nada em troca",
  "Medita ou respira profundamente por 5 minutos",
  "Dá um elogio sincero a alguém",
  "Sai para uma caminhada de 10 minutos ao ar livre",
  "Lê algumas páginas de um livro inspirador",
  "Organiza um pequeno espaço da tua casa",
  "Telefona a alguém de quem tens saudades",
  "Aprende algo novo hoje, mesmo que seja pequeno",
  "Pratica um hobby que te faz feliz"
]

// Respostas do assistente
const assistantResponses = [
  "Compreendo como te sentes. Lembra-te que é normal ter dias mais difíceis. O importante é não desistires de ti mesmo. 💙",
  "Que bom saber que estás bem! Aproveita esta energia positiva para fazer algo que te traga ainda mais alegria hoje. ✨",
  "Às vezes precisamos de um momento para parar e respirar. Que tal tentares uma técnica de respiração profunda? Pode ajudar-te a sentir mais calma. 🌸",
  "Cada pequeno passo conta! Não te compares com outros, o teu ritmo é único e válido. Continua a caminhar no teu próprio tempo. 🌱",
  "É natural sentires-te assim. Que tal escreveres três coisas boas que aconteceram hoje, mesmo que sejam pequenas? Pode ajudar a mudar a perspetiva. 📝",
  "Estou aqui para te ouvir. Lembra-te que és mais forte do que imaginas e que cada dia é uma nova oportunidade. 🌅"
]

export default function ChangeMindset() {
  const [activeTab, setActiveTab] = useState('mentor')
  const [messages, setMessages] = useState([
    { type: 'assistant', content: 'Olá 👋 Como estás hoje? Às vezes basta um pequeno passo para mudar o rumo do dia. Queres partilhar o que te está a preocupar, ou preferes uma frase motivacional para começar?' }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [dailyQuote, setDailyQuote] = useState('')
  const [favoriteQuotes, setFavoriteQuotes] = useState<string[]>([])
  const [todayChallenge, setTodayChallenge] = useState('')
  const [completedChallenges, setCompletedChallenges] = useState<string[]>([])
  const [userLevel, setUserLevel] = useState('Iniciante')
  const [points, setPoints] = useState(0)

  // Inicializar dados diários
  useEffect(() => {
    const today = new Date().toDateString()
    const savedDate = localStorage.getItem('lastVisit')
    
    if (savedDate !== today) {
      // Novo dia - gerar nova frase e desafio
      const randomQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)]
      const randomChallenge = dailyChallenges[Math.floor(Math.random() * dailyChallenges.length)]
      
      setDailyQuote(randomQuote)
      setTodayChallenge(randomChallenge)
      localStorage.setItem('lastVisit', today)
      localStorage.setItem('dailyQuote', randomQuote)
      localStorage.setItem('todayChallenge', randomChallenge)
    } else {
      // Mesmo dia - carregar dados salvos
      setDailyQuote(localStorage.getItem('dailyQuote') || motivationalQuotes[0])
      setTodayChallenge(localStorage.getItem('todayChallenge') || dailyChallenges[0])
    }

    // Carregar dados salvos
    const savedFavorites = localStorage.getItem('favoriteQuotes')
    const savedCompleted = localStorage.getItem('completedChallenges')
    const savedPoints = localStorage.getItem('points')
    
    if (savedFavorites) setFavoriteQuotes(JSON.parse(savedFavorites))
    if (savedCompleted) setCompletedChallenges(JSON.parse(savedCompleted))
    if (savedPoints) setPoints(parseInt(savedPoints))
  }, [])

  // Atualizar nível baseado nos pontos
  useEffect(() => {
    if (points >= 100) setUserLevel('Mind Master')
    else if (points >= 30) setUserLevel('Explorador')
    else setUserLevel('Iniciante')
  }, [points])

  const sendMessage = () => {
    if (!inputMessage.trim()) return

    const newMessages = [
      ...messages,
      { type: 'user', content: inputMessage },
      { type: 'assistant', content: assistantResponses[Math.floor(Math.random() * assistantResponses.length)] }
    ]
    
    setMessages(newMessages)
    setInputMessage('')
  }

  const addToFavorites = (quote: string) => {
    if (!favoriteQuotes.includes(quote)) {
      const newFavorites = [...favoriteQuotes, quote]
      setFavoriteQuotes(newFavorites)
      localStorage.setItem('favoriteQuotes', JSON.stringify(newFavorites))
    }
  }

  const completeChallenge = () => {
    if (!completedChallenges.includes(todayChallenge)) {
      const newCompleted = [...completedChallenges, todayChallenge]
      const newPoints = points + 10
      
      setCompletedChallenges(newCompleted)
      setPoints(newPoints)
      localStorage.setItem('completedChallenges', JSON.stringify(newCompleted))
      localStorage.setItem('points', newPoints.toString())
    }
  }

  const generateNewQuote = () => {
    const randomQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)]
    setDailyQuote(randomQuote)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-green-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-purple-100 px-6 py-4">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              ChangeMindset
            </h1>
            <p className="text-sm text-gray-600">Nível: {userLevel} • {points} pontos</p>
          </div>
          <div className="flex items-center gap-2">
            <Trophy className="w-6 h-6 text-yellow-500" />
            <span className="text-lg font-semibold text-gray-700">{points}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-md mx-auto pb-20">
        {/* Mentor Tab */}
        {activeTab === 'mentor' && (
          <div className="p-6 space-y-4">
            <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-purple-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full flex items-center justify-center">
                  <Heart className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">Teu Mentor Pessoal</h3>
                  <p className="text-sm text-gray-600">Sempre aqui para te ouvir</p>
                </div>
              </div>
              
              <div className="space-y-4 max-h-96 overflow-y-auto mb-4">
                {messages.map((message, index) => (
                  <div key={index} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-xs p-3 rounded-2xl ${
                      message.type === 'user' 
                        ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      <p className="text-sm">{message.content}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder="Partilha os teus pensamentos..."
                  className="flex-1 p-3 rounded-2xl border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-300 bg-white/80"
                />
                <button
                  onClick={sendMessage}
                  className="p-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-2xl hover:shadow-lg transition-all duration-300"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Frases Tab */}
        {activeTab === 'frases' && (
          <div className="p-6 space-y-6">
            {/* Frase do Dia */}
            <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-green-100">
              <div className="text-center">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Frase do Dia</h3>
                <p className="text-gray-700 text-lg leading-relaxed mb-6 italic">
                  "{dailyQuote}"
                </p>
                <div className="flex justify-center gap-3">
                  <button
                    onClick={() => addToFavorites(dailyQuote)}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-pink-400 to-red-400 text-white rounded-2xl hover:shadow-lg transition-all duration-300"
                  >
                    <Bookmark className="w-4 h-4" />
                    Favoritar
                  </button>
                  <button
                    onClick={generateNewQuote}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-400 to-teal-400 text-white rounded-2xl hover:shadow-lg transition-all duration-300"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Nova Frase
                  </button>
                </div>
              </div>
            </div>

            {/* Frases Favoritas */}
            {favoriteQuotes.length > 0 && (
              <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-pink-100">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-500" />
                  Tuas Favoritas
                </h3>
                <div className="space-y-3">
                  {favoriteQuotes.slice(-3).map((quote, index) => (
                    <div key={index} className="p-3 bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl border border-pink-200">
                      <p className="text-sm text-gray-700 italic">"{quote}"</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Desafios Tab */}
        {activeTab === 'desafios' && (
          <div className="p-6 space-y-6">
            {/* Desafio do Dia */}
            <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-blue-100">
              <div className="text-center">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center justify-center gap-2">
                  <Target className="w-5 h-5 text-blue-500" />
                  Desafio de Hoje
                </h3>
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  {todayChallenge}
                </p>
                <button
                  onClick={completeChallenge}
                  disabled={completedChallenges.includes(todayChallenge)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-2xl transition-all duration-300 mx-auto ${
                    completedChallenges.includes(todayChallenge)
                      ? 'bg-green-500 text-white cursor-not-allowed'
                      : 'bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:shadow-lg'
                  }`}
                >
                  <CheckCircle className="w-5 h-5" />
                  {completedChallenges.includes(todayChallenge) ? 'Concluído! +10 pontos' : 'Marcar como Concluído'}
                </button>
              </div>
            </div>

            {/* Progresso */}
            <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-yellow-100">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <Trophy className="w-5 h-5 text-yellow-500" />
                Teu Progresso
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-600">Nível Atual</span>
                    <span className="text-sm font-semibold text-gray-800">{userLevel}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-yellow-400 to-orange-400 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${Math.min((points % 30) / 30 * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl">
                    <p className="text-2xl font-bold text-blue-600">{points}</p>
                    <p className="text-sm text-gray-600">Pontos Totais</p>
                  </div>
                  <div className="p-3 bg-gradient-to-r from-green-50 to-teal-50 rounded-2xl">
                    <p className="text-2xl font-bold text-green-600">{completedChallenges.length}</p>
                    <p className="text-sm text-gray-600">Desafios Concluídos</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-sm border-t border-purple-100">
        <div className="max-w-md mx-auto flex justify-around py-4">
          <button
            onClick={() => setActiveTab('mentor')}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-2xl transition-all duration-300 ${
              activeTab === 'mentor' 
                ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg' 
                : 'text-gray-600 hover:text-purple-600'
            }`}
          >
            <MessageCircle className="w-6 h-6" />
            <span className="text-xs font-medium">Mentor</span>
          </button>
          
          <button
            onClick={() => setActiveTab('frases')}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-2xl transition-all duration-300 ${
              activeTab === 'frases' 
                ? 'bg-gradient-to-r from-pink-500 to-red-500 text-white shadow-lg' 
                : 'text-gray-600 hover:text-pink-600'
            }`}
          >
            <Heart className="w-6 h-6" />
            <span className="text-xs font-medium">Frases</span>
          </button>
          
          <button
            onClick={() => setActiveTab('desafios')}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-2xl transition-all duration-300 ${
              activeTab === 'desafios' 
                ? 'bg-gradient-to-r from-blue-500 to-green-500 text-white shadow-lg' 
                : 'text-gray-600 hover:text-blue-600'
            }`}
          >
            <Target className="w-6 h-6" />
            <span className="text-xs font-medium">Desafios</span>
          </button>
        </div>
      </div>
    </div>
  )
}