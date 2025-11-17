import { ArrowLeft, Music2, Upload, BarChart3, TrendingUp, Users, Play, Heart, Download, MessageCircle, Calendar, Clock, Award, Star, MapPin, Eye, ChevronRight, Image as ImageIcon, FileAudio, Tag, Lock, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { ScrollArea } from '../ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Card } from '../ui/card';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface ArtistHubScreenProps {
  onBack: () => void;
  onNavigate: (screen: string, data?: any) => void;
}

export function ArtistHubScreen({ onBack, onNavigate }: ArtistHubScreenProps) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [uploadStep, setUploadStep] = useState(1);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [selectedMoods, setSelectedMoods] = useState<string[]>([]);
  const [releaseType, setReleaseType] = useState('new');
  const [privacyType, setPrivacyType] = useState('public');

  // Mock data
  const listenerData = [
    { day: 'Mon', listeners: 1200 },
    { day: 'Tue', listeners: 1800 },
    { day: 'Wed', listeners: 1500 },
    { day: 'Thu', listeners: 2100 },
    { day: 'Fri', listeners: 2400 },
    { day: 'Sat', listeners: 3200 },
    { day: 'Sun', listeners: 2800 },
  ];

  const topSongsData = [
    { name: 'Bwana Ni Mwema', plays: 45000 },
    { name: 'Neema Yako', plays: 38000 },
    { name: 'Nitaimba', plays: 32000 },
    { name: 'Hallelujah', plays: 28000 },
    { name: 'Mungu Wangu', plays: 25000 },
  ];

  const geoData = [
    { name: 'Kenya', value: 45, color: '#00FF66' },
    { name: 'Tanzania', value: 25, color: '#00CC52' },
    { name: 'Uganda', value: 15, color: '#00AA44' },
    { name: 'Rwanda', value: 10, color: '#008836' },
    { name: 'Others', value: 5, color: '#006628' },
  ];

  const mySongs = [
    {
      id: 1,
      title: 'Bwana Ni Mwema',
      plays: 45000,
      likes: 3200,
      downloads: 1200,
      comments: 450,
      rank: 1,
      chartPosition: 3,
      uploadDate: '2024-11-10',
    },
    {
      id: 2,
      title: 'Neema Yako',
      plays: 38000,
      likes: 2800,
      downloads: 980,
      comments: 380,
      rank: 2,
      chartPosition: 7,
      uploadDate: '2024-11-05',
    },
    {
      id: 3,
      title: 'Nitaimba',
      plays: 32000,
      likes: 2400,
      downloads: 850,
      comments: 320,
      rank: 3,
      chartPosition: 12,
      uploadDate: '2024-10-28',
    },
  ];

  const recentComments = [
    {
      id: 1,
      user: 'Grace Mwangi',
      avatar: '👩',
      comment: 'This song has touched my soul! God bless you.',
      song: 'Bwana Ni Mwema',
      time: '2 hours ago',
    },
    {
      id: 2,
      user: 'John Kamau',
      avatar: '👨',
      comment: 'Amazing worship! Playing on repeat 🙏',
      song: 'Neema Yako',
      time: '5 hours ago',
    },
  ];

  const genres = ['Gospel', 'Choir', 'Qaswida', 'Praise & Worship', 'Hymns', 'Instrumental'];
  const moods = ['Joyful', 'Peaceful', 'Powerful', 'Contemplative', 'Celebratory', 'Reverent'];

  const toggleGenre = (genre: string) => {
    setSelectedGenres(prev =>
      prev.includes(genre) ? prev.filter(g => g !== genre) : [...prev, genre]
    );
  };

  const toggleMood = (mood: string) => {
    setSelectedMoods(prev =>
      prev.includes(mood) ? prev.filter(m => m !== mood) : [...prev, mood]
    );
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      // Simulate upload progress
      let progress = 0;
      const interval = setInterval(() => {
        progress += 10;
        setUploadProgress(progress);
        if (progress >= 100) {
          clearInterval(interval);
        }
      }, 200);
    }
  };

  const getRankColor = (rank: number) => {
    if (rank === 1) return 'text-yellow-500';
    if (rank === 2) return 'text-gray-400';
    if (rank === 3) return 'text-orange-600';
    return 'text-gray-500';
  };

  const getRankIcon = (rank: number) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return `#${rank}`;
  };

  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 30, stiffness: 300 }}
      className="h-full flex flex-col bg-background"
    >
      {/* Header */}
      <div className="glass glass-border px-6 py-4">
        <div className="flex items-center gap-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onBack}
            className="p-2 -ml-2 hover:bg-muted rounded-full transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </motion.button>
          <div className="flex-1">
            <h1 className="text-xl">Artist Hub</h1>
            <p className="text-sm text-muted-foreground">Manage your music career</p>
          </div>
          <div className="w-10 h-10 bg-gradient-to-br from-[#00FF66] to-[#00CC52] rounded-full flex items-center justify-center">
            <Music2 className="w-5 h-5 text-black" />
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mt-4">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex-1 py-2 px-4 rounded-xl transition-all ${
              activeTab === 'dashboard'
                ? 'bg-[#00FF66] text-black'
                : 'bg-muted text-muted-foreground'
            }`}
          >
            <BarChart3 className="w-4 h-4 inline-block mr-2" />
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab('upload')}
            className={`flex-1 py-2 px-4 rounded-xl transition-all ${
              activeTab === 'upload'
                ? 'bg-[#00FF66] text-black'
                : 'bg-muted text-muted-foreground'
            }`}
          >
            <Upload className="w-4 h-4 inline-block mr-2" />
            Upload
          </button>
        </div>
      </div>

      <ScrollArea className="flex-1">
        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' ? (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="p-6 space-y-6"
            >
              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-3">
                <Card className="p-4 glass glass-border">
                  <div className="flex items-start justify-between mb-2">
                    <Play className="w-5 h-5 text-[#00FF66]" />
                    <TrendingUp className="w-4 h-4 text-green-500" />
                  </div>
                  <p className="text-2xl mb-1">168K</p>
                  <p className="text-sm text-muted-foreground">Total Plays</p>
                </Card>
                <Card className="p-4 glass glass-border">
                  <div className="flex items-start justify-between mb-2">
                    <Heart className="w-5 h-5 text-red-500" />
                    <TrendingUp className="w-4 h-4 text-green-500" />
                  </div>
                  <p className="text-2xl mb-1">12.4K</p>
                  <p className="text-sm text-muted-foreground">Total Likes</p>
                </Card>
                <Card className="p-4 glass glass-border">
                  <div className="flex items-start justify-between mb-2">
                    <Download className="w-5 h-5 text-blue-500" />
                    <TrendingUp className="w-4 h-4 text-green-500" />
                  </div>
                  <p className="text-2xl mb-1">5.2K</p>
                  <p className="text-sm text-muted-foreground">Downloads</p>
                </Card>
                <Card className="p-4 glass glass-border">
                  <div className="flex items-start justify-between mb-2">
                    <MessageCircle className="w-5 h-5 text-purple-500" />
                    <TrendingUp className="w-4 h-4 text-green-500" />
                  </div>
                  <p className="text-2xl mb-1">1.1K</p>
                  <p className="text-sm text-muted-foreground">Comments</p>
                </Card>
              </div>

              {/* Listener Trend */}
              <Card className="p-4 glass glass-border">
                <h3 className="mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-[#00FF66]" />
                  Listener Trend (7 Days)
                </h3>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={listenerData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <XAxis dataKey="day" stroke="#888" />
                    <YAxis stroke="#888" />
                    <Tooltip
                      contentStyle={{
                        background: 'rgba(0, 0, 0, 0.8)',
                        border: '1px solid #00FF66',
                        borderRadius: '8px',
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="listeners"
                      stroke="#00FF66"
                      strokeWidth={2}
                      dot={{ fill: '#00FF66', r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Card>

              {/* Top Songs */}
              <Card className="p-4 glass glass-border">
                <h3 className="mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5 text-yellow-500" />
                  Top Performing Songs
                </h3>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={topSongsData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <XAxis dataKey="name" stroke="#888" />
                    <YAxis stroke="#888" />
                    <Tooltip
                      contentStyle={{
                        background: 'rgba(0, 0, 0, 0.8)',
                        border: '1px solid #00FF66',
                        borderRadius: '8px',
                      }}
                    />
                    <Bar dataKey="plays" fill="#00FF66" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </Card>

              {/* Geographic Coverage */}
              <Card className="p-4 glass glass-border">
                <h3 className="mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#00FF66]" />
                  Geographic Coverage
                </h3>
                <div className="flex items-center gap-6">
                  <ResponsiveContainer width="50%" height={150}>
                    <PieChart>
                      <Pie
                        data={geoData}
                        cx="50%"
                        cy="50%"
                        innerRadius={40}
                        outerRadius={60}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {geoData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="flex-1 space-y-2">
                    {geoData.map((item) => (
                      <div key={item.name} className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: item.color }}
                          />
                          <span>{item.name}</span>
                        </div>
                        <span className="text-muted-foreground">{item.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>

              {/* My Songs */}
              <div>
                <h3 className="mb-4 flex items-center gap-2">
                  <Music2 className="w-5 h-5 text-[#00FF66]" />
                  My Songs
                </h3>
                <div className="space-y-3">
                  {mySongs.map((song) => (
                    <Card key={song.id} className="p-4 glass glass-border">
                      <div className="flex items-start gap-3">
                        <div className="w-16 h-16 bg-gradient-to-br from-[#00FF66]/20 to-[#00CC52]/20 rounded-xl flex items-center justify-center">
                          <span className="text-2xl">{getRankIcon(song.rank)}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h4 className="truncate">{song.title}</h4>
                              <p className="text-sm text-muted-foreground">
                                Chart #{song.chartPosition}
                              </p>
                            </div>
                            <Star className={`w-5 h-5 ${getRankColor(song.rank)}`} />
                          </div>
                          <div className="grid grid-cols-4 gap-2 text-xs">
                            <div className="text-center">
                              <Play className="w-3 h-3 mx-auto mb-1 text-[#00FF66]" />
                              <p className="text-muted-foreground">
                                {(song.plays / 1000).toFixed(1)}K
                              </p>
                            </div>
                            <div className="text-center">
                              <Heart className="w-3 h-3 mx-auto mb-1 text-red-500" />
                              <p className="text-muted-foreground">
                                {(song.likes / 1000).toFixed(1)}K
                              </p>
                            </div>
                            <div className="text-center">
                              <Download className="w-3 h-3 mx-auto mb-1 text-blue-500" />
                              <p className="text-muted-foreground">
                                {(song.downloads / 1000).toFixed(1)}K
                              </p>
                            </div>
                            <div className="text-center">
                              <MessageCircle className="w-3 h-3 mx-auto mb-1 text-purple-500" />
                              <p className="text-muted-foreground">{song.comments}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Recent Comments */}
              <div>
                <h3 className="mb-4 flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-purple-500" />
                  Recent Comments
                </h3>
                <div className="space-y-3">
                  {recentComments.map((comment) => (
                    <Card key={comment.id} className="p-4 glass glass-border">
                      <div className="flex gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-[#00FF66]/20 to-[#00CC52]/20 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-xl">{comment.avatar}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-1">
                            <p className="font-medium">{comment.user}</p>
                            <p className="text-xs text-muted-foreground">{comment.time}</p>
                          </div>
                          <p className="text-sm mb-1">{comment.comment}</p>
                          <p className="text-xs text-muted-foreground">
                            On: {comment.song}
                          </p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="upload"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="p-6 space-y-6"
            >
              {/* Upload Steps */}
              <div className="flex items-center justify-between mb-6">
                {[1, 2, 3].map((step) => (
                  <div key={step} className="flex items-center gap-2">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                        uploadStep >= step
                          ? 'bg-[#00FF66] text-black'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {step}
                    </div>
                    {step < 3 && (
                      <div
                        className={`w-16 h-1 ${
                          uploadStep > step ? 'bg-[#00FF66]' : 'bg-muted'
                        }`}
                      />
                    )}
                  </div>
                ))}
              </div>

              {/* Step 1: File Upload */}
              {uploadStep === 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <div>
                    <Label>Upload Audio File *</Label>
                    <div className="mt-2">
                      <label className="flex flex-col items-center gap-4 p-8 glass glass-border rounded-2xl cursor-pointer hover:bg-muted/50 transition-colors">
                        <FileAudio className="w-12 h-12 text-[#00FF66]" />
                        <div className="text-center">
                          <p className="mb-1">
                            {selectedFile ? selectedFile.name : 'Click to upload audio'}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            MP3, WAV, AAC (Max 50MB)
                          </p>
                        </div>
                        <input
                          type="file"
                          className="hidden"
                          accept=".mp3,.wav,.aac"
                          onChange={handleFileSelect}
                        />
                      </label>
                    </div>
                    {uploadProgress > 0 && uploadProgress < 100 && (
                      <div className="mt-4">
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-[#00FF66]"
                            initial={{ width: 0 }}
                            animate={{ width: `${uploadProgress}%` }}
                          />
                        </div>
                        <p className="text-sm text-muted-foreground mt-2">
                          Uploading... {uploadProgress}%
                        </p>
                      </div>
                    )}
                  </div>

                  <div>
                    <Label>Artwork *</Label>
                    <div className="mt-2">
                      <label className="flex items-center gap-4 p-4 glass glass-border rounded-xl cursor-pointer hover:bg-muted/50 transition-colors">
                        <ImageIcon className="w-8 h-8 text-[#00FF66]" />
                        <div>
                          <p className="text-sm">Upload Cover Art</p>
                          <p className="text-xs text-muted-foreground">
                            1000x1000px recommended
                          </p>
                        </div>
                        <input type="file" className="hidden" accept="image/*" />
                      </label>
                    </div>
                  </div>

                  <Button
                    onClick={() => setUploadStep(2)}
                    disabled={!selectedFile}
                    className="w-full h-12 bg-[#00FF66] hover:bg-[#00DD5A] text-black"
                  >
                    Continue
                    <ChevronRight className="w-5 h-5 ml-2" />
                  </Button>
                </motion.div>
              )}

              {/* Step 2: Song Details */}
              {uploadStep === 2 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <div>
                    <Label htmlFor="title">Song Title *</Label>
                    <Input id="title" placeholder="Enter song title" className="mt-2" />
                  </div>

                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Describe your song..."
                      className="mt-2 min-h-[100px]"
                    />
                  </div>

                  <div>
                    <Label htmlFor="featured">Featured Artist</Label>
                    <Input id="featured" placeholder="ft. Artist Name" className="mt-2" />
                  </div>

                  <div>
                    <Label>Genres *</Label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {genres.map((genre) => (
                        <button
                          key={genre}
                          onClick={() => toggleGenre(genre)}
                          className={`px-4 py-2 rounded-full transition-all ${
                            selectedGenres.includes(genre)
                              ? 'bg-[#00FF66] text-black'
                              : 'bg-muted text-muted-foreground'
                          }`}
                        >
                          {genre}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label>Moods</Label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {moods.map((mood) => (
                        <button
                          key={mood}
                          onClick={() => toggleMood(mood)}
                          className={`px-4 py-2 rounded-full transition-all ${
                            selectedMoods.includes(mood)
                              ? 'bg-[#00FF66] text-black'
                              : 'bg-muted text-muted-foreground'
                          }`}
                        >
                          {mood}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label>Lyrics (Optional)</Label>
                    <Textarea
                      placeholder="Enter song lyrics..."
                      className="mt-2 min-h-[120px]"
                    />
                  </div>

                  <div className="flex gap-3">
                    <Button
                      onClick={() => setUploadStep(1)}
                      variant="outline"
                      className="flex-1 h-12"
                    >
                      Back
                    </Button>
                    <Button
                      onClick={() => setUploadStep(3)}
                      className="flex-1 h-12 bg-[#00FF66] hover:bg-[#00DD5A] text-black"
                    >
                      Continue
                      <ChevronRight className="w-5 h-5 ml-2" />
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Release Options */}
              {uploadStep === 3 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <div>
                    <Label>Release Type *</Label>
                    <div className="grid grid-cols-2 gap-3 mt-2">
                      <button
                        onClick={() => setReleaseType('new')}
                        className={`p-4 rounded-xl transition-all ${
                          releaseType === 'new'
                            ? 'glass-green border-2 border-[#00FF66]'
                            : 'glass glass-border'
                        }`}
                      >
                        <Calendar className="w-6 h-6 mb-2 mx-auto text-[#00FF66]" />
                        <p className="text-sm">New Release</p>
                        <p className="text-xs text-muted-foreground mt-1">Release today</p>
                      </button>
                      <button
                        onClick={() => setReleaseType('existing')}
                        className={`p-4 rounded-xl transition-all ${
                          releaseType === 'existing'
                            ? 'glass-green border-2 border-[#00FF66]'
                            : 'glass glass-border'
                        }`}
                      >
                        <Clock className="w-6 h-6 mb-2 mx-auto text-[#00FF66]" />
                        <p className="text-sm">Existing Song</p>
                        <p className="text-xs text-muted-foreground mt-1">Custom date</p>
                      </button>
                    </div>
                  </div>

                  <div>
                    <Label>Privacy *</Label>
                    <div className="space-y-2 mt-2">
                      <button
                        onClick={() => setPrivacyType('public')}
                        className={`w-full p-4 rounded-xl flex items-center gap-3 transition-all ${
                          privacyType === 'public'
                            ? 'glass-green border-2 border-[#00FF66]'
                            : 'glass glass-border'
                        }`}
                      >
                        <Globe className="w-5 h-5 text-[#00FF66]" />
                        <div className="flex-1 text-left">
                          <p className="text-sm">Public</p>
                          <p className="text-xs text-muted-foreground">
                            Everyone can listen
                          </p>
                        </div>
                      </button>
                      <button
                        onClick={() => setPrivacyType('private')}
                        className={`w-full p-4 rounded-xl flex items-center gap-3 transition-all ${
                          privacyType === 'private'
                            ? 'glass-green border-2 border-[#00FF66]'
                            : 'glass glass-border'
                        }`}
                      >
                        <Lock className="w-5 h-5 text-[#00FF66]" />
                        <div className="flex-1 text-left">
                          <p className="text-sm">Private</p>
                          <p className="text-xs text-muted-foreground">Only you</p>
                        </div>
                      </button>
                    </div>
                  </div>

                  <div className="glass glass-border p-4 rounded-xl">
                    <div className="flex items-start gap-3">
                      <input type="checkbox" className="mt-1" />
                      <p className="text-sm text-muted-foreground">
                        I confirm this content is original or I have rights to upload it, and
                        it complies with BarakaZetu's Terms & Conditions
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button
                      onClick={() => setUploadStep(2)}
                      variant="outline"
                      className="flex-1 h-12"
                    >
                      Back
                    </Button>
                    <Button className="flex-1 h-12 bg-[#00FF66] hover:bg-[#00DD5A] text-black">
                      <Upload className="w-5 h-5 mr-2" />
                      Publish Song
                    </Button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </ScrollArea>
    </motion.div>
  );
}
