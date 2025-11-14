"use client"

import { useState } from "react"
import { Activity, TrendingUp, Target, Calendar, Dumbbell, Heart, Timer, Award, Plus, ChevronRight } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"

export default function AthletePerformanceApp() {
  const [selectedTab, setSelectedTab] = useState("dashboard")

  // Dados simulados
  const weeklyStats = {
    workouts: 5,
    totalTime: 420, // minutos
    caloriesBurned: 2850,
    avgHeartRate: 145
  }

  const recentWorkouts = [
    { id: 1, name: "Treino de Velocidade", date: "Hoje", duration: 45, intensity: "Alta", completed: true },
    { id: 2, name: "Força e Resistência", date: "Ontem", duration: 60, intensity: "Média", completed: true },
    { id: 3, name: "Cardio HIIT", date: "2 dias atrás", duration: 30, intensity: "Alta", completed: true },
  ]

  const goals = [
    { id: 1, title: "Melhorar tempo de corrida", progress: 65, target: "Sub 40min nos 10km" },
    { id: 2, title: "Aumentar força", progress: 45, target: "Levantar 100kg no supino" },
    { id: 3, title: "Flexibilidade", progress: 80, target: "Tocar os pés sem dobrar joelhos" },
  ]

  const workoutPlans = [
    { 
      id: 1, 
      name: "Explosão de Velocidade", 
      category: "Velocidade",
      duration: "45 min",
      difficulty: "Alta",
      exercises: 8,
      color: "from-orange-400 to-red-500"
    },
    { 
      id: 2, 
      name: "Força Total", 
      category: "Força",
      duration: "60 min",
      difficulty: "Média",
      exercises: 10,
      color: "from-blue-500 to-indigo-600"
    },
    { 
      id: 3, 
      name: "Resistência Cardio", 
      category: "Cardio",
      duration: "40 min",
      difficulty: "Média",
      exercises: 6,
      color: "from-emerald-400 to-teal-600"
    },
    { 
      id: 4, 
      name: "Mobilidade e Flexibilidade", 
      category: "Flexibilidade",
      duration: "30 min",
      difficulty: "Baixa",
      exercises: 12,
      color: "from-purple-500 to-pink-500"
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      {/* Header */}
      <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-50 backdrop-blur-sm bg-white/90 dark:bg-slate-900/90">
        <div className="container mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-orange-400 to-red-500 p-2 rounded-xl shadow-lg">
                <Activity className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">AthleteMax</h1>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Maximize seu potencial</p>
              </div>
            </div>
            <Button className="bg-gradient-to-r from-orange-400 to-red-500 hover:from-orange-500 hover:to-red-600 text-white shadow-lg hover:shadow-xl transition-all duration-300">
              <Plus className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Novo Treino</span>
              <span className="sm:hidden">Novo</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 sm:px-6 lg:px-8 sm:py-8">
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 gap-2 bg-white dark:bg-slate-900 p-1 rounded-xl shadow-md">
            <TabsTrigger value="dashboard" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-400 data-[state=active]:to-red-500 data-[state=active]:text-white rounded-lg transition-all duration-300">
              <Activity className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Dashboard</span>
              <span className="sm:hidden">Home</span>
            </TabsTrigger>
            <TabsTrigger value="workouts" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-indigo-600 data-[state=active]:text-white rounded-lg transition-all duration-300">
              <Dumbbell className="w-4 h-4 mr-2" />
              Treinos
            </TabsTrigger>
            <TabsTrigger value="progress" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-400 data-[state=active]:to-teal-600 data-[state=active]:text-white rounded-lg transition-all duration-300">
              <TrendingUp className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Progresso</span>
              <span className="sm:hidden">Stats</span>
            </TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              <Card className="bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-950/20 dark:to-red-950/20 border-orange-200 dark:border-orange-900/30 hover:shadow-xl transition-all duration-300">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
                    <Dumbbell className="w-4 h-4 text-orange-500" />
                    Treinos
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">{weeklyStats.workouts}</div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Esta semana</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 border-blue-200 dark:border-blue-900/30 hover:shadow-xl transition-all duration-300">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
                    <Timer className="w-4 h-4 text-blue-500" />
                    Tempo
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">{weeklyStats.totalTime}</div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Minutos totais</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/20 dark:to-teal-950/20 border-emerald-200 dark:border-emerald-900/30 hover:shadow-xl transition-all duration-300">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
                    <Activity className="w-4 h-4 text-emerald-500" />
                    Calorias
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">{weeklyStats.caloriesBurned}</div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Queimadas</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20 border-purple-200 dark:border-purple-900/30 hover:shadow-xl transition-all duration-300">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
                    <Heart className="w-4 h-4 text-purple-500" />
                    FC Média
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">{weeklyStats.avgHeartRate}</div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">BPM</p>
                </CardContent>
              </Card>
            </div>

            {/* Goals Section */}
            <Card className="shadow-xl border-slate-200 dark:border-slate-800">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2 text-slate-900 dark:text-slate-100">
                      <Target className="w-5 h-5 text-orange-500" />
                      Metas Ativas
                    </CardTitle>
                    <CardDescription>Acompanhe seu progresso</CardDescription>
                  </div>
                  <Button variant="outline" size="sm" className="hover:bg-orange-50 dark:hover:bg-orange-950/20">
                    Ver todas
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {goals.map((goal) => (
                  <div key={goal.id} className="space-y-2 p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-900 transition-all duration-300">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold text-slate-900 dark:text-slate-100">{goal.title}</h4>
                      <Badge variant="secondary" className="bg-gradient-to-r from-orange-400 to-red-500 text-white border-0">
                        {goal.progress}%
                      </Badge>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{goal.target}</p>
                    <Progress value={goal.progress} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Recent Workouts */}
            <Card className="shadow-xl border-slate-200 dark:border-slate-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-slate-900 dark:text-slate-100">
                  <Calendar className="w-5 h-5 text-blue-500" />
                  Treinos Recentes
                </CardTitle>
                <CardDescription>Seus últimos treinos completados</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {recentWorkouts.map((workout) => (
                  <div key={workout.id} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-900 transition-all duration-300 cursor-pointer group">
                    <div className="flex items-center gap-4">
                      <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-3 rounded-xl shadow-md group-hover:shadow-lg transition-all duration-300">
                        <Dumbbell className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-900 dark:text-slate-100">{workout.name}</h4>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-sm text-slate-600 dark:text-slate-400">{workout.date}</span>
                          <Badge variant="outline" className="text-xs">{workout.duration} min</Badge>
                          <Badge 
                            variant="outline" 
                            className={`text-xs ${
                              workout.intensity === "Alta" 
                                ? "border-red-500 text-red-600 dark:text-red-400" 
                                : "border-blue-500 text-blue-600 dark:text-blue-400"
                            }`}
                          >
                            {workout.intensity}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors" />
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Workouts Tab */}
          <TabsContent value="workouts" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">Planos de Treino</h2>
                <p className="text-slate-600 dark:text-slate-400 mt-1">Escolha o treino ideal para hoje</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {workoutPlans.map((plan) => (
                <Card key={plan.id} className="overflow-hidden hover:shadow-2xl transition-all duration-300 group cursor-pointer border-slate-200 dark:border-slate-800">
                  <div className={`h-2 bg-gradient-to-r ${plan.color}`} />
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-xl text-slate-900 dark:text-slate-100 group-hover:text-orange-500 transition-colors">
                          {plan.name}
                        </CardTitle>
                        <CardDescription className="mt-2 flex items-center gap-2">
                          <Badge variant="secondary">{plan.category}</Badge>
                          <Badge variant="outline">{plan.difficulty}</Badge>
                        </CardDescription>
                      </div>
                      <div className={`bg-gradient-to-br ${plan.color} p-3 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        <Dumbbell className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-400">
                      <div className="flex items-center gap-2">
                        <Timer className="w-4 h-4" />
                        <span>{plan.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Activity className="w-4 h-4" />
                        <span>{plan.exercises} exercícios</span>
                      </div>
                    </div>
                    <Button className={`w-full mt-4 bg-gradient-to-r ${plan.color} hover:shadow-xl transition-all duration-300 text-white border-0`}>
                      Iniciar Treino
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Progress Tab */}
          <TabsContent value="progress" className="space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">Seu Progresso</h2>
              <p className="text-slate-600 dark:text-slate-400 mt-1">Acompanhe sua evolução ao longo do tempo</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="shadow-xl border-slate-200 dark:border-slate-800">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-slate-900 dark:text-slate-100">
                    <TrendingUp className="w-5 h-5 text-emerald-500" />
                    Evolução Semanal
                  </CardTitle>
                  <CardDescription>Últimas 4 semanas</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { week: "Semana 1", workouts: 3, progress: 60 },
                    { week: "Semana 2", workouts: 4, progress: 80 },
                    { week: "Semana 3", workouts: 5, progress: 100 },
                    { week: "Semana 4", workouts: 5, progress: 100 },
                  ].map((week, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{week.week}</span>
                        <span className="text-sm text-slate-600 dark:text-slate-400">{week.workouts} treinos</span>
                      </div>
                      <Progress value={week.progress} className="h-2" />
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="shadow-xl border-slate-200 dark:border-slate-800">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-slate-900 dark:text-slate-100">
                    <Award className="w-5 h-5 text-yellow-500" />
                    Conquistas
                  </CardTitle>
                  <CardDescription>Seus marcos alcançados</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { title: "Primeira Semana Completa", icon: "🎯", unlocked: true },
                    { title: "10 Treinos Completados", icon: "💪", unlocked: true },
                    { title: "Sequência de 7 Dias", icon: "🔥", unlocked: true },
                    { title: "Meta de Velocidade", icon: "⚡", unlocked: false },
                  ].map((achievement, index) => (
                    <div 
                      key={index} 
                      className={`flex items-center gap-4 p-4 rounded-xl transition-all duration-300 ${
                        achievement.unlocked 
                          ? "bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-950/20 dark:to-orange-950/20 border border-yellow-200 dark:border-yellow-900/30" 
                          : "bg-slate-50 dark:bg-slate-900/50 opacity-50"
                      }`}
                    >
                      <div className="text-3xl">{achievement.icon}</div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-slate-900 dark:text-slate-100">{achievement.title}</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                          {achievement.unlocked ? "Desbloqueado!" : "Bloqueado"}
                        </p>
                      </div>
                      {achievement.unlocked && (
                        <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white border-0">
                          ✓
                        </Badge>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
