import { useQuery } from "@tanstack/react-query";
import { Music, Clock, Users, Search, Menu, ChevronLeft, ChevronRight, User, Info } from "lucide-react";
import { useState } from "react";
import { Track } from "@shared/schema";
import MusicPlayer from "@/components/MusicPlayer";
import TrackList from "@/components/TrackList";
import { useAudioPlayer } from "@/hooks/useAudioPlayer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Link } from "wouter";

interface Stats {
  totalTracks: number;
  totalDuration: number;
  uniqueArtists: number;
  totalSize: number;
}

function formatDuration(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  
  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  return `${minutes}m`;
}

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("recent");

  const { data: tracks = [], isLoading: tracksLoading } = useQuery<Track[]>({
    queryKey: ["/api/tracks"],
  });

  const { data: stats } = useQuery<Stats>({
    queryKey: ["/api/stats"],
  });

  const {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    volume,
    error,
    playTrack,
    togglePlayPause,
    setCurrentTime,
    setVolume,
  } = useAudioPlayer();

  // Filter and sort tracks
  const filteredTracks = tracks
    .filter(track => 
      track.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      track.artist.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      switch (sortBy) {
        case "title":
          return a.title.localeCompare(b.title);
        case "artist":
          return a.artist.localeCompare(b.artist);
        case "duration":
          return b.duration - a.duration;
        default:
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
    });

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-card border-r border-border transform transition-transform duration-300 ease-in-out ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      } md:relative md:translate-x-0`}>
        <div className="p-6">
          <div className="flex items-center space-x-3 mb-8">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Music className="text-primary-foreground text-sm" />
            </div>
            <h1 className="text-xl font-bold">IndieBeats</h1>
          </div>
          
          <nav className="space-y-2">
            <a href="#" className="flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium text-primary bg-muted">
              <Music className="w-5 h-5" />
              <span>Sua Biblioteca</span>
            </a>
            <a href="#" className="flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors">
              <Clock className="w-5 h-5" />
              <span>Tocadas Recentemente</span>
            </a>
            <Link href="/sobre" className="flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors">
              <Info className="w-5 h-5" />
              <span>Sobre Nós</span>
            </Link>
          </nav>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="flex-1 md:ml-64">
        {/* Header */}
        <header className="bg-card/50 backdrop-blur-sm border-b border-border p-4 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setSidebarOpen(true)}
              data-testid="sidebar-toggle"
            >
              <Menu className="h-5 w-5" />
            </Button>
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm" className="w-8 h-8 p-0">
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="w-8 h-8 p-0">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                type="text"
                placeholder="Buscar por artistas, músicas..."
                className="w-80 pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                data-testid="search-input"
              />
            </div>
            <Button size="sm" className="w-8 h-8 p-0">
              <User className="h-4 w-4" />
            </Button>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-2">Sua Biblioteca de Músicas</h2>
              <p className="text-muted-foreground">Descubra e toque sua coleção de música independente</p>
            </div>

            {/* Stats Cards */}
            {stats && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-card p-6 rounded-lg border border-border">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                      <Music className="text-primary text-xl" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold" data-testid="total-tracks">{stats.totalTracks}</p>
                      <p className="text-muted-foreground text-sm">Total de Faixas</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-card p-6 rounded-lg border border-border">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                      <Clock className="text-accent text-xl" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold" data-testid="total-duration">{formatDuration(stats.totalDuration)}</p>
                      <p className="text-muted-foreground text-sm">Duração Total</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-card p-6 rounded-lg border border-border">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center">
                      <Users className="text-foreground text-xl" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold" data-testid="unique-artists">{stats.uniqueArtists}</p>
                      <p className="text-muted-foreground text-sm">Artistas</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Music Library */}
            <div className="bg-card rounded-lg border border-border">
              <div className="p-6 border-b border-border">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Biblioteca de Músicas</h3>
                  <div className="flex items-center space-x-4">
                    <div className="md:hidden">
                      <Input
                        type="text"
                        placeholder="Buscar..."
                        className="w-32"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        data-testid="mobile-search-input"
                      />
                    </div>
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="w-32" data-testid="sort-select">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="recent">Recentes</SelectItem>
                        <SelectItem value="title">Título A-Z</SelectItem>
                        <SelectItem value="artist">Artista A-Z</SelectItem>
                        <SelectItem value="duration">Duração</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
              
              <TrackList 
                tracks={filteredTracks}
                isLoading={tracksLoading}
                currentTrack={currentTrack}
                onTrackSelect={playTrack}
              />
            </div>
          </div>
        </div>
      </main>

      {/* Music Player */}
      <MusicPlayer
        currentTrack={currentTrack}
        isPlaying={isPlaying}
        currentTime={currentTime}
        duration={duration}
        volume={volume}
        error={error}
        onPlayPause={togglePlayPause}
        onSeek={setCurrentTime}
        onVolumeChange={setVolume}
      />
    </div>
  );
}
