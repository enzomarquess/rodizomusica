import { Play, Heart, MoreHorizontal } from "lucide-react";
import { Track } from "@shared/schema";
import { Button } from "@/components/ui/button";

interface TrackListProps {
  tracks: Track[];
  isLoading: boolean;
  currentTrack: Track | null;
  onTrackSelect: (track: Track) => void;
}

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export default function TrackList({ tracks, isLoading, currentTrack, onTrackSelect }: TrackListProps) {
  if (isLoading) {
    return (
      <div className="p-6">
        <div className="space-y-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="grid grid-cols-12 gap-4 py-3 px-4">
              <div className="col-span-1 flex items-center">
                <div className="w-4 h-4 bg-muted rounded animate-pulse" />
              </div>
              <div className="col-span-6 md:col-span-5 flex items-center space-x-3">
                <div className="w-10 h-10 bg-muted rounded-md animate-pulse" />
                <div className="space-y-2">
                  <div className="w-32 h-4 bg-muted rounded animate-pulse" />
                  <div className="w-24 h-3 bg-muted rounded animate-pulse md:hidden" />
                </div>
              </div>
              <div className="hidden md:block col-span-3 flex items-center">
                <div className="w-20 h-4 bg-muted rounded animate-pulse" />
              </div>
              <div className="col-span-3 md:col-span-2 flex items-center">
                <div className="w-8 h-4 bg-muted rounded animate-pulse" />
              </div>
              <div className="col-span-2 md:col-span-1 flex items-center space-x-2">
                <div className="w-4 h-4 bg-muted rounded animate-pulse" />
                <div className="w-4 h-4 bg-muted rounded animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (tracks.length === 0) {
    return (
      <div className="p-6 text-center">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
          <Play className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold mb-2">Nenhuma música encontrada</h3>
        <p className="text-muted-foreground mb-4">
          Adicione arquivos MP3 na pasta <code className="bg-muted px-2 py-1 rounded text-sm">/public/music</code> para começar.
        </p>
        <Button variant="outline" data-testid="refresh-library">
          Atualizar Biblioteca
        </Button>
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Track Header */}
      <div className="grid grid-cols-12 gap-4 py-2 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider border-b border-border mb-4">
        <div className="col-span-1">#</div>
        <div className="col-span-6 md:col-span-5">Título</div>
        <div className="hidden md:block col-span-3">Artista</div>
        <div className="col-span-3 md:col-span-2">Duração</div>
        <div className="col-span-2 md:col-span-1">Ações</div>
      </div>
      
      {/* Track List */}
      <div className="space-y-1">
        {tracks.map((track, index) => {
          const isCurrentTrack = currentTrack?.id === track.id;
          
          return (
            <div 
              key={track.id}
              className={`grid grid-cols-12 gap-4 py-3 px-4 hover:bg-muted/50 rounded-md cursor-pointer group ${
                isCurrentTrack ? 'bg-muted/50' : ''
              }`}
              onClick={() => onTrackSelect(track)}
              data-testid={`track-item-${track.id}`}
            >
              <div className="col-span-1 flex items-center">
                <span className={`group-hover:hidden ${isCurrentTrack ? 'text-primary' : 'text-muted-foreground'}`}>
                  {index + 1}
                </span>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="hidden group-hover:flex w-6 h-6 p-0"
                  data-testid={`play-button-${track.id}`}
                >
                  <Play className="h-3 w-3 text-primary" />
                </Button>
              </div>
              
              <div className="col-span-6 md:col-span-5 flex items-center space-x-3">
                <div className="w-10 h-10 bg-muted rounded-md flex items-center justify-center flex-shrink-0">
                  <Play className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="min-w-0">
                  <p className={`font-medium truncate ${isCurrentTrack ? 'text-primary' : ''}`} data-testid={`track-title-${track.id}`}>
                    {track.title}
                  </p>
                  <p className="text-sm text-muted-foreground truncate md:hidden" data-testid={`track-artist-mobile-${track.id}`}>
                    {track.artist}
                  </p>
                </div>
              </div>
              
              <div className="hidden md:block col-span-3 flex items-center">
                <span className="text-muted-foreground" data-testid={`track-artist-${track.id}`}>
                  {track.artist}
                </span>
              </div>
              
              <div className="col-span-3 md:col-span-2 flex items-center">
                <span className="text-muted-foreground" data-testid={`track-duration-${track.id}`}>
                  {formatDuration(track.duration)}
                </span>
              </div>
              
              <div className="col-span-2 md:col-span-1 flex items-center space-x-2">
                <Button variant="ghost" size="sm" className="w-6 h-6 p-0" data-testid={`favorite-track-${track.id}`}>
                  <Heart className="h-3 w-3" />
                </Button>
                <Button variant="ghost" size="sm" className="w-6 h-6 p-0" data-testid={`track-menu-${track.id}`}>
                  <MoreHorizontal className="h-3 w-3" />
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
