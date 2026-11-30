import { useState, useRef, useEffect, useCallback } from 'react';
import { Episode, PlayerState } from './types';
import { genres, collections, recentEpisodes, onThisDay, getRandomEpisode, searchEpisodes, getPlayUrl, getDownloadUrl, getSeriesUrl, getCollectionUrl } from './data';
import { Search, Home, Grid3x3, Radio, Heart, Play, Pause, SkipForward, SkipBack, Download, ExternalLink, ChevronLeft, X, Volume2, Shuffle } from 'lucide-react';

type View = 'home' | 'genres' | 'search' | 'collections' | 'player' | 'recent' | 'genre-detail' | 'spin';

function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [playerState, setPlayerState] = useState<PlayerState>({
    episode: null,
    isPlaying: false,
    currentTime: 0,
    duration: 0,
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<string>('');
  const [showPlayer, setShowPlayer] = useState(false);
  const [toast, setToast] = useState<string>('');
  const [spinning, setSpinning] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  const playEpisode = useCallback((episode: Episode) => {
    setPlayerState(prev => ({
      ...prev,
      episode,
      isPlaying: true,
    }));
    setShowPlayer(true);
    // Open the play URL in the browser since we can't directly stream
    // In production with scraper, this would use direct audio URLs
    showToast(`Now playing: ${episode.series}`);
  }, []);

  const togglePlay = () => {
    setPlayerState(prev => ({ ...prev, isPlaying: !prev.isPlaying }));
  };

  const openExternal = (url: string) => {
    window.open(url, '_blank');
  };

  const handleSpin = () => {
    setSpinning(true);
    setTimeout(() => {
      const episode = getRandomEpisode();
      playEpisode(episode);
      setSpinning(false);
    }, 2000);
  };

  const searchResults = searchQuery.length > 1 ? searchEpisodes(searchQuery) : [];

  // Render views
  const renderHome = () => (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <div className="text-center py-6 px-4">
        <div className="text-4xl mb-2">📻</div>
        <h1 className="text-2xl font-bold mb-1">RadioEchoes</h1>
        <p className="text-sm text-[var(--color-text-muted)]">Old Time Radio • 130,001 Episodes • Free</p>
      </div>

      {/* Spin the Dial */}
      <div className="flex flex-col items-center py-6">
        <div 
          className={`radio-dial ${spinning ? 'animate-spin-dial' : ''}`}
          onClick={handleSpin}
        >
          <div className="radio-dial-inner">
            {spinning ? '📻' : '🎛️'}
          </div>
        </div>
        <p className="mt-4 text-sm font-semibold">Spin the Dial</p>
        <p className="text-xs text-[var(--color-text-muted)]">Discover something new!</p>
      </div>

      {/* On This Day */}
      <div className="px-4 mb-6">
        <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
          📅 On This Day in Radio
        </h2>
        <div className="space-y-2">
          {onThisDay.slice(0, 4).map((entry, i) => (
            <div key={i} className="episode-item">
              <div className="flex-1 min-w-0">
                <p className="text-xs text-[var(--color-accent)] font-semibold">{entry.year}</p>
                <p className="text-sm font-medium truncate">{entry.series}</p>
                <p className="text-xs text-[var(--color-text-muted)] truncate">{entry.title}</p>
              </div>
              <button 
                onClick={() => openExternal(getPlayUrl(entry.id))}
                className="p-2 rounded-full bg-[var(--color-accent)] text-white flex-shrink-0"
              >
                <Play size={14} />
              </button>
            </div>
          ))}
        </div>
        <button 
          onClick={() => openExternal('https://radioechoes.com/?page=onthisday')}
          className="btn-secondary w-full mt-3 text-center"
        >
          See all episodes from today →
        </button>
      </div>

      {/* Recent Additions */}
      <div className="px-4 mb-6">
        <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
          🆕 Recent Additions
        </h2>
        <div className="space-y-2">
          {recentEpisodes.slice(0, 8).map((ep) => (
            <div key={ep.id} className="episode-item">
              <button 
                onClick={() => playEpisode(ep)}
                className="p-2 rounded-full bg-[var(--color-bg-surface)] text-[var(--color-accent)] flex-shrink-0"
              >
                <Play size={14} />
              </button>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{ep.series}</p>
                <p className="text-xs text-[var(--color-text-muted)] truncate">{ep.title}</p>
                <p className="text-xs text-[var(--color-text-muted)]">{ep.date} • {ep.duration} • {ep.genre}</p>
              </div>
              <button 
                onClick={() => openExternal(ep.downloadUrl)}
                className="p-2 text-[var(--color-text-muted)] flex-shrink-0"
              >
                <Download size={14} />
              </button>
            </div>
          ))}
        </div>
        <button 
          onClick={() => setCurrentView('recent')}
          className="btn-secondary w-full mt-3 text-center"
        >
          View all recent →
        </button>
      </div>

      {/* Quick Genre Access */}
      <div className="px-4 mb-24">
        <h2 className="text-lg font-bold mb-3">🎭 Popular Genres</h2>
        <div className="grid grid-cols-3 gap-2">
          {genres.slice(0, 9).map((genre) => (
            <div 
              key={genre.name}
              className="genre-card"
              onClick={() => { setSelectedGenre(genre.name); setCurrentView('genre-detail'); }}
            >
              <div className="text-2xl mb-1">{genre.icon}</div>
              <p className="text-xs font-medium">{genre.name}</p>
              <p className="text-[10px] text-[var(--color-text-muted)]">{genre.episodeCount.toLocaleString()}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderGenres = () => (
    <div className="animate-fade-in px-4 pb-24">
      <h2 className="text-xl font-bold mb-4">📚 All Genres</h2>
      <p className="text-sm text-[var(--color-text-muted)] mb-4">21 genres • 130,001 episodes</p>
      <div className="grid grid-cols-2 gap-3">
        {genres.map((genre) => (
          <div 
            key={genre.name}
            className="genre-card"
            onClick={() => { setSelectedGenre(genre.name); setCurrentView('genre-detail'); }}
          >
            <div className="text-3xl mb-2">{genre.icon}</div>
            <p className="text-sm font-semibold">{genre.name}</p>
            <p className="text-xs text-[var(--color-text-muted)]">{genre.episodeCount.toLocaleString()} episodes</p>
          </div>
        ))}
      </div>
    </div>
  );

  const renderGenreDetail = () => {
    const genreEpisodes = recentEpisodes.filter(ep => ep.genre === selectedGenre);
    const genre = genres.find(g => g.name === selectedGenre);
    
    return (
      <div className="animate-fade-in px-4 pb-24">
        <button 
          onClick={() => setCurrentView('genres')}
          className="flex items-center gap-2 text-[var(--color-accent)] mb-4"
        >
          <ChevronLeft size={18} /> Back to Genres
        </button>
        <div className="text-center mb-4">
          <div className="text-4xl mb-2">{genre?.icon}</div>
          <h2 className="text-xl font-bold">{selectedGenre}</h2>
          <p className="text-sm text-[var(--color-text-muted)]">{genre?.episodeCount.toLocaleString()} episodes</p>
        </div>
        
        {genreEpisodes.length > 0 ? (
          <div className="space-y-2">
            {genreEpisodes.map((ep) => (
              <div key={ep.id} className="episode-item">
                <button 
                  onClick={() => playEpisode(ep)}
                  className="p-2 rounded-full bg-[var(--color-bg-surface)] text-[var(--color-accent)] flex-shrink-0"
                >
                  <Play size={14} />
                </button>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{ep.series}</p>
                  <p className="text-xs text-[var(--color-text-muted)] truncate">{ep.title}</p>
                  <p className="text-xs text-[var(--color-text-muted)]">{ep.date} • {ep.duration}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-[var(--color-text-muted)] mb-4">Browse all {genre?.episodeCount.toLocaleString()} episodes on RadioEchoes.com</p>
            <button 
              onClick={() => openExternal(`https://radioechoes.com/?page=genre&genre=${encodeURIComponent(selectedGenre)}`)}
              className="btn-primary"
            >
              Open in Browser <ExternalLink size={14} className="inline ml-1" />
            </button>
          </div>
        )}
      </div>
    );
  };

  const renderSearch = () => (
    <div className="animate-fade-in px-4 pb-24">
      <div className="relative mb-4">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
        <input
          type="text"
          className="search-input"
          placeholder="Search shows, episodes, genres..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          autoFocus
        />
        {searchQuery && (
          <button 
            onClick={() => setSearchQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {searchQuery.length > 1 && (
        <>
          <p className="text-sm text-[var(--color-text-muted)] mb-3">{searchResults.length} results</p>
          <div className="space-y-2">
            {searchResults.map((ep) => (
              <div key={ep.id} className="episode-item">
                <button 
                  onClick={() => playEpisode(ep)}
                  className="p-2 rounded-full bg-[var(--color-bg-surface)] text-[var(--color-accent)] flex-shrink-0"
                >
                  <Play size={14} />
                </button>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{ep.series}</p>
                  <p className="text-xs text-[var(--color-text-muted)] truncate">{ep.title}</p>
                  <p className="text-xs text-[var(--color-text-muted)]">{ep.genre} • {ep.date}</p>
                </div>
              </div>
            ))}
          </div>
          {searchResults.length === 0 && (
            <div className="text-center py-8">
              <p className="text-4xl mb-2">🔍</p>
              <p className="text-[var(--color-text-muted)]">No results found locally.</p>
              <button 
                onClick={() => openExternal(`https://radioechoes.com/?page=search&q=${encodeURIComponent(searchQuery)}`)}
                className="btn-primary mt-4"
              >
                Search on RadioEchoes.com
              </button>
            </div>
          )}
        </>
      )}

      {searchQuery.length <= 1 && (
        <div className="text-center py-12">
          <p className="text-4xl mb-3">🎙️</p>
          <p className="text-[var(--color-text-muted)]">Search across 130,001 episodes</p>
          <p className="text-xs text-[var(--color-text-muted)] mt-2">Try "Jack Benny", "SciFi", or "Detective"</p>
        </div>
      )}
    </div>
  );

  const renderCollections = () => (
    <div className="animate-fade-in px-4 pb-24">
      <h2 className="text-xl font-bold mb-2">📦 Collections</h2>
      <p className="text-sm text-[var(--color-text-muted)] mb-4">Curated shows around themes and holidays</p>
      <div className="space-y-3">
        {collections.map((col) => (
          <div 
            key={col.id}
            className="collection-card"
            onClick={() => openExternal(getCollectionUrl(col.id))}
          >
            <div className="flex items-start gap-3">
              <span className="text-3xl">{col.icon}</span>
              <div className="flex-1">
                <h3 className="font-semibold text-sm">{col.name}</h3>
                <p className="text-xs text-[var(--color-text-muted)] mt-1">{col.description}</p>
                <p className="text-xs text-[var(--color-accent)] mt-2 font-medium">{col.episodeCount} episodes →</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderRecent = () => (
    <div className="animate-fade-in px-4 pb-24">
      <button 
        onClick={() => setCurrentView('home')}
        className="flex items-center gap-2 text-[var(--color-accent)] mb-4"
      >
        <ChevronLeft size={18} /> Back
      </button>
      <h2 className="text-xl font-bold mb-2">🆕 Recent Additions</h2>
      <p className="text-sm text-[var(--color-text-muted)] mb-4">Latest 250 episodes added to RadioEchoes</p>
      <div className="space-y-2">
        {recentEpisodes.map((ep, i) => (
          <div key={ep.id} className="episode-item">
            <span className="text-xs text-[var(--color-text-muted)] w-6 text-center flex-shrink-0">{i + 1}</span>
            <button 
              onClick={() => playEpisode(ep)}
              className="p-2 rounded-full bg-[var(--color-bg-surface)] text-[var(--color-accent)] flex-shrink-0"
            >
              <Play size={14} />
            </button>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{ep.series}</p>
              <p className="text-xs text-[var(--color-text-muted)] truncate">{ep.title}</p>
              <p className="text-xs text-[var(--color-text-muted)]">{ep.date} • {ep.duration} • {ep.size} • {ep.genre}</p>
            </div>
            <button 
              onClick={() => openExternal(ep.downloadUrl)}
              className="p-2 text-[var(--color-text-muted)] flex-shrink-0"
            >
              <Download size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  const renderPlayerOverlay = () => {
    if (!showPlayer || !playerState.episode) return null;
    const ep = playerState.episode;
    
    return (
      <div className="fixed inset-0 bg-[var(--color-bg-dark)] z-[150] flex flex-col animate-fade-in">
        <div className="safe-top p-4 flex items-center justify-between">
          <button onClick={() => setShowPlayer(false)} className="text-[var(--color-text-muted)]">
            <ChevronLeft size={24} />
          </button>
          <span className="text-sm font-medium">Now Playing</span>
          <button onClick={() => setShowPlayer(false)} className="text-[var(--color-text-muted)]">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center px-8">
          {/* Album art / Radio visual */}
          <div className="w-48 h-48 rounded-full bg-gradient-to-br from-[var(--color-bg-surface)] to-[var(--color-bg-card)] flex items-center justify-center mb-8 shadow-2xl">
            {playerState.isPlaying ? (
              <div className="flex items-end gap-1 h-12">
                <div className="audio-bar"></div>
                <div className="audio-bar"></div>
                <div className="audio-bar"></div>
                <div className="audio-bar"></div>
                <div className="audio-bar"></div>
              </div>
            ) : (
              <span className="text-6xl">📻</span>
            )}
          </div>

          {/* Track info */}
          <div className="text-center w-full mb-8">
            <h3 className="text-lg font-bold truncate">{ep.series}</h3>
            <p className="text-sm text-[var(--color-text-muted)] truncate mt-1">{ep.title}</p>
            <p className="text-xs text-[var(--color-text-muted)] mt-2">{ep.date} • {ep.duration} • {ep.genre}</p>
          </div>

          {/* Progress */}
          <div className="w-full mb-6">
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: playerState.isPlaying ? '35%' : '0%' }}></div>
            </div>
            <div className="flex justify-between mt-1">
              <span className="text-xs text-[var(--color-text-muted)]">0:00</span>
              <span className="text-xs text-[var(--color-text-muted)]">{ep.duration}</span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-8">
            <button className="text-[var(--color-text-muted)]">
              <SkipBack size={28} />
            </button>
            <button 
              onClick={togglePlay}
              className="w-16 h-16 rounded-full bg-[var(--color-accent)] flex items-center justify-center shadow-lg"
            >
              {playerState.isPlaying ? <Pause size={28} /> : <Play size={28} className="ml-1" />}
            </button>
            <button className="text-[var(--color-text-muted)]">
              <SkipForward size={28} />
            </button>
          </div>

          {/* Action buttons */}
          <div className="flex gap-4 mt-8">
            <button 
              onClick={() => openExternal(ep.playUrl)}
              className="btn-secondary flex items-center gap-2"
            >
              <ExternalLink size={14} /> Open on Web
            </button>
            <button 
              onClick={() => openExternal(ep.downloadUrl)}
              className="btn-secondary flex items-center gap-2"
            >
              <Download size={14} /> Download
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderMiniPlayer = () => {
    if (!showPlayer || !playerState.episode) return null;
    
    return (
      <div 
        className="player-bar flex items-center gap-3"
        onClick={() => {}}
      >
        <div className="w-10 h-10 rounded-lg bg-[var(--color-bg-surface)] flex items-center justify-center flex-shrink-0">
          {playerState.isPlaying ? (
            <div className="flex items-end gap-0.5 h-5">
              <div className="audio-bar" style={{height: '8px'}}></div>
              <div className="audio-bar" style={{height: '8px'}}></div>
              <div className="audio-bar" style={{height: '8px'}}></div>
            </div>
          ) : (
            <span className="text-lg">📻</span>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium truncate">{playerState.episode.series}</p>
          <p className="text-xs text-[var(--color-text-muted)] truncate">{playerState.episode.title}</p>
        </div>
        <button 
          onClick={(e) => { e.stopPropagation(); togglePlay(); }}
          className="p-2 text-white"
        >
          {playerState.isPlaying ? <Pause size={22} /> : <Play size={22} />}
        </button>
        <button 
          onClick={(e) => { e.stopPropagation(); openExternal(playerState.episode!.downloadUrl); }}
          className="p-2 text-[var(--color-text-muted)]"
        >
          <Download size={18} />
        </button>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="app-header">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">📻</span>
            <div>
              <h1 className="text-lg font-bold leading-tight">RadioEchoes</h1>
              <p className="text-[10px] text-[var(--color-text-muted)]">Old Time Radio</p>
            </div>
          </div>
          <button 
            onClick={() => openExternal('https://future.radioechoes.com/?page=support')}
            className="btn-secondary text-xs py-1.5 px-3"
          >
            ❤️ Support
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className={`flex-1 ${showPlayer ? 'pb-20' : 'pb-16'}`}>
        {currentView === 'home' && renderHome()}
        {currentView === 'genres' && renderGenres()}
        {currentView === 'genre-detail' && renderGenreDetail()}
        {currentView === 'search' && renderSearch()}
        {currentView === 'collections' && renderCollections()}
        {currentView === 'recent' && renderRecent()}
      </main>

      {/* Mini Player */}
      {renderMiniPlayer()}

      {/* Full Player Overlay */}
      {renderPlayerOverlay()}

      {/* Bottom Navigation */}
      <nav className="bottom-nav">
        <button 
          className={`nav-item ${currentView === 'home' ? 'active' : ''}`}
          onClick={() => setCurrentView('home')}
        >
          <Home size={20} />
          <span>Home</span>
        </button>
        <button 
          className={`nav-item ${currentView === 'search' ? 'active' : ''}`}
          onClick={() => setCurrentView('search')}
        >
          <Search size={20} />
          <span>Search</span>
        </button>
        <button 
          className={`nav-item ${currentView === 'genres' || currentView === 'genre-detail' ? 'active' : ''}`}
          onClick={() => setCurrentView('genres')}
        >
          <Grid3x3 size={20} />
          <span>Genres</span>
        </button>
        <button 
          className={`nav-item ${currentView === 'collections' ? 'active' : ''}`}
          onClick={() => setCurrentView('collections')}
        >
          <Radio size={20} />
          <span>Collections</span>
        </button>
        <button 
          className={`nav-item`}
          onClick={handleSpin}
        >
          <Shuffle size={20} />
          <span>Spin</span>
        </button>
      </nav>

      {/* Toast */}
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

export default App;
