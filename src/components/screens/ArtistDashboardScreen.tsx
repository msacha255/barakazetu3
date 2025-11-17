import { ArrowLeft, TrendingUp, Users, Play, Heart, Download, MessageCircle, Calendar, Music, Filter, MapPin, BarChart3, Award } from 'lucide-react';
import { motion } from 'motion/react';
import { ScrollArea } from '../ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { useState } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface ArtistDashboardScreenProps {
  onBack: () => void;
  onNavigate: (screen: string, data?: any) => void;
}

export function ArtistDashboardScreen({ onBack, onNavigate }: ArtistDashboardScreenProps) {
  const [sortBy, setSortBy] = useState('date');
  const [dateFilter, setDateFilter] = useState('7days');

  // Mock Data
  const songs = [
    { id: 1, title: 'Amazing Grace', plays: 125000, likes: 8500, downloads: 3200, comments: 450, uploadDate: '2024-11-01', rank: 1, chartRank: 3 },
    { id: 2, title: 'Mungu Ni Mwema', plays: 98000, likes: 6200, downloads: 2800, comments: 320, uploadDate: '2024-10-15', rank: 2, chartRank: 7 },
    { id: 3, title: 'Holy Spirit', plays: 87000, likes: 5400, downloads: 2100, comments: 280, uploadDate: '2024-09-20', rank: 3, chartRank: 12 },
    { id: 4, title: 'Blessed Be', plays: 65000, likes: 4100, downloads: 1800, comments: 190, uploadDate: '2024-08-10', rank: 4, chartRank: 25 },
  ];

  const listenerData = [
    { date: 'Nov 8', listeners: 12500 },
    { date: 'Nov 9', listeners: 13200 },
    { date: 'Nov 10', listeners: 15800 },
    { date: 'Nov 11', listeners: 14300 },
    { date: 'Nov 12', listeners: 16700 },
    { date: 'Nov 13', listeners: 18200 },
    { date: 'Nov 14', listeners: 19500 },
  ];

  const playsData = [
    { name: 'Amazing Grace', plays: 125000 },
    { name: 'Mungu Ni Mwema', plays: 98000 },
    { name: 'Holy Spirit', plays: 87000 },
    { name: 'Blessed Be', plays: 65000 },
  ];

  const geographicData = [
    { country: 'Kenya', listeners: 45000, percentage: 45 },
    { country: 'Tanzania', listeners: 25000, percentage: 25 },
    { country: 'Uganda', listeners: 15000, percentage: 15 },
    { country: 'Rwanda', listeners: 10000, percentage: 10 },
    { country: 'Others', listeners: 5000, percentage: 5 },
  ];

  const COLORS = ['#00FF66', '#00CC52', '#00AA44', '#008836', '#006628'];

  const recentComments = [
    { id: 1, user: 'Sarah M.', song: 'Amazing Grace', comment: 'Beautiful worship song! 🙏', time: '2h ago', avatar: '👩' },
    { id: 2, user: 'John K.', song: 'Mungu Ni Mwema', comment: 'This blessed my soul today', time: '5h ago', avatar: '👨' },
    { id: 3, user: 'Grace L.', song: 'Holy Spirit', comment: 'Powerful message in this song', time: '1d ago', avatar: '👩‍🦱' },
  ];

  const totalStats = {
    totalPlays: songs.reduce((sum, song) => sum + song.plays, 0),
    totalLikes: songs.reduce((sum, song) => sum + song.likes, 0),
    totalDownloads: songs.reduce((sum, song) => sum + song.downloads, 0),
    totalComments: songs.reduce((sum, song) => sum + song.comments, 0),
  };

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Header */}
      <div className="px-6 pt-6 pb-4 glass glass-border bg-background/80 sticky top-0 z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={onBack}
              className="p-2 hover:bg-muted rounded-full transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </motion.button>
            <div>
              <h2>Artist Dashboard</h2>
              <p className="text-sm text-muted-foreground">
                Your performance analytics
              </p>
            </div>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-2 gap-3">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass glass-border rounded-2xl p-3 premium-shadow"
          >
            <div className="flex items-center gap-2 mb-1">
              <Play className="w-4 h-4 text-[#00FF66]" />
              <p className="text-xs text-muted-foreground">Total Plays</p>
            </div>
            <p className="text-xl">{(totalStats.totalPlays / 1000).toFixed(1)}K</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.05 }}
            className="glass glass-border rounded-2xl p-3 premium-shadow"
          >
            <div className="flex items-center gap-2 mb-1">
              <Heart className="w-4 h-4 text-red-500" />
              <p className="text-xs text-muted-foreground">Total Likes</p>
            </div>
            <p className="text-xl">{(totalStats.totalLikes / 1000).toFixed(1)}K</p>
          </motion.div>
        </div>
      </div>

      <Tabs defaultValue="overview" className="flex-1 flex flex-col">
        <TabsList className="w-full justify-start px-6 bg-transparent border-b overflow-x-auto">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="songs">Songs</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="comments">Comments</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="flex-1 mt-0">
          <ScrollArea className="h-full pb-32">
            <div className="px-6 py-4 space-y-6">
              {/* Listener Trend */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-[#00FF66]" />
                    Listeners Trend
                  </h3>
                  <Select value={dateFilter} onValueChange={setDateFilter}>
                    <SelectTrigger className="w-32 h-9 text-sm">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="7days">Last 7 days</SelectItem>
                      <SelectItem value="30days">Last 30 days</SelectItem>
                      <SelectItem value="90days">Last 90 days</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="glass glass-border rounded-2xl p-4 premium-shadow">
                  <ResponsiveContainer width="100%" height={200}>
                    <LineChart data={listenerData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                      <XAxis dataKey="date" stroke="#888" fontSize={12} />
                      <YAxis stroke="#888" fontSize={12} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'rgba(0, 0, 0, 0.8)',
                          border: 'none',
                          borderRadius: '8px',
                          color: '#fff',
                        }}
                      />
                      <Line type="monotone" dataKey="listeners" stroke="#00FF66" strokeWidth={3} dot={{ fill: '#00FF66', r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Top Songs Performance */}
              <div>
                <h3 className="mb-3">Top Performing Songs</h3>
                <div className="glass glass-border rounded-2xl p-4 premium-shadow">
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={playsData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                      <XAxis dataKey="name" stroke="#888" fontSize={11} angle={-15} textAnchor="end" height={80} />
                      <YAxis stroke="#888" fontSize={12} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'rgba(0, 0, 0, 0.8)',
                          border: 'none',
                          borderRadius: '8px',
                          color: '#fff',
                        }}
                      />
                      <Bar dataKey="plays" fill="#00FF66" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Quick Stats Grid */}
              <div className="grid grid-cols-2 gap-3">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="glass glass-border rounded-2xl p-4 premium-shadow"
                >
                  <Download className="w-6 h-6 text-blue-500 mb-2" />
                  <p className="text-sm text-muted-foreground mb-1">Downloads</p>
                  <p className="text-2xl">{(totalStats.totalDownloads / 1000).toFixed(1)}K</p>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="glass glass-border rounded-2xl p-4 premium-shadow"
                >
                  <MessageCircle className="w-6 h-6 text-purple-500 mb-2" />
                  <p className="text-sm text-muted-foreground mb-1">Comments</p>
                  <p className="text-2xl">{totalStats.totalComments}</p>
                </motion.div>
              </div>
            </div>
          </ScrollArea>
        </TabsContent>

        {/* Songs Tab */}
        <TabsContent value="songs" className="flex-1 mt-0">
          <ScrollArea className="h-full pb-32">
            <div className="px-6 py-4">
              {/* Sort Options */}
              <div className="flex items-center justify-between mb-4">
                <h3>Your Songs ({songs.length})</h3>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-40 h-9 text-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="date">Upload Date</SelectItem>
                    <SelectItem value="plays">Most Played</SelectItem>
                    <SelectItem value="rank">Ranking</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Songs List */}
              <div className="space-y-3">
                {songs.map((song, index) => (
                  <motion.div
                    key={song.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: 1.01 }}
                    className="glass glass-border rounded-2xl p-4 premium-shadow cursor-pointer"
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        song.rank === 1 ? 'bg-gradient-to-br from-yellow-400 to-yellow-600' :
                        song.rank === 2 ? 'bg-gradient-to-br from-gray-300 to-gray-500' :
                        song.rank === 3 ? 'bg-gradient-to-br from-orange-400 to-orange-600' :
                        'bg-muted'
                      }`}>
                        <span className="text-sm">{song.rank}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="truncate mb-1">{song.title}</p>
                        <div className="flex items-center gap-2 flex-wrap">
                          <Badge variant="outline" className="text-xs">
                            Rank #{song.rank}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            Chart #{song.chartRank}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            <Calendar className="w-3 h-3 inline mr-1" />
                            {new Date(song.uploadDate).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Song Stats */}
                    <div className="grid grid-cols-4 gap-2">
                      <div className="text-center p-2 bg-muted/50 rounded-lg">
                        <Play className="w-4 h-4 text-[#00FF66] mx-auto mb-1" />
                        <p className="text-xs text-muted-foreground">Plays</p>
                        <p className="text-sm">{(song.plays / 1000).toFixed(1)}K</p>
                      </div>
                      <div className="text-center p-2 bg-muted/50 rounded-lg">
                        <Heart className="w-4 h-4 text-red-500 mx-auto mb-1" />
                        <p className="text-xs text-muted-foreground">Likes</p>
                        <p className="text-sm">{(song.likes / 1000).toFixed(1)}K</p>
                      </div>
                      <div className="text-center p-2 bg-muted/50 rounded-lg">
                        <Download className="w-4 h-4 text-blue-500 mx-auto mb-1" />
                        <p className="text-xs text-muted-foreground">Downloads</p>
                        <p className="text-sm">{(song.downloads / 1000).toFixed(1)}K</p>
                      </div>
                      <div className="text-center p-2 bg-muted/50 rounded-lg">
                        <MessageCircle className="w-4 h-4 text-purple-500 mx-auto mb-1" />
                        <p className="text-xs text-muted-foreground">Comments</p>
                        <p className="text-sm">{song.comments}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </ScrollArea>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="flex-1 mt-0">
          <ScrollArea className="h-full pb-32">
            <div className="px-6 py-4 space-y-6">
              {/* Geographic Coverage */}
              <div>
                <h3 className="mb-3 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#00FF66]" />
                  Geographic Coverage
                </h3>
                <div className="glass glass-border rounded-2xl p-4 premium-shadow">
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie
                        data={geographicData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percentage }) => `${name} ${percentage}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="listeners"
                      >
                        {geographicData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'rgba(0, 0, 0, 0.8)',
                          border: 'none',
                          borderRadius: '8px',
                          color: '#fff',
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>

                  {/* Legend */}
                  <div className="space-y-2 mt-4">
                    {geographicData.map((entry, index) => (
                      <div key={entry.country} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div
                            className="w-4 h-4 rounded"
                            style={{ backgroundColor: COLORS[index % COLORS.length] }}
                          />
                          <span className="text-sm">{entry.country}</span>
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {(entry.listeners / 1000).toFixed(1)}K listeners
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Chart Positions */}
              <div>
                <h3 className="mb-3 flex items-center gap-2">
                  <Award className="w-5 h-5 text-yellow-500" />
                  Chart Positions
                </h3>
                <div className="space-y-2">
                  {songs.slice(0, 3).map((song) => (
                    <div
                      key={song.id}
                      className="glass glass-border rounded-xl p-3 premium-shadow"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1 min-w-0">
                          <p className="truncate text-sm mb-1">{song.title}</p>
                          <p className="text-xs text-muted-foreground">
                            Your Rank: #{song.rank} • Overall Chart: #{song.chartRank}
                          </p>
                        </div>
                        <TrendingUp className="w-5 h-5 text-green-500" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollArea>
        </TabsContent>

        {/* Comments Tab */}
        <TabsContent value="comments" className="flex-1 mt-0">
          <ScrollArea className="h-full pb-32">
            <div className="px-6 py-4">
              <div className="flex items-center justify-between mb-4">
                <h3>Recent Comments ({totalStats.totalComments})</h3>
              </div>

              <div className="space-y-3">
                {recentComments.map((comment, index) => (
                  <motion.div
                    key={comment.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="glass glass-border rounded-2xl p-4 premium-shadow"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-[#00FF66] to-[#00CC52] rounded-full flex items-center justify-center text-lg flex-shrink-0">
                        {comment.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="truncate">{comment.user}</p>
                          <span className="text-xs text-muted-foreground">•</span>
                          <span className="text-xs text-muted-foreground">{comment.time}</span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-1">on "{comment.song}"</p>
                        <p className="text-sm">{comment.comment}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </ScrollArea>
        </TabsContent>
      </Tabs>
    </div>
  );
}
