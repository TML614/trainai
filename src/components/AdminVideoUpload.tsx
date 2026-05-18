import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Plus, Trash2, Eye, EyeOff, Edit3, Video, CheckCircle2, Save, X,
  Upload, Link, Clock, Tag, Star, BarChart2, BookOpen, Bot, Search, Filter
} from 'lucide-react';
import { cn } from '../lib/utils';
import { videoLibrary, addVideo, updateVideo, deleteVideo, togglePublished, VideoModule } from '../lib/videoLibrary';

const CATEGORIES = ['Foundations', 'Automation', 'Sales & Marketing', 'Operations', 'Industry-Specific', 'Live Replays'];
const LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'All Levels'] as const;

type FormData = Partial<Omit<VideoModule, 'id' | 'createdAt'>>;

export default function AdminVideoUpload() {
  const [videos, setVideos] = useState([...videoLibrary]);
  const [editing, setEditing] = useState<VideoModule | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [form, setForm] = useState<FormData>({
    title: '',
    description: '',
    category: 'Foundations',
    level: 'Beginner',
    duration: '',
    modules: 1,
    instructor: 'TrainAI Studio',
    videoUrl: '',
    image: '',
    rating: 4.8,
    published: false,
    requires: undefined,
  });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);

  const refresh = () => setVideos([...videoLibrary]);

  const openAdd = () => {
    setForm({
      title: '', description: '', category: 'Foundations', level: 'Beginner',
      duration: '', modules: 1, instructor: 'TrainAI Studio', videoUrl: '',
      image: '', rating: 4.8, published: false,
    });
    setEditing(null);
    setIsAdding(true);
  };

  const openEdit = (video: VideoModule) => {
    setForm({ ...video });
    setEditing(video);
    setIsAdding(true);
  };

  const handleSave = async () => {
    if (!form.title?.trim() || !form.description?.trim()) return;
    setSaving(true);
    await new Promise(r => setTimeout(r, 600));
    if (editing) {
      updateVideo(editing.id, form as Partial<VideoModule>);
    } else {
      addVideo(form as Omit<VideoModule, 'id' | 'createdAt'>);
    }
    refresh();
    setSaving(false);
    setSaved(true);
    setTimeout(() => { setSaved(false); setIsAdding(false); setEditing(null); }, 1200);
  };

  const handleDelete = (id: number) => {
    deleteVideo(id);
    setDeleteConfirm(null);
    refresh();
  };

  const handleToggle = (id: number) => {
    togglePublished(id);
    refresh();
  };

  const filtered = videos.filter(v =>
    !searchQuery || v.title.toLowerCase().includes(searchQuery.toLowerCase()) || v.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const stats = {
    total: videos.length,
    published: videos.filter(v => v.published).length,
    drafts: videos.filter(v => !v.published).length,
  };

  return (
    <div className="space-y-6">
      {/* Delete confirmation modal */}
      <AnimatePresence>
        {deleteConfirm !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl max-w-sm w-full p-6"
            >
              <div className="w-12 h-12 bg-red-100 dark:bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trash2 className="w-6 h-6 text-red-600 dark:text-red-400" />
              </div>
              <h3 className="text-lg font-bold text-center text-slate-900 dark:text-white mb-2">Delete Module?</h3>
              <p className="text-sm text-center text-slate-500 dark:text-slate-400 mb-6">This can't be undone. All learner progress for this module will also be removed.</p>
              <div className="flex gap-3">
                <button onClick={() => setDeleteConfirm(null)} className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800">Cancel</button>
                <button onClick={() => handleDelete(deleteConfirm)} className="flex-1 py-2.5 rounded-xl bg-red-600 text-white text-sm font-medium hover:bg-red-700">Delete</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Content Library</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Upload and manage AI training modules delivered to your customers.</p>
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" />
          Add New Module
        </button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 shadow-sm text-center">
          <div className="text-2xl font-bold text-slate-900 dark:text-white">{stats.total}</div>
          <div className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider mt-1">Total Modules</div>
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 shadow-sm text-center">
          <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{stats.published}</div>
          <div className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider mt-1">Published</div>
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 shadow-sm text-center">
          <div className="text-2xl font-bold text-amber-600 dark:text-amber-400">{stats.drafts}</div>
          <div className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider mt-1">Drafts</div>
        </div>
      </div>

      {/* Add / Edit Form */}
      <AnimatePresence>
        {isAdding && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-white dark:bg-slate-900 rounded-3xl border border-indigo-100 dark:border-indigo-500/30 shadow-md overflow-hidden"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-indigo-100 dark:bg-indigo-500/20 rounded-lg flex items-center justify-center">
                  <Video className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {editing ? `Edit: ${editing.title}` : 'Upload New Training Module'}
                </h3>
              </div>
              <button onClick={() => { setIsAdding(false); setEditing(null); }} className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-slate-500 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 grid md:grid-cols-2 gap-6">
              {/* Left column */}
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Module Title *</label>
                  <input
                    type="text"
                    value={form.title || ''}
                    onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                    placeholder="e.g. AI Fundamentals for Healthcare Teams"
                    className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Description *</label>
                  <textarea
                    value={form.description || ''}
                    onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                    rows={4}
                    placeholder="What will learners walk away knowing and able to do?"
                    className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none bg-white dark:bg-slate-900 text-slate-900 dark:text-white resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    <Link className="w-4 h-4 inline mr-1" />
                    Video URL
                    <span className="ml-2 text-xs text-slate-400 font-normal">(Captions, ElevenLabs, YouTube, Vimeo)</span>
                  </label>
                  <input
                    type="url"
                    value={form.videoUrl || ''}
                    onChange={e => setForm(f => ({ ...f, videoUrl: e.target.value }))}
                    placeholder="https://..."
                    className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Thumbnail Image URL</label>
                  <input
                    type="url"
                    value={form.image || ''}
                    onChange={e => setForm(f => ({ ...f, image: e.target.value }))}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                  />
                  {form.image && (
                    <div className="mt-2 rounded-xl overflow-hidden h-24 bg-slate-100 dark:bg-slate-800">
                      <img src={form.image} alt="preview" className="w-full h-full object-cover" onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                    </div>
                  )}
                </div>
              </div>

              {/* Right column */}
              <div className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                      <Tag className="w-4 h-4 inline mr-1" />
                      Category
                    </label>
                    <select
                      value={form.category || 'Foundations'}
                      onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                      className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                    >
                      {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Level</label>
                    <select
                      value={form.level || 'Beginner'}
                      onChange={e => setForm(f => ({ ...f, level: e.target.value as VideoModule['level'] }))}
                      className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                    >
                      {LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                      <Clock className="w-4 h-4 inline mr-1" />
                      Duration
                    </label>
                    <input
                      type="text"
                      value={form.duration || ''}
                      onChange={e => setForm(f => ({ ...f, duration: e.target.value }))}
                      placeholder="e.g. 32 min"
                      className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                      <BookOpen className="w-4 h-4 inline mr-1" />
                      # of Modules
                    </label>
                    <input
                      type="number"
                      min={1}
                      value={form.modules || 1}
                      onChange={e => setForm(f => ({ ...f, modules: Number(e.target.value) }))}
                      className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                      <Star className="w-4 h-4 inline mr-1" />
                      Rating (1-5)
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={5}
                      step={0.1}
                      value={form.rating || 4.8}
                      onChange={e => setForm(f => ({ ...f, rating: Number(e.target.value) }))}
                      className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                      <Bot className="w-4 h-4 inline mr-1" />
                      Instructor Name
                    </label>
                    <input
                      type="text"
                      value={form.instructor || 'TrainAI Studio'}
                      onChange={e => setForm(f => ({ ...f, instructor: e.target.value }))}
                      className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Requires Module (optional)</label>
                  <select
                    value={form.requires ?? ''}
                    onChange={e => setForm(f => ({ ...f, requires: e.target.value ? Number(e.target.value) : undefined }))}
                    className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                  >
                    <option value="">No prerequisite</option>
                    {videos.filter(v => v.id !== editing?.id).map(v => (
                      <option key={v.id} value={v.id}>{v.title}</option>
                    ))}
                  </select>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                  <label className="flex items-center justify-between cursor-pointer p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white text-sm">Publish immediately</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Make visible to all enrolled companies</p>
                    </div>
                    <div
                      onClick={() => setForm(f => ({ ...f, published: !f.published }))}
                      className={cn("w-11 h-6 rounded-full relative transition-colors cursor-pointer", form.published ? "bg-indigo-600" : "bg-slate-200 dark:bg-slate-700")}
                    >
                      <div className={cn("w-4 h-4 bg-white rounded-full absolute top-1 transition-transform shadow-sm", form.published ? "translate-x-6" : "translate-x-1")} />
                    </div>
                  </label>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
              <button onClick={() => { setIsAdding(false); setEditing(null); }} className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={!form.title?.trim() || !form.description?.trim() || saving || saved}
                className={cn(
                  "flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-colors shadow-sm",
                  saved
                    ? "bg-emerald-600 text-white"
                    : "bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
                )}
              >
                {saving ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : saved ? (
                  <><CheckCircle2 className="w-4 h-4" /> Saved!</>
                ) : (
                  <><Save className="w-4 h-4" /> {editing ? 'Save Changes' : 'Create Module'}</>
                )}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          placeholder="Search modules..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
        />
      </div>

      {/* Video List */}
      <div className="space-y-3">
        {filtered.map((video) => (
          <motion.div
            key={video.id}
            layout
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className={cn(
              "bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden",
              !video.published && "opacity-70"
            )}
          >
            <div className="flex items-center gap-4 p-4">
              {/* Thumbnail */}
              <div className="w-20 h-14 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 flex-shrink-0">
                <img
                  src={video.image || 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=400'}
                  alt={video.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className={cn(
                    "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider",
                    video.published
                      ? "bg-emerald-100 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                      : "bg-amber-100 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400"
                  )}>
                    {video.published ? 'Published' : 'Draft'}
                  </span>
                  <span className="text-xs text-slate-400">{video.category}</span>
                  <span className="text-xs text-slate-400">·</span>
                  <span className="text-xs text-slate-400">{video.level}</span>
                </div>
                <h4 className="font-semibold text-slate-900 dark:text-white text-sm leading-tight truncate">{video.title}</h4>
                <div className="flex items-center gap-3 mt-1 text-xs text-slate-400">
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{video.duration}</span>
                  <span className="flex items-center gap-1"><Star className="w-3 h-3 text-amber-400" />{video.rating}</span>
                  <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" />{video.modules} parts</span>
                  {video.videoUrl ? (
                    <span className="flex items-center gap-1 text-emerald-500"><CheckCircle2 className="w-3 h-3" />Has video</span>
                  ) : (
                    <span className="flex items-center gap-1 text-amber-500"><Upload className="w-3 h-3" />No video URL</span>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={() => handleToggle(video.id)}
                  title={video.published ? 'Unpublish' : 'Publish'}
                  className={cn(
                    "p-2 rounded-lg transition-colors text-sm",
                    video.published
                      ? "text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-500/10"
                      : "text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                  )}
                >
                  {video.published ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => openEdit(video)}
                  className="p-2 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setDeleteConfirm(video.id)}
                  className="p-2 rounded-lg text-slate-400 hover:bg-red-50 dark:hover:bg-red-500/10 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
