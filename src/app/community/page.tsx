'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Users,
  MessageCircle,
  Heart,
  Shield,
  Eye,
  EyeOff,
  Send,
  ThumbsUp,
  Reply
} from 'lucide-react'

export default function CommunityPage() {
  const [isAnonymous, setIsAnonymous] = useState(true)
  const [newPost, setNewPost] = useState('')
  const [posts, setPosts] = useState([
    {
      id: 1,
      author: 'Anonymous',
      content: 'Just wanted to share that the coping strategies here have really helped me through a tough week. Thank you to everyone who contributes.',
      likes: 12,
      replies: 3,
      timestamp: '2 hours ago',
      mood: 'good'
    },
    {
      id: 2,
      author: 'Anonymous',
      content: 'Anyone else finding it helpful to track their mood daily? I\'ve noticed patterns I never saw before.',
      likes: 8,
      replies: 5,
      timestamp: '4 hours ago',
      mood: 'neutral'
    }
  ])

  const handlePost = () => {
    if (newPost.trim()) {
      const newPostObj = {
        id: posts.length + 1,
        author: isAnonymous ? 'Anonymous' : 'User',
        content: newPost,
        likes: 0,
        replies: 0,
        timestamp: 'Just now',
        mood: 'neutral'
      }
      setPosts([newPostObj, ...posts])
      setNewPost('')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center space-x-3 mb-2">
            <Users className="w-8 h-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">Community Support</h1>
          </div>
          <p className="text-gray-600">
            Connect with others on similar journeys. Share experiences, offer support, and grow together in a safe, moderated space.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Community Guidelines */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8"
        >
          <div className="flex items-start space-x-3">
            <Shield className="w-6 h-6 text-blue-600 mt-1" />
            <div>
              <h3 className="font-semibold text-blue-900 mb-2">Community Guidelines</h3>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Be respectful and supportive of others</li>
                <li>• Maintain confidentiality - no personal information</li>
                <li>• Focus on sharing experiences, not advice</li>
                <li>• Report any concerning content to moderators</li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* New Post */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl shadow-md border border-gray-100 p-6 mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Share Your Thoughts</h2>
            <button
              onClick={() => setIsAnonymous(!isAnonymous)}
              className="flex items-center space-x-2 text-sm text-gray-600 hover:text-gray-800"
            >
              {isAnonymous ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              <span>{isAnonymous ? 'Anonymous' : 'Public'}</span>
            </button>
          </div>

          <textarea
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
            placeholder="How are you feeling today? Share your experience..."
            className="w-full p-4 border border-gray-200 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows={4}
          />

          <div className="flex justify-between items-center mt-4">
            <div className="text-sm text-gray-500">
              Your post will be {isAnonymous ? 'anonymous' : 'visible to the community'}
            </div>
            <button
              onClick={handlePost}
              disabled={!newPost.trim()}
              className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" />
              <span>Post</span>
            </button>
          </div>
        </motion.div>

        {/* Posts Feed */}
        <div className="space-y-6">
          {posts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-md border border-gray-100 p-6"
            >
              <div className="flex items-start space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-medium text-gray-900">{post.author}</span>
                    <div className={`mood-indicator mood-${post.mood}`}></div>
                    <span className="text-sm text-gray-500">{post.timestamp}</span>
                  </div>
                  <p className="text-gray-700 mb-4">{post.content}</p>

                  <div className="flex items-center space-x-4">
                    <button className="flex items-center space-x-1 text-gray-500 hover:text-blue-600 transition-colors">
                      <ThumbsUp className="w-4 h-4" />
                      <span className="text-sm">{post.likes}</span>
                    </button>
                    <button className="flex items-center space-x-1 text-gray-500 hover:text-blue-600 transition-colors">
                      <Reply className="w-4 h-4" />
                      <span className="text-sm">{post.replies} replies</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-8">
          <button className="btn-secondary">
            Load More Posts
          </button>
        </div>
      </div>
    </div>
  )
}