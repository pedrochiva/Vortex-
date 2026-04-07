import React, { useState, useEffect, useMemo } from 'react';
import { 
  Home, 
  TrendingUp, 
  Download, 
  Search, 
  Play, 
  Settings, 
  Menu, 
  X, 
  MoreVertical, 
  Clock, 
  Eye, 
  CheckCircle2, 
  Loader2, 
  Pause, 
  Trash2, 
  ArrowLeft,
  Share2,
  Heart,
  DownloadCloud,
  ChevronLeft,
  Maximize2,
  Volume2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { VideoMetadata, DownloadItem, ViewType } from './types.ts';
import { TRENDING_VIDEOS, CATEGORIES } from './constants.ts';
import { searchVideos } from './services/geminiService.ts';

export default function App() {
  const [activeTab, setActiveTab] = useState<ViewType>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<VideoMetadata[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [downloads, setDownloads] = useState<DownloadItem[]>([]);
  const [selectedVideo, setSelectedVideo] = useState<VideoMetadata | null>(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);

  // Simulate download progress
  useEffect(() => {
    const interval = setInterval(() => {
      setDownloads(prev => prev.map(item => {
        if (item.status === 'downloading' && item.progress < 100) {
          const newProgress = Math.min(100, item.progress + Math.random() * 8);
          return {
            ...item,
            progress: newProgress,
            status: newProgress === 100 ? 'completed' : 'downloading',
            downloadedSize: `${(parseFloat(item.size) * (newProgress / 100)).toFixed(1)}MB`
          };
        }
        return item;
      }));
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!searchQuery.trim()) return;
    
    setIsSearching(true);
    setSearchResults([]); // Clear previous results immediately
    const results = await searchVideos(searchQuery);
    setSearchResults(results);
    setIsSearching(false);
  };

  const startDownload = (video: VideoMetadata) => {
    if (downloads.find(d => d.id === video.id)) return;
    
    const newItem: DownloadItem = {
      ...video,
      progress: 0,
      status: 'downloading',
      size: `${(Math.random() * 150 + 20).toFixed(1)}MB`,
      downloadedSize: '0MB',
      addedAt: Date.now()
    };
    setDownloads(prev => [newItem, ...prev]);
    // Show a small toast or feedback
  };

  const removeDownload = (id: string) => {
    setDownloads(prev => prev.filter(d => d.id !== id));
  };

  const openPlayer = (video: VideoMetadata) => {
    console.log("Opening video:", video);
    setSelectedVideo(video);
    setIsPlayerOpen(true);
  };

  return (
    <div className="flex flex-col h-screen bg-vortex-bg text-white overflow-hidden font-sans">
      {/* Top Header (Mobile) */}
      <header className="h-14 flex items-center justify-between px-4 border-b border-white/5 bg-black/40 backdrop-blur-xl z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 vortex-gradient rounded-lg flex items-center justify-center vortex-glow">
            <Play className="text-white fill-current" size={16} />
          </div>
          <h1 className="text-lg font-bold tracking-tight">Vortex</h1>
        </div>
        <div className="flex items-center gap-4">
          <button className="text-gray-400"><DownloadCloud size={20} /></button>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-red-500 border border-white/10" />
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto custom-scrollbar pb-20">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="p-4 space-y-6"
            >
              {/* Hero / Featured */}
              <section className="relative h-48 rounded-2xl overflow-hidden group">
                <img 
                  src="https://picsum.photos/seed/vortex-mobile/800/600" 
                  alt="Featured" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent p-4 flex flex-col justify-end">
                  <span className="w-fit px-2 py-0.5 bg-vortex-accent rounded text-[8px] font-bold uppercase mb-1">Trending</span>
                  <h2 className="text-lg font-bold leading-tight">New Space Discoveries 2026</h2>
                  <p className="text-[10px] text-gray-400">2.4M views • 2 days ago</p>
                </div>
              </section>

              {/* Categories */}
              <div className="flex gap-2 overflow-x-auto no-scrollbar py-1">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap border transition-all ${
                      activeCategory === cat 
                        ? 'vortex-gradient border-transparent text-white' 
                        : 'bg-white/5 border-white/10 text-gray-400'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Video Feed */}
              <div className="space-y-6">
                {TRENDING_VIDEOS.map(video => (
                  <MobileVideoCard 
                    key={video.id} 
                    video={video} 
                    onPlay={() => openPlayer(video)}
                    onDownload={() => startDownload(video)}
                  />
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'search' && (
            <motion.div
              key="search"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="p-4 space-y-4"
            >
              <form onSubmit={handleSearch} className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input 
                  type="text" 
                  autoFocus
                  placeholder="Search YouTube..." 
                  className="w-full h-12 pl-10 pr-4 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-vortex-accent/50 transition-all text-sm"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </form>

              {isSearching ? (
                <div className="flex flex-col items-center justify-center py-20 space-y-4">
                  <Loader2 className="animate-spin text-vortex-accent" size={32} />
                  <p className="text-xs text-gray-400">Searching YouTube...</p>
                </div>
              ) : searchResults.length > 0 ? (
                <div className="space-y-6">
                  {searchResults.map(video => (
                    <MobileVideoCard 
                      key={video.id} 
                      video={video} 
                      onPlay={() => openPlayer(video)}
                      onDownload={() => startDownload(video)}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 opacity-30">
                  <Search size={48} className="mx-auto mb-4" />
                  <p className="text-sm">Search for your favorite videos</p>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'downloads' && (
            <motion.div
              key="downloads"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="p-4 space-y-4"
            >
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-xl font-bold">Downloads</h2>
                <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">
                  {downloads.length} Items
                </span>
              </div>

              {downloads.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-32 opacity-30">
                  <DownloadCloud size={48} className="mb-4" />
                  <p className="text-sm">No downloads yet</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {downloads.map(item => (
                    <MobileDownloadCard 
                      key={item.id} 
                      item={item} 
                      onRemove={() => removeDownload(item.id)}
                      onPlay={() => openPlayer(item)}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Navigation (Mobile) */}
      <nav className="h-16 bg-black/80 backdrop-blur-2xl border-t border-white/5 flex items-center justify-around px-4 fixed bottom-0 left-0 right-0 z-50">
        <NavButton icon={<Home size={22} />} label="Home" active={activeTab === 'home'} onClick={() => setActiveTab('home')} />
        <NavButton icon={<TrendingUp size={22} />} label="Trending" active={activeTab === 'trending'} onClick={() => setActiveTab('trending')} />
        <NavButton icon={<Search size={22} />} label="Search" active={activeTab === 'search'} onClick={() => setActiveTab('search')} />
        <NavButton 
          icon={<Download size={22} />} 
          label="Downloads" 
          active={activeTab === 'downloads'} 
          onClick={() => setActiveTab('downloads')} 
          badge={downloads.filter(d => d.status === 'downloading').length || undefined}
        />
      </nav>

      {/* Full Screen Player Overlay */}
      <AnimatePresence>
        {isPlayerOpen && selectedVideo && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[100] bg-vortex-bg flex flex-col"
          >
            {/* Player Header */}
            <div className="h-14 flex items-center px-4 border-b border-white/5">
              <button onClick={() => setIsPlayerOpen(false)} className="p-2 -ml-2 text-gray-400">
                <ChevronLeft size={24} />
              </button>
              <h2 className="flex-1 text-sm font-bold truncate px-2">{selectedVideo.title}</h2>
              <button className="p-2 text-gray-400"><Share2 size={20} /></button>
            </div>

            {/* Video Container */}
            <div className="aspect-video bg-black w-full relative group">
              {selectedVideo.videoId ? (
                <iframe
                  key={selectedVideo.videoId}
                  src={`https://www.youtube-nocookie.com/embed/${selectedVideo.videoId}?autoplay=1&modestbranding=1&rel=0&enablejsapi=1`}
                  title={selectedVideo.title}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center space-y-4 bg-gray-900">
                  <Play size={48} className="text-vortex-accent opacity-50" />
                  <p className="text-sm text-gray-400">Não foi possível carregar o player interno para este vídeo.</p>
                  <div className="flex gap-2">
                    <a 
                      href={`https://www.youtube.com/watch?v=${selectedVideo.videoId || ''}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="px-6 py-2 vortex-gradient rounded-full text-xs font-bold"
                    >
                      Abrir no YouTube
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Video Info */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6">
              <div>
                <h3 className="text-lg font-bold mb-2">{selectedVideo.title}</h3>
                <div className="flex items-center gap-3 text-xs text-gray-400">
                  <span>{selectedVideo.views} views</span>
                  <span>•</span>
                  <span>{selectedVideo.publishedAt || '2 days ago'}</span>
                </div>
              </div>

              <div className="flex items-center justify-around py-4 border-y border-white/5">
                <ActionButton icon={<Heart size={20} />} label="Like" />
                <ActionButton icon={<Share2 size={20} />} label="Share" />
                <ActionButton 
                  icon={<DownloadCloud size={20} />} 
                  label="Download" 
                  highlight
                  onClick={() => {
                    startDownload(selectedVideo);
                    setIsPlayerOpen(false);
                    setActiveTab('downloads');
                  }}
                />
                <a 
                  href={selectedVideo.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-1.5"
                >
                  <div className="p-2 rounded-full bg-white/5 text-gray-400">
                    <Play size={20} />
                  </div>
                  <span className="text-[9px] font-bold uppercase tracking-wider text-gray-500">YouTube</span>
                </a>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-vortex-accent/20 flex items-center justify-center text-vortex-accent font-bold">
                  {selectedVideo.author[0]}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold">{selectedVideo.author}</p>
                  <p className="text-[10px] text-gray-500">1.2M Subscribers</p>
                </div>
                <button className="px-4 py-1.5 vortex-gradient rounded-full text-xs font-bold">Subscribe</button>
              </div>

              <div className="space-y-4 pt-4">
                <h4 className="text-sm font-bold">Recommended</h4>
                {TRENDING_VIDEOS.map(v => (
                  <div key={v.id} className="flex gap-3" onClick={() => setSelectedVideo(v)}>
                    <div className="w-32 h-20 rounded-xl overflow-hidden flex-shrink-0">
                      <img src={v.thumbnail} alt={v.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1 py-1">
                      <p className="text-xs font-bold line-clamp-2">{v.title}</p>
                      <p className="text-[10px] text-gray-500 mt-1">{v.author} • {v.views}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function NavButton({ icon, label, active, onClick, badge }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void, badge?: number }) {
  return (
    <button onClick={onClick} className="flex flex-col items-center gap-1 relative">
      <div className={`transition-colors ${active ? 'text-vortex-accent' : 'text-gray-500'}`}>
        {icon}
      </div>
      <span className={`text-[9px] font-bold tracking-wider uppercase transition-colors ${active ? 'text-vortex-accent' : 'text-gray-500'}`}>
        {label}
      </span>
      {badge && (
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-vortex-accent text-white text-[8px] font-bold rounded-full flex items-center justify-center">
          {badge}
        </span>
      )}
    </button>
  );
}

function MobileVideoCard({ video, onPlay, onDownload }: { video: VideoMetadata, onPlay: () => void, onDownload: () => void }) {
  return (
    <div className="space-y-3 group">
      <div className="relative aspect-video rounded-2xl overflow-hidden bg-white/5" onClick={onPlay}>
        <img 
          src={video.thumbnail} 
          alt={video.title} 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute bottom-2 right-2 px-1.5 py-0.5 bg-black/80 backdrop-blur-md rounded text-[10px] font-bold">
          {video.duration}
        </div>
        <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-active:opacity-100 transition-opacity">
          <Play size={32} className="text-white fill-current" />
        </div>
      </div>
      <div className="flex gap-3 px-1">
        <div className="w-9 h-9 rounded-full bg-white/10 flex-shrink-0 flex items-center justify-center text-xs font-bold border border-white/5">
          {video.author[0]}
        </div>
        <div className="flex-1 min-w-0" onClick={onPlay}>
          <h4 className="text-sm font-bold line-clamp-2 leading-snug">{video.title}</h4>
          <p className="text-[10px] text-gray-500 mt-1">{video.author} • {video.views} views</p>
        </div>
        <button 
          onClick={(e) => { e.stopPropagation(); onDownload(); }}
          className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-vortex-accent"
        >
          <DownloadCloud size={20} />
        </button>
      </div>
    </div>
  );
}

function MobileDownloadCard({ item, onRemove, onPlay }: { item: DownloadItem, onRemove: () => void, onPlay: () => void }) {
  return (
    <div className="glass-card p-3 flex gap-3">
      <div className="w-24 h-16 rounded-lg overflow-hidden flex-shrink-0 relative" onClick={onPlay}>
        <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        {item.status === 'completed' && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <Play size={16} className="text-white fill-current" />
          </div>
        )}
      </div>
      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <div className="flex-1 min-w-0">
            <h4 className="text-xs font-bold truncate">{item.title}</h4>
            <p className="text-[9px] text-gray-500 mt-0.5 uppercase tracking-wider">{item.size} • {item.status}</p>
          </div>
          <button onClick={onRemove} className="p-1 text-gray-500"><Trash2 size={14} /></button>
        </div>
        <div className="space-y-1 mt-2">
          <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${item.progress}%` }}
              className={`h-full rounded-full ${item.status === 'completed' ? 'bg-green-500' : 'vortex-gradient'}`}
            />
          </div>
          <div className="flex justify-between text-[8px] font-bold text-gray-500">
            <span>{item.downloadedSize} / {item.size}</span>
            <span>{Math.round(item.progress)}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ActionButton({ icon, label, highlight, onClick }: { icon: React.ReactNode, label: string, highlight?: boolean, onClick?: () => void }) {
  return (
    <button onClick={onClick} className="flex flex-col items-center gap-1.5">
      <div className={`p-2 rounded-full transition-colors ${highlight ? 'bg-vortex-accent text-white vortex-glow' : 'bg-white/5 text-gray-400'}`}>
        {icon}
      </div>
      <span className="text-[9px] font-bold uppercase tracking-wider text-gray-500">{label}</span>
    </button>
  );
}
