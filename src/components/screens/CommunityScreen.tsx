import { 
  ArrowLeft, Heart, MessageCircle, Send, Plus, Calendar, Users, Radio, 
  TrendingUp, Star, Award, Music, Play, Eye, ThumbsUp, Share2, Bookmark, Video
} from 'lucide-react';
import { motion } from 'motion/react';
import { ScrollArea } from '../ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { useState } from 'react';

interface CommunityScreenProps {
  onBack: () => void;
}

export function CommunityScreen({ onBack }: CommunityScreenProps) {
  const [activeTab, setActiveTab] = useState('feed');

  const feedPosts = [
    {
      id: 1,
      type: 'prayer',
      user: 'Sarah M.',
      avatar: '👩',
      verified: true,
      time: '2h ago',
      content: 'Please pray for my mother who is recovering from surgery. We trust in God\'s healing power. 🙏',
      prayers: 145,
      comments: 28,
      shares: 12,
    },
    {
      id: 2,
      type: 'testimony',
      user: 'James T.',
      avatar: '🙋‍♂️',
      verified: false,
      time: '3h ago',
      content: 'God answered my prayers! After 6 months of searching, I finally got a job. All glory to Him! 🎉',
      likes: 289,
      comments: 45,
      shares: 23,
    },
    {
      id: 3,
      type: 'music',
      user: 'Grace Choir',
      avatar: '🎵',
      verified: true,
      time: '5h ago',
      content: 'New worship song "His Grace" now available! Listen and share the blessing.',
      song: { title: 'His Grace', plays: '12K' },
      likes: 456,
      comments: 78,
      shares: 89,
    },
  ];

  const liveEvents = [
    {
      id: 1,
      title: 'Sunday Worship Service',
      church: 'Grace Cathedral',
      time: 'Live Now',
      viewers: 1234,
      thumbnail: '⛪',
    },
    {
      id: 2,
      title: 'Prayer & Praise Night',
      church: 'Faith Community',
      time: 'Starting in 2h',
      viewers: 0,
      thumbnail: '🙏',
    },
  ];

  const artists = [
    {
      id: 1,
      name: 'Christina Shusho',
      genre: 'Gospel',
      followers: '234K',
      avatar: '👩‍🎤',
      verified: true,
      songs: 45,
    },
    {
      id: 2,
      name: 'Gospel Choir United',
      genre: 'Choir',
      followers: '128K',
      avatar: '🎵',
      verified: true,
      songs: 78,
    },
    {
      id: 3,
      name: 'Sheikh Ahmad',
      genre: 'Qaswida',
      followers: '89K',
      avatar: '🎙️',
      verified: true,
      songs: 34,
    },
  ];

  const upcomingEvents = [
    {
      id: 1,
      title: 'Gospel Music Festival 2024',
      date: 'Nov 15, 2024',
      location: 'National Stadium',
      attendees: 2500,
      image: '🎪',
    },
    {
      id: 2,
      title: 'Choir Competition Finals',
      date: 'Nov 22, 2024',
      location: 'City Hall',
      attendees: 890,
      image: '🏆',
    },
    {
      id: 3,
      title: 'Prayer Concert',
      date: 'Dec 1, 2024',
      location: 'Grace Church',
      attendees: 1200,
      image: '🎶',
    },
  ];

  const groups = [
    {
      id: 1,
      name: 'Gospel Music Lovers',
      members: '12.5K',
      posts: '234',
      icon: '💿',
      active: true,
    },
    {
      id: 2,
      name: 'Prayer Warriors',
      members: '8.9K',
      posts: '567',
      icon: '🙏',
      active: true,
    },
    {
      id: 3,
      name: 'Choir Directors Network',
      members: '5.2K',
      posts: '189',
      icon: '🎼',
      active: false,
    },
  ];

  const trending = [
    {
      id: 1,
      hashtag: '#WorshipWednesday',
      posts: '2.3K',
      trend: '+45%',
    },
    {
      id: 2,
      hashtag: '#TestimonyTuesday',
      posts: '1.8K',
      trend: '+32%',
    },
    {
      id: 3,
      hashtag: '#PrayerRequest',
      posts: '5.6K',
      trend: '+12%',
    },
  ];

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="px-6 pt-8 pb-4 border-b border-border bg-white sticky top-0 z-10">
        <div className="flex items-center justify-between mb-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onBack}
            className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </motion.button>
          <h2>Community</h2>
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-2 bg-[#00FF66] hover:bg-[#00DD5A] rounded-full transition-colors shadow-lg"
          >
            <Plus className="w-5 h-5 text-black" />
          </motion.button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
        <TabsList className="w-full justify-start px-6 bg-transparent border-b overflow-x-auto">
          <TabsTrigger value="feed" className="gap-2">
            <TrendingUp className="w-4 h-4" />
            Feed
          </TabsTrigger>
          <TabsTrigger value="live" className="gap-2">
            <Video className="w-4 h-4" />
            Live
          </TabsTrigger>
          <TabsTrigger value="artists" className="gap-2">
            <Star className="w-4 h-4" />
            Artists
          </TabsTrigger>
          <TabsTrigger value="events" className="gap-2">
            <Calendar className="w-4 h-4" />
            Events
          </TabsTrigger>
          <TabsTrigger value="groups" className="gap-2">
            <Users className="w-4 h-4" />
            Groups
          </TabsTrigger>
        </TabsList>

        {/* Feed Tab */}
        <TabsContent value="feed" className="flex-1 mt-0">
          <ScrollArea className="h-full pb-32">
            {/* Trending Topics */}
            <div className="px-6 py-4 border-b border-border">
              <h3 className="mb-3 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-[#00FF66]" />
                Trending Now
              </h3>
              <div className="flex gap-2 overflow-x-auto pb-2">
                {trending.map((item) => (
                  <motion.div
                    key={item.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-shrink-0 px-4 py-2 bg-gradient-to-r from-[#00FF66]/10 to-[#00CC52]/10 rounded-full border border-[#00FF66]/20 cursor-pointer"
                  >
                    <p className="text-sm">{item.hashtag}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-muted-foreground">{item.posts} posts</span>
                      <span className="text-xs text-[#00FF66]">{item.trend}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Feed Posts */}
            <div className="px-6 py-4 space-y-4">
              {feedPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gray-50 rounded-2xl p-4"
                >
                  {/* Post Header */}
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-[#00FF66] to-[#00CC52] rounded-full flex items-center justify-center">
                      <span className="text-lg">{post.avatar}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="truncate">{post.user}</p>
                        {post.verified && (
                          <Badge className="bg-[#00FF66] text-black text-xs px-1 py-0">
                            ✓
                          </Badge>
                        )}
                        <Badge variant="outline" className="text-xs">
                          {post.type}
                        </Badge>
                      </div>
                      <span className="text-xs text-muted-foreground">{post.time}</span>
                    </div>
                    <button className="p-1 hover:bg-white rounded-full">
                      <Bookmark className="w-4 h-4 text-muted-foreground" />
                    </button>
                  </div>

                  {/* Post Content */}
                  <p className="mb-3 leading-relaxed">{post.content}</p>

                  {/* Song Preview if available */}
                  {post.song && (
                    <motion.div 
                      whileHover={{ scale: 1.02 }}
                      className="mb-3 p-3 bg-gradient-to-r from-[#00FF66]/20 to-[#00CC52]/20 rounded-xl flex items-center gap-3"
                    >
                      <div className="w-12 h-12 bg-white/50 rounded-lg flex items-center justify-center">
                        <Music className="w-6 h-6 text-[#00FF66]" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="truncate">{post.song.title}</p>
                        <p className="text-xs text-muted-foreground">{post.song.plays} plays</p>
                      </div>
                      <button className="p-2 bg-[#00FF66] rounded-full">
                        <Play className="w-4 h-4 text-black" fill="black" />
                      </button>
                    </motion.div>
                  )}

                  {/* Post Actions */}
                  <div className="flex items-center gap-4 pt-3 border-t border-white">
                    <motion.button 
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-[#00FF66] transition-colors"
                    >
                      {post.type === 'prayer' ? (
                        <>
                          <div className="text-xl">🙏</div>
                          <span>{post.prayers || post.likes}</span>
                        </>
                      ) : (
                        <>
                          <Heart className="w-4 h-4" />
                          <span>{post.likes}</span>
                        </>
                      )}
                    </motion.button>
                    <motion.button 
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-[#00FF66] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>{post.comments}</span>
                    </motion.button>
                    <motion.button 
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-[#00FF66] transition-colors"
                    >
                      <Share2 className="w-4 h-4" />
                      <span>{post.shares}</span>
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </ScrollArea>
        </TabsContent>

        {/* Live Tab */}
        <TabsContent value="live" className="flex-1 mt-0">
          <ScrollArea className="h-full pb-32">
            <div className="px-6 py-4 space-y-4">
              {liveEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-gray-900 to-black text-white"
                >
                  {/* Thumbnail */}
                  <div className="aspect-video bg-gradient-to-br from-[#00FF66]/20 to-[#00CC52]/20 flex items-center justify-center text-6xl relative">
                    {event.thumbnail}
                    {event.viewers > 0 && (
                      <motion.div 
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="absolute top-4 right-4 px-3 py-1 bg-red-500 rounded-full flex items-center gap-2"
                      >
                        <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                        <span className="text-xs">LIVE</span>
                      </motion.div>
                    )}
                    {event.viewers > 0 && (
                      <div className="absolute bottom-4 left-4 px-3 py-1 bg-black/50 backdrop-blur rounded-full flex items-center gap-2">
                        <Eye className="w-4 h-4" />
                        <span className="text-xs">{event.viewers.toLocaleString()}</span>
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="p-4">
                    <h3 className="mb-1">{event.title}</h3>
                    <p className="text-sm text-white/70 mb-2">{event.church}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-[#00FF66]">{event.time}</span>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-4 py-2 bg-[#00FF66] text-black rounded-full text-sm"
                      >
                        {event.viewers > 0 ? 'Join Now' : 'Set Reminder'}
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </ScrollArea>
        </TabsContent>

        {/* Artists Tab */}
        <TabsContent value="artists" className="flex-1 mt-0">
          <ScrollArea className="h-full pb-32">
            <div className="px-6 py-4 space-y-3">
              {artists.map((artist, index) => (
                <motion.div
                  key={artist.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl"
                >
                  <div className="relative">
                    <div className="w-16 h-16 bg-gradient-to-br from-[#00FF66] to-[#00CC52] rounded-full flex items-center justify-center text-2xl">
                      {artist.avatar}
                    </div>
                    {artist.verified && (
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-[#00FF66] rounded-full flex items-center justify-center border-2 border-white">
                        <Award className="w-3 h-3 text-black" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="truncate mb-1">{artist.name}</p>
                    <p className="text-sm text-muted-foreground mb-1">{artist.genre}</p>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span>{artist.followers} followers</span>
                      <span>•</span>
                      <span>{artist.songs} songs</span>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 bg-[#00FF66] hover:bg-[#00DD5A] text-black rounded-full text-sm"
                  >
                    Follow
                  </motion.button>
                </motion.div>
              ))}
            </div>
          </ScrollArea>
        </TabsContent>

        {/* Events Tab */}
        <TabsContent value="events" className="flex-1 mt-0">
          <ScrollArea className="h-full pb-32">
            <div className="px-6 py-4 space-y-4">
              {upcomingEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gradient-to-br from-gray-50 to-white rounded-2xl overflow-hidden border border-gray-200"
                >
                  <div className="flex">
                    <div className="w-24 bg-gradient-to-br from-[#00FF66] to-[#00CC52] flex items-center justify-center text-5xl">
                      {event.image}
                    </div>
                    <div className="flex-1 p-4">
                      <h3 className="mb-2">{event.title}</h3>
                      <div className="space-y-1 text-sm text-muted-foreground mb-3">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>{event.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4" />
                          <span>{event.attendees.toLocaleString()} going</span>
                        </div>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-full py-2 bg-[#00FF66] hover:bg-[#00DD5A] text-black rounded-lg text-sm"
                      >
                        I'm Interested
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </ScrollArea>
        </TabsContent>

        {/* Groups Tab */}
        <TabsContent value="groups" className="flex-1 mt-0">
          <ScrollArea className="h-full pb-32">
            <div className="px-6 py-4 space-y-3">
              {groups.map((group, index) => (
                <motion.div
                  key={group.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-[#00FF66]/20 to-[#00CC52]/20 rounded-xl flex items-center justify-center text-2xl">
                    {group.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="truncate">{group.name}</p>
                      {group.active && (
                        <div className="w-2 h-2 bg-[#00FF66] rounded-full" />
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span>{group.members} members</span>
                      <span>•</span>
                      <span>{group.posts} posts today</span>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 bg-white hover:bg-gray-100 border border-gray-200 rounded-full text-sm"
                  >
                    Join
                  </motion.button>
                </motion.div>
              ))}
            </div>
          </ScrollArea>
        </TabsContent>
      </Tabs>
    </div>
  );
}
