import { useState } from "react";
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Shuffle, Repeat, Heart } from "lucide-react";
import { Track } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";

interface MusicPlayerProps {
  currentTrack: Track | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  error?: string | null;
  onPlayPause: () => void;
  onSeek: (time: number) => void;
  onVolumeChange: (volume: number) => void;
}

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export default function MusicPlayer({
  currentTrack,
  isPlaying,
  currentTime,
  duration,
  volume,
  error,
  onPlayPause,
  onSeek,
  onVolumeChange,
}: MusicPlayerProps) {
  const [isMuted, setIsMuted] = useState(false);
  const [isShuffled, setIsShuffled] = useState(false);
  const [repeatMode, setRepeatMode] = useState(false);

  const handleMute = () => {
    setIsMuted(!isMuted);
    onVolumeChange(isMuted ? volume : 0);
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  if (!currentTrack) {
    return null;
  }

  return (
    <>
      {/* Desktop Player */}
      <div className="hidden lg:block fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50">
        <div className="px-4 py-3">
          {/* Progress Bar */}
          <div className="mb-3">
            <div className="flex items-center space-x-3 text-xs text-muted-foreground mb-1">
              <span data-testid="current-time">{formatTime(currentTime)}</span>
              <div className="flex-1">
                <Slider
                  value={[currentTime]}
                  max={duration}
                  step={1}
                  onValueChange={(value) => onSeek(value[0])}
                  className="cursor-pointer"
                  data-testid="progress-slider"
                />
              </div>
              <span data-testid="total-time">{formatTime(duration)}</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            {/* Currently Playing Info */}
            <div className="flex items-center space-x-3 flex-1 min-w-0">
              <div className="w-12 h-12 bg-muted rounded-md flex items-center justify-center flex-shrink-0">
                <Play className="h-6 w-6 text-muted-foreground" />
              </div>
              <div className="min-w-0">
                <p className="font-medium truncate" data-testid="current-track-title">{currentTrack.title}</p>
                <p className="text-sm text-muted-foreground truncate" data-testid="current-track-artist">{currentTrack.artist}</p>
                {error && (
                  <p className="text-xs text-destructive truncate" data-testid="player-error">{error}</p>
                )}
              </div>
              <Button variant="ghost" size="sm" className="ml-3" data-testid="favorite-button">
                <Heart className="h-4 w-4" />
              </Button>
            </div>
            
            {/* Player Controls */}
            <div className="flex items-center space-x-4 flex-shrink-0">
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setIsShuffled(!isShuffled)}
                className={isShuffled ? "text-primary" : "text-muted-foreground"}
                data-testid="shuffle-button"
              >
                <Shuffle className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" data-testid="previous-button">
                <SkipBack className="h-4 w-4" />
              </Button>
              <Button 
                size="sm"
                onClick={onPlayPause}
                className="w-10 h-10 rounded-full bg-primary hover:bg-primary/80"
                data-testid="play-pause-button"
              >
                {isPlaying ? (
                  <Pause className="h-5 w-5 text-primary-foreground" />
                ) : (
                  <Play className="h-5 w-5 text-primary-foreground ml-0.5" />
                )}
              </Button>
              <Button variant="ghost" size="sm" data-testid="next-button">
                <SkipForward className="h-4 w-4" />
              </Button>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setRepeatMode(!repeatMode)}
                className={repeatMode ? "text-primary" : "text-muted-foreground"}
                data-testid="repeat-button"
              >
                <Repeat className="h-4 w-4" />
              </Button>
            </div>
            
            {/* Volume Controls */}
            <div className="flex items-center space-x-3 flex-1 justify-end">
              <Button variant="ghost" size="sm" onClick={handleMute} data-testid="mute-button">
                {isMuted || volume === 0 ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </Button>
              <div className="w-24">
                <Slider
                  value={[isMuted ? 0 : volume]}
                  max={100}
                  step={1}
                  onValueChange={(value) => {
                    setIsMuted(false);
                    onVolumeChange(value[0]);
                  }}
                  data-testid="volume-slider"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Player */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4 z-40">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
            <Play className="h-6 w-6 text-muted-foreground" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium truncate" data-testid="mobile-current-track-title">{currentTrack.title}</p>
            <p className="text-sm text-muted-foreground truncate" data-testid="mobile-current-track-artist">{currentTrack.artist}</p>
            {error && (
              <p className="text-xs text-destructive truncate" data-testid="mobile-player-error">{error}</p>
            )}
          </div>
          <Button 
            size="sm"
            onClick={onPlayPause}
            className="w-10 h-10 rounded-full bg-primary hover:bg-primary/90"
            data-testid="mobile-play-pause-button"
          >
            {isPlaying ? (
              <Pause className="h-5 w-5 text-primary-foreground" />
            ) : (
              <Play className="h-5 w-5 text-primary-foreground ml-0.5" />
            )}
          </Button>
        </div>
      </div>
    </>
  );
}
