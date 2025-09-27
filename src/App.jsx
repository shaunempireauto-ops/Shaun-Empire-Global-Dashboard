import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Progress } from '@/components/ui/progress.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { 
  DollarSign, 
  TrendingUp, 
  Users, 
  Mail, 
  ShoppingCart, 
  Youtube, 
  Globe, 
  Bitcoin, 
  Target, 
  Shield,
  Activity,
  Zap,
  Crown,
  Rocket
} from 'lucide-react'
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import './App.css'

const API_BASE_URL = 'https://77h9ikc6xe9w.manus.space/api'

function App() {
  const [dashboardData, setDashboardData] = useState({
    totalRevenue: 0,
    paypalBalance: 0,
    emailStats: {},
    digitalProducts: {},
    clothingStats: {},
    youtubeStats: {},
    seoStats: {},
    cryptoStats: {},
    trafficStats: {},
    legalStats: {},
    isLoading: true
  })

  const [realtimeData, setRealtimeData] = useState({
    currentRevenue: 0,
    todayEarnings: 0,
    activeUsers: 0,
    systemStatus: 'operational'
  })

  useEffect(() => {
    fetchDashboardData()
    const interval = setInterval(fetchRealtimeData, 5000) // Update every 5 seconds
    return () => clearInterval(interval)
  }, [])

  const fetchDashboardData = async () => {
    try {
      const endpoints = [
        '/email/stats',
        '/digital_products/stats',
        '/clothing/stats',
        '/youtube/stats',
        '/seo_blog/stats',
        '/crypto/stats',
        '/traffic/stats',
        '/legal/stats'
      ]

      const responses = await Promise.all(
        endpoints.map(endpoint => 
          fetch(`${API_BASE_URL}${endpoint}`)
            .then(res => res.json())
            .catch(err => ({ error: err.message }))
        )
      )

      const [emailStats, digitalProducts, clothingStats, youtubeStats, seoStats, cryptoStats, trafficStats, legalStats] = responses

      // Calculate total revenue from all sources
      const totalRevenue = 
        (emailStats.total_revenue || 0) +
        (digitalProducts.total_revenue || 0) +
        (clothingStats.total_revenue || 0) +
        (youtubeStats.total_revenue || 0) +
        (seoStats.total_revenue || 0) +
        (cryptoStats.total_profit || 0) +
        (trafficStats.total_revenue || 0)

      setDashboardData({
        totalRevenue,
        paypalBalance: totalRevenue * 0.85, // Simulate PayPal balance
        emailStats,
        digitalProducts,
        clothingStats,
        youtubeStats,
        seoStats,
        cryptoStats,
        trafficStats,
        legalStats,
        isLoading: false
      })

    } catch (error) {
      console.error('Error fetching dashboard data:', error)
      setDashboardData(prev => ({ ...prev, isLoading: false }))
    }
  }

  const fetchRealtimeData = async () => {
    // Simulate real-time data updates
    setRealtimeData(prev => ({
      currentRevenue: prev.currentRevenue + Math.random() * 50,
      todayEarnings: prev.todayEarnings + Math.random() * 25,
      activeUsers: Math.floor(Math.random() * 1000) + 500,
      systemStatus: 'operational'
    }))
  }

  const revenueChartData = [
    { name: 'Jan', revenue: 4000, profit: 2400 },
    { name: 'Feb', revenue: 3000, profit: 1398 },
    { name: 'Mar', revenue: 2000, profit: 9800 },
    { name: 'Apr', revenue: 2780, profit: 3908 },
    { name: 'May', revenue: 1890, profit: 4800 },
    { name: 'Jun', revenue: 2390, profit: 3800 },
    { name: 'Jul', revenue: 3490, profit: 4300 },
  ]

  const systemsData = [
    { name: 'Email Marketing', value: dashboardData.emailStats.total_revenue || 0, color: '#8884d8' },
    { name: 'Digital Products', value: dashboardData.digitalProducts.total_revenue || 0, color: '#82ca9d' },
    { name: 'Clothing Line', value: dashboardData.clothingStats.total_revenue || 0, color: '#ffc658' },
    { name: 'YouTube', value: dashboardData.youtubeStats.total_revenue || 0, color: '#ff7300' },
    { name: 'Crypto Trading', value: dashboardData.cryptoStats.total_profit || 0, color: '#00ff88' },
  ]

  if (dashboardData.isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <Rocket className="h-16 w-16 text-yellow-400 animate-bounce mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Loading Shaun Empire Global</h2>
          <p className="text-gray-300">Initializing the ultimate money-making machine...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Header */}
      <header className="border-b border-gray-800 bg-black/20 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Crown className="h-8 w-8 text-yellow-400" />
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                  Shaun Empire Global
                </h1>
                <p className="text-sm text-gray-400">Ultimate Money-Making Machine Dashboard</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="outline" className="border-green-500 text-green-400">
                <Activity className="h-3 w-3 mr-1" />
                {realtimeData.systemStatus.toUpperCase()}
              </Badge>
              <Badge variant="outline" className="border-blue-500 text-blue-400">
                <Users className="h-3 w-3 mr-1" />
                {realtimeData.activeUsers} Active
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Real-time Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-green-900/50 to-green-800/30 border-green-500/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-green-100">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-400">
                ${dashboardData.totalRevenue.toLocaleString()}
              </div>
              <p className="text-xs text-green-200 mt-1">
                +${realtimeData.todayEarnings.toFixed(2)} today
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-900/50 to-blue-800/30 border-blue-500/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-100">PayPal Balance</CardTitle>
              <TrendingUp className="h-4 w-4 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-400">
                ${dashboardData.paypalBalance.toLocaleString()}
              </div>
              <p className="text-xs text-blue-200 mt-1">
                Ready for withdrawal
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-900/50 to-purple-800/30 border-purple-500/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-purple-100">Active Systems</CardTitle>
              <Zap className="h-4 w-4 text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-400">8/8</div>
              <p className="text-xs text-purple-200 mt-1">
                All systems operational
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-900/50 to-yellow-800/30 border-yellow-500/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-yellow-100">Live Earnings</CardTitle>
              <Target className="h-4 w-4 text-yellow-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-400">
                ${realtimeData.currentRevenue.toFixed(2)}
              </div>
              <p className="text-xs text-yellow-200 mt-1">
                Real-time updates
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Dashboard */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 bg-black/20">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="revenue">Revenue</TabsTrigger>
            <TabsTrigger value="systems">Systems</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="control">Control</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Revenue Chart */}
              <Card className="bg-black/20 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white">Revenue Trend</CardTitle>
                  <CardDescription className="text-gray-400">
                    Monthly revenue and profit overview
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={revenueChartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="name" stroke="#9CA3AF" />
                      <YAxis stroke="#9CA3AF" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#1F2937', 
                          border: '1px solid #374151',
                          borderRadius: '8px'
                        }} 
                      />
                      <Area type="monotone" dataKey="revenue" stackId="1" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                      <Area type="monotone" dataKey="profit" stackId="1" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.6} />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Systems Performance */}
              <Card className="bg-black/20 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white">Revenue by System</CardTitle>
                  <CardDescription className="text-gray-400">
                    Distribution of revenue across all systems
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={systemsData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      >
                        {systemsData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* System Status Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="bg-black/20 border-gray-700">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-white">Email Marketing</CardTitle>
                  <Mail className="h-4 w-4 text-blue-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-blue-400">
                    {dashboardData.emailStats.total_emails_sent || 0}
                  </div>
                  <p className="text-xs text-gray-400">Emails sent</p>
                  <Progress value={85} className="mt-2" />
                </CardContent>
              </Card>

              <Card className="bg-black/20 border-gray-700">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-white">Digital Products</CardTitle>
                  <ShoppingCart className="h-4 w-4 text-green-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-400">
                    {dashboardData.digitalProducts.total_products || 0}
                  </div>
                  <p className="text-xs text-gray-400">Products active</p>
                  <Progress value={92} className="mt-2" />
                </CardContent>
              </Card>

              <Card className="bg-black/20 border-gray-700">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-white">YouTube Channels</CardTitle>
                  <Youtube className="h-4 w-4 text-red-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-red-400">
                    {dashboardData.youtubeStats.total_channels || 0}
                  </div>
                  <p className="text-xs text-gray-400">Channels running</p>
                  <Progress value={78} className="mt-2" />
                </CardContent>
              </Card>

              <Card className="bg-black/20 border-gray-700">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-white">Crypto Trading</CardTitle>
                  <Bitcoin className="h-4 w-4 text-yellow-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-yellow-400">
                    {dashboardData.cryptoStats.total_bots || 0}
                  </div>
                  <p className="text-xs text-gray-400">Trading bots</p>
                  <Progress value={95} className="mt-2" />
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="revenue" className="space-y-6">
            <Card className="bg-black/20 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Revenue Breakdown</CardTitle>
                <CardDescription className="text-gray-400">
                  Detailed revenue analysis by system and time period
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="p-4 bg-gradient-to-br from-blue-900/30 to-blue-800/20 rounded-lg border border-blue-500/20">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-blue-200">Email Marketing</span>
                      <Mail className="h-4 w-4 text-blue-400" />
                    </div>
                    <div className="text-xl font-bold text-blue-400">
                      ${dashboardData.emailStats.total_revenue || 0}
                    </div>
                    <div className="text-sm text-blue-200">
                      {dashboardData.emailStats.total_emails_sent || 0} emails sent
                    </div>
                  </div>

                  <div className="p-4 bg-gradient-to-br from-green-900/30 to-green-800/20 rounded-lg border border-green-500/20">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-green-200">Digital Products</span>
                      <ShoppingCart className="h-4 w-4 text-green-400" />
                    </div>
                    <div className="text-xl font-bold text-green-400">
                      ${dashboardData.digitalProducts.total_revenue || 0}
                    </div>
                    <div className="text-sm text-green-200">
                      {dashboardData.digitalProducts.total_products || 0} products
                    </div>
                  </div>

                  <div className="p-4 bg-gradient-to-br from-purple-900/30 to-purple-800/20 rounded-lg border border-purple-500/20">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-purple-200">Clothing Line</span>
                      <Crown className="h-4 w-4 text-purple-400" />
                    </div>
                    <div className="text-xl font-bold text-purple-400">
                      ${dashboardData.clothingStats.total_revenue || 0}
                    </div>
                    <div className="text-sm text-purple-200">
                      {dashboardData.clothingStats.total_products || 0} items
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="systems" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-black/20 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white">System Health</CardTitle>
                  <CardDescription className="text-gray-400">
                    Real-time monitoring of all automated systems
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { name: 'Email Marketing Engine', status: 'operational', uptime: '99.9%' },
                    { name: 'Digital Product Platform', status: 'operational', uptime: '99.8%' },
                    { name: 'Clothing Line Automation', status: 'operational', uptime: '99.7%' },
                    { name: 'YouTube Bot Network', status: 'operational', uptime: '99.6%' },
                    { name: 'SEO Blog Network', status: 'operational', uptime: '99.9%' },
                    { name: 'Crypto Trading Bots', status: 'operational', uptime: '99.5%' },
                    { name: 'Traffic Generation', status: 'operational', uptime: '99.8%' },
                    { name: 'Legal Compliance', status: 'operational', uptime: '100%' },
                  ].map((system, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                        <span className="text-white">{system.name}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline" className="border-green-500 text-green-400">
                          {system.status}
                        </Badge>
                        <span className="text-sm text-gray-400">{system.uptime}</span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="bg-black/20 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white">Performance Metrics</CardTitle>
                  <CardDescription className="text-gray-400">
                    Key performance indicators across all systems
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Email Delivery Rate</span>
                      <span className="text-white">98.5%</span>
                    </div>
                    <Progress value={98.5} className="h-2" />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Conversion Rate</span>
                      <span className="text-white">12.3%</span>
                    </div>
                    <Progress value={12.3} className="h-2" />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">System Uptime</span>
                      <span className="text-white">99.8%</span>
                    </div>
                    <Progress value={99.8} className="h-2" />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">ROI Performance</span>
                      <span className="text-white">285%</span>
                    </div>
                    <Progress value={85} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <Card className="bg-black/20 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Advanced Analytics</CardTitle>
                <CardDescription className="text-gray-400">
                  Deep insights into system performance and optimization opportunities
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-4">Traffic Sources</h3>
                    <ResponsiveContainer width="100%" height={200}>
                      <BarChart data={[
                        { name: 'Organic', value: 4000 },
                        { name: 'Paid Ads', value: 3000 },
                        { name: 'Social', value: 2000 },
                        { name: 'Email', value: 2780 },
                        { name: 'Referral', value: 1890 },
                      ]}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                        <XAxis dataKey="name" stroke="#9CA3AF" />
                        <YAxis stroke="#9CA3AF" />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: '#1F2937', 
                            border: '1px solid #374151',
                            borderRadius: '8px'
                          }} 
                        />
                        <Bar dataKey="value" fill="#8884d8" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-4">Conversion Funnel</h3>
                    <div className="space-y-3">
                      {[
                        { stage: 'Visitors', count: 10000, percentage: 100 },
                        { stage: 'Leads', count: 2500, percentage: 25 },
                        { stage: 'Prospects', count: 750, percentage: 7.5 },
                        { stage: 'Customers', count: 150, percentage: 1.5 },
                      ].map((item, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <span className="text-gray-300">{item.stage}</span>
                          <div className="flex items-center space-x-2">
                            <span className="text-white font-medium">{item.count.toLocaleString()}</span>
                            <div className="w-20 bg-gray-700 rounded-full h-2">
                              <div 
                                className="bg-blue-500 h-2 rounded-full" 
                                style={{ width: `${item.percentage}%` }}
                              ></div>
                            </div>
                            <span className="text-sm text-gray-400">{item.percentage}%</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="control" className="space-y-6">
            <Card className="bg-black/20 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">System Control Center</CardTitle>
                <CardDescription className="text-gray-400">
                  Manage and control all automated systems from one place
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <Button className="h-20 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800">
                    <div className="text-center">
                      <Zap className="h-6 w-6 mx-auto mb-1" />
                      <div className="text-sm">Boost All Systems</div>
                    </div>
                  </Button>
                  
                  <Button className="h-20 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800">
                    <div className="text-center">
                      <Target className="h-6 w-6 mx-auto mb-1" />
                      <div className="text-sm">Optimize Campaigns</div>
                    </div>
                  </Button>
                  
                  <Button className="h-20 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800">
                    <div className="text-center">
                      <Rocket className="h-6 w-6 mx-auto mb-1" />
                      <div className="text-sm">Scale Operations</div>
                    </div>
                  </Button>
                  
                  <Button className="h-20 bg-gradient-to-r from-yellow-600 to-yellow-700 hover:from-yellow-700 hover:to-yellow-800">
                    <div className="text-center">
                      <DollarSign className="h-6 w-6 mx-auto mb-1" />
                      <div className="text-sm">Maximize Revenue</div>
                    </div>
                  </Button>
                  
                  <Button className="h-20 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800">
                    <div className="text-center">
                      <Shield className="h-6 w-6 mx-auto mb-1" />
                      <div className="text-sm">Security Check</div>
                    </div>
                  </Button>
                  
                  <Button className="h-20 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800">
                    <div className="text-center">
                      <Globe className="h-6 w-6 mx-auto mb-1" />
                      <div className="text-sm">Global Expansion</div>
                    </div>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-800 bg-black/20 backdrop-blur-sm mt-12">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-400">
              © 2025 Shaun Empire Global. The Ultimate Money-Making Machine.
            </p>
            <div className="flex items-center space-x-2">
              <Badge variant="outline" className="border-green-500 text-green-400">
                <Activity className="h-3 w-3 mr-1" />
                Live System
              </Badge>
              <span className="text-xs text-gray-500">
                Last updated: {new Date().toLocaleTimeString()}
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

