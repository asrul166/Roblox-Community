import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Forum = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newPost, setNewPost] = useState({ title: '', content: '' });
  const [selectedCategory, setSelectedCategory] = useState('');

  const categories = [
    { value: '', label: 'Semua Kategori' },
    { value: 'general', label: 'General' },
    { value: 'game_dev', label: 'Game Development' },
    { value: 'events', label: 'Events' },
  ];

  useEffect(() => {
    fetchPosts();
  }, [selectedCategory]);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const url = selectedCategory
        ? `http://localhost:3000/posts?category=${selectedCategory}`
        : 'http://localhost:3000/posts';
      const response = await axios.get(url);
      setPosts(response.data.posts || []);
    } catch (err) {
      setError('Gagal memuat posts');
      console.error('Error fetching posts:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePost = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');

    if (!token) {
      setError('Anda harus login untuk membuat post');
      return;
    }

    if (!newPost.title.trim() || !newPost.content.trim()) {
      setError('Judul dan konten tidak boleh kosong');
      return;
    }

    try {
      await axios.post('http://localhost:3000/posts', {
        ...newPost,
        category: selectedCategory || 'general',
      }, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setNewPost({ title: '', content: '' });
      setShowCreateForm(false);
      fetchPosts();
    } catch (err) {
      setError('Gagal membuat post');
      console.error('Error creating post:', err);
    }
  };

  const handleLike = async (postId) => {
    try {
      await axios.post(`http://localhost:3000/posts/${postId}/like`);
      fetchPosts();
    } catch (err) {
      console.error('Error liking post:', err);
    }
  };

  const handleReport = async (postId) => {
    try {
      await axios.post(`http://localhost:3000/posts/${postId}/report`);
      fetchPosts();
    } catch (err) {
      console.error('Error reporting post:', err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-4xl mx-auto py-8 px-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Forum Diskusi</h1>
          <button
            onClick={() => setShowCreateForm(!showCreateForm)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            {showCreateForm ? 'Batal' : 'Buat Post Baru'}
          </button>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4 flex justify-between items-center">
            <span>{error}</span>
            <button onClick={() => setError('')} className="text-red-700 hover:text-red-900">×</button>
          </div>
        )}

        <div className="mb-6">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {categories.map((category) => (
              <option key={category.value} value={category.value}>
                {category.label}
              </option>
            ))}
          </select>
        </div>

        {showCreateForm && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4">Buat Post Baru</h2>
            <form onSubmit={handleCreatePost}>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Judul</label>
                <input
                  type="text"
                  value={newPost.title}
                  onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Masukkan judul post..."
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Konten</label>
                <textarea
                  value={newPost.content}
                  onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 h-32 resize-none"
                  placeholder="Masukkan konten post..."
                  required
                />
              </div>
              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowCreateForm(false)}
                  className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Buat Post
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="space-y-4">
          {posts.length === 0 ? (
            <div className="bg-white rounded-lg shadow-md p-8 text-center">
              <p className="text-gray-500">Belum ada post di kategori ini.</p>
            </div>
          ) : (
            posts.map((post) => (
              <div key={post.id} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">{post.title}</h3>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <span>Oleh: {post.author?.username || 'Unknown'}</span>
                      <span>Kategori: {post.category}</span>
                      <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleLike(post.id)}
                      className="flex items-center space-x-1 text-gray-600 hover:text-blue-600"
                    >
                      <span>👍</span>
                      <span>{post.likes}</span>
                    </button>
                    <button
                      onClick={() => handleReport(post.id)}
                      className="flex items-center space-x-1 text-gray-600 hover:text-red-600"
                    >
                      <span>🚩</span>
                      <span>{post.reports}</span>
                    </button>
                  </div>
                </div>
                <p className="text-gray-700 mb-4">{post.content}</p>
                <div className="flex justify-between items-center">
                  <Link
                    to={`/posts/${post.id}`}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    Lihat Detail →
                  </Link>
                  <div className="text-sm text-gray-500">
                    {post.comments?.length || 0} komentar
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Forum;
