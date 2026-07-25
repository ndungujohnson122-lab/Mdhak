import React, { useState } from 'react';
import { BlogPost } from '../types';
import { X, Clock, Calendar, Share2, ThumbsUp, MessageSquare, Send, Check } from 'lucide-react';

interface BlogModalProps {
  post: BlogPost | null;
  onClose: () => void;
}

export const BlogModal: React.FC<BlogModalProps> = ({ post, onClose }) => {
  const [likes, setLikes] = useState(14);
  const [hasLiked, setHasLiked] = useState(false);
  const [copied, setCopied] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [commentsList, setCommentsList] = useState([
    { author: 'Eng. Simon Kariuki', text: 'Excellent insight on structural pile testing in expansive clay soils!', date: 'July 20, 2026' },
    { author: 'Mercy Achieng', text: 'Very timely article on EDGE green building compliance. Will share with our architectural team.', date: 'July 21, 2026' },
  ]);

  if (!post) return null;

  const handleLike = () => {
    if (!hasLiked) {
      setLikes((prev) => prev + 1);
      setHasLiked(true);
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setCommentsList([
      ...commentsList,
      { author: 'Site Visitor', text: newComment.trim(), date: 'Just now' }
    ]);
    setNewComment('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-3xl bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col text-slate-800"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-900/80 text-white hover:bg-slate-900 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Article Cover Image */}
        <div className="relative h-60 sm:h-72 bg-slate-100 shrink-0">
          <img
            src={post.image}
            alt={post.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />

          <div className="absolute bottom-4 left-6 right-6 space-y-2">
            <span className="px-3 py-1 bg-orange-500 text-white text-xs font-bold uppercase tracking-wider rounded inline-block">
              {post.category}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">{post.title}</h1>
          </div>
        </div>

        {/* Scrollable Article Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-slate-600 text-sm leading-relaxed">
          {/* Author Meta Strip */}
          <div className="flex items-center justify-between gap-4 p-3 bg-slate-50 rounded-xl border border-slate-200">
            <div className="flex items-center gap-3">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-full object-cover border border-slate-200"
              />
              <div>
                <p className="font-bold text-slate-900 text-xs">{post.author.name}</p>
                <p className="text-[11px] text-slate-500">{post.author.role}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs text-slate-500 font-mono">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-orange-500" /> {post.publishedAt}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-orange-500" /> {post.readTime}
              </span>
            </div>
          </div>

          {/* Post Content */}
          <div className="max-w-none space-y-4 whitespace-pre-line text-slate-700 leading-relaxed">
            {post.content}
          </div>

          {/* Tags */}
          {post.tags && (
            <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-2">
              {post.tags.map((tag, i) => (
                <span key={i} className="px-2.5 py-1 bg-slate-100 text-slate-700 text-xs rounded-lg border border-slate-200 font-medium">
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Social Interactions */}
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200">
            <button
              onClick={handleLike}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                hasLiked ? 'bg-orange-500 text-white shadow-sm' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <ThumbsUp className="w-4 h-4" />
              <span>{likes} Helpful Insights</span>
            </button>

            <button
              onClick={handleCopyLink}
              className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 text-xs font-semibold cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4 text-slate-500" />}
              <span>{copied ? 'Link Copied!' : 'Share Post'}</span>
            </button>
          </div>

          {/* Comments Section */}
          <div className="space-y-4 pt-4 border-t border-slate-100">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-orange-500" />
              <span>Comments & Discussion ({commentsList.length})</span>
            </h3>

            {/* Existing Comments */}
            <div className="space-y-3">
              {commentsList.map((c, i) => (
                <div key={i} className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                  <div className="flex justify-between text-xs text-orange-600 font-semibold">
                    <span>{c.author}</span>
                    <span className="text-[10px] text-slate-400 font-mono">{c.date}</span>
                  </div>
                  <p className="text-xs text-slate-700">{c.text}</p>
                </div>
              ))}
            </div>

            {/* Add Comment */}
            <form onSubmit={handleAddComment} className="flex gap-2">
              <input
                type="text"
                placeholder="Write a comment or ask a structural question..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-xs flex items-center gap-1 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5 text-orange-400" />
                <span>Post</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
