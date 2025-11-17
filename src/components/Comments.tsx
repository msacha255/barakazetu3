import { MessageCircle, Send, Heart, MoreVertical, Reply, ThumbsUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ScrollArea } from './ui/scroll-area';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface CommentsProps {
  songId?: number;
  songTitle?: string;
}

export function Comments({ songId, songTitle }: CommentsProps) {
  const [comments, setComments] = useState([
    {
      id: 1,
      user: 'Sarah M.',
      avatar: '👩',
      comment: 'This song is absolutely beautiful! It touched my heart deeply. God bless you! 🙏✨',
      time: '2 hours ago',
      likes: 24,
      replies: 3,
      liked: false,
    },
    {
      id: 2,
      user: 'John K.',
      avatar: '👨',
      comment: 'Powerful message! This blessed my soul today 🔥',
      time: '5 hours ago',
      likes: 18,
      replies: 1,
      liked: false,
    },
    {
      id: 3,
      user: 'Grace L.',
      avatar: '👩‍🦱',
      comment: 'I\'ve been listening to this on repeat. Such anointed worship! 🎵',
      time: '1 day ago',
      likes: 45,
      replies: 5,
      liked: true,
    },
    {
      id: 4,
      user: 'David M.',
      avatar: '👨‍🦱',
      comment: 'This is exactly what I needed to hear today. Glory to God! 🙌',
      time: '2 days ago',
      likes: 32,
      replies: 2,
      liked: false,
    },
    {
      id: 5,
      user: 'Faith T.',
      avatar: '👩‍🦰',
      comment: 'The lyrics are so powerful. Thank you for sharing this gift! 💖',
      time: '3 days ago',
      likes: 27,
      replies: 4,
      liked: false,
    },
  ]);

  const [newComment, setNewComment] = useState('');
  const [replyingTo, setReplyingTo] = useState<number | null>(null);

  const handleLikeComment = (commentId: number) => {
    setComments(comments.map(comment => {
      if (comment.id === commentId) {
        return {
          ...comment,
          liked: !comment.liked,
          likes: comment.liked ? comment.likes - 1 : comment.likes + 1,
        };
      }
      return comment;
    }));
    toast.success('Comment liked');
  };

  const handlePostComment = () => {
    if (!newComment.trim()) {
      toast.error('Please write a comment');
      return;
    }

    const newCommentObj = {
      id: comments.length + 1,
      user: 'You',
      avatar: '😊',
      comment: newComment,
      time: 'Just now',
      likes: 0,
      replies: 0,
      liked: false,
    };

    setComments([newCommentObj, ...comments]);
    setNewComment('');
    toast.success('Comment posted');
  };

  const handleReply = (commentId: number) => {
    setReplyingTo(commentId);
    toast.info('Reply feature coming soon!');
  };

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Header */}
      <div className="px-6 py-4 border-b border-border">
        <div className="flex items-center gap-2 mb-2">
          <MessageCircle className="w-5 h-5 text-[#00FF66]" />
          <h3>Comments</h3>
          <Badge className="bg-muted text-foreground">{comments.length}</Badge>
        </div>
        {songTitle && (
          <p className="text-sm text-muted-foreground">on "{songTitle}"</p>
        )}
      </div>

      {/* Comments List */}
      <ScrollArea className="flex-1">
        <div className="px-6 py-4 space-y-4">
          <AnimatePresence mode="popLayout">
            {comments.map((comment, index) => (
              <motion.div
                key={comment.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ delay: index * 0.05 }}
                className="glass glass-border rounded-2xl p-4 premium-shadow"
              >
                <div className="flex items-start gap-3">
                  {/* Avatar */}
                  <div className="w-10 h-10 bg-gradient-to-br from-[#00FF66] to-[#00CC52] rounded-full flex items-center justify-center text-lg flex-shrink-0">
                    {comment.avatar}
                  </div>

                  {/* Comment Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="truncate">{comment.user}</p>
                      <span className="text-xs text-muted-foreground">•</span>
                      <span className="text-xs text-muted-foreground">{comment.time}</span>
                    </div>
                    <p className="text-sm leading-relaxed mb-3">{comment.comment}</p>

                    {/* Actions */}
                    <div className="flex items-center gap-4">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleLikeComment(comment.id)}
                        className={`flex items-center gap-1 text-sm transition-colors ${
                          comment.liked ? 'text-red-500' : 'text-muted-foreground hover:text-red-500'
                        }`}
                      >
                        <Heart className={`w-4 h-4 ${comment.liked ? 'fill-red-500' : ''}`} />
                        <span>{comment.likes}</span>
                      </motion.button>

                      {comment.replies > 0 && (
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => handleReply(comment.id)}
                          className="flex items-center gap-1 text-sm text-muted-foreground hover:text-[#00FF66] transition-colors"
                        >
                          <Reply className="w-4 h-4" />
                          <span>{comment.replies} {comment.replies === 1 ? 'reply' : 'replies'}</span>
                        </motion.button>
                      )}

                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleReply(comment.id)}
                        className="text-sm text-muted-foreground hover:text-[#00FF66] transition-colors"
                      >
                        Reply
                      </motion.button>

                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="ml-auto p-1 hover:bg-muted rounded-full transition-colors"
                      >
                        <MoreVertical className="w-4 h-4 text-muted-foreground" />
                      </motion.button>
                    </div>
                  </div>
                </div>

                {/* Replying Indicator */}
                {replyingTo === comment.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mt-3 pl-13 text-sm text-[#00FF66]"
                  >
                    Replying to {comment.user}...
                  </motion.div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Empty State */}
          {comments.length === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center py-12"
            >
              <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-4">
                <MessageCircle className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="mb-2">No comments yet</h3>
              <p className="text-sm text-muted-foreground text-center">
                Be the first to share your thoughts!
              </p>
            </motion.div>
          )}
        </div>
      </ScrollArea>

      {/* Comment Input */}
      <div className="px-6 py-4 border-t border-border bg-background">
        <div className="flex items-end gap-2">
          <div className="flex-1">
            <Input
              placeholder="Add a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handlePostComment()}
              className="h-12 rounded-xl bg-muted border-0 resize-none"
              maxLength={500}
            />
            <p className="text-xs text-muted-foreground mt-1 ml-2">
              {newComment.length}/500
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handlePostComment}
            disabled={!newComment.trim()}
            className="h-12 px-6 bg-[#00FF66] hover:bg-[#00DD5A] rounded-xl flex items-center gap-2 text-black disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="w-4 h-4" />
            <span>Post</span>
          </motion.button>
        </div>
      </div>
    </div>
  );
}
