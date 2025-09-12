import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertTrackSchema, type Track } from "@shared/schema";
import path from "path";
import fs from "fs";
import { promisify } from "util";

const readdir = promisify(fs.readdir);
const stat = promisify(fs.stat);

// Music metadata extraction helper
function parseAudioMetadata(filename: string): { title: string; artist: string } {
  // Extract title and artist from filename
  // Format: "Artist - Title.mp3" or "Title.mp3"
  const baseName = path.basename(filename, path.extname(filename));
  
  if (baseName.includes(' - ')) {
    const [artist, title] = baseName.split(' - ');
    return { 
      title: title.trim(), 
      artist: artist.trim() 
    };
  }
  
  return { 
    title: baseName.trim(), 
    artist: "Unknown Artist" 
  };
}

async function scanMusicDirectory(): Promise<void> {
  const musicDir = path.join(process.cwd(), 'public', 'music');
  
  try {
    // Ensure music directory exists
    if (!fs.existsSync(musicDir)) {
      fs.mkdirSync(musicDir, { recursive: true });
      return;
    }

    const files = await readdir(musicDir);
    const mp3Files = files.filter(file => 
      path.extname(file).toLowerCase() === '.mp3'
    );

    for (const filename of mp3Files) {
      // Check if track already exists in storage
      const existingTrack = await storage.getTrackByFilename(filename);
      if (existingTrack) continue;

      const filePath = path.join(musicDir, filename);
      const stats = await stat(filePath);
      const { title, artist } = parseAudioMetadata(filename);

      // Default duration - in real app you'd use audio metadata libraries
      const duration = 180; // 3 minutes default

      await storage.createTrack({
        title,
        artist,
        filename,
        duration,
        fileSize: stats.size
      });
    }
  } catch (error) {
    console.error('Error scanning music directory:', error);
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Serve static MP3 files
  app.use('/music', (req, res, next) => {
    const musicDir = path.join(process.cwd(), 'public', 'music');
    
    // Security: prevent directory traversal
    const safePath = path.normalize(req.path);
    if (safePath.includes('..')) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    
    const filePath = path.join(musicDir, safePath);
    
    // Check if file exists and is an MP3
    if (fs.existsSync(filePath) && path.extname(filePath).toLowerCase() === '.mp3') {
      res.setHeader('Content-Type', 'audio/mpeg');
      res.setHeader('Accept-Ranges', 'bytes');
      return res.sendFile(filePath);
    }
    
    res.status(404).json({ error: 'File not found' });
  });

  // Get all tracks
  app.get('/api/tracks', async (req, res) => {
    try {
      // Scan for new files before returning tracks
      await scanMusicDirectory();
      const tracks = await storage.getAllTracks();
      res.json(tracks);
    } catch (error) {
      console.error('Error fetching tracks:', error);
      res.status(500).json({ error: 'Failed to fetch tracks' });
    }
  });

  // Get specific track
  app.get('/api/tracks/:id', async (req, res) => {
    try {
      const track = await storage.getTrack(req.params.id);
      if (!track) {
        return res.status(404).json({ error: 'Track not found' });
      }
      res.json(track);
    } catch (error) {
      console.error('Error fetching track:', error);
      res.status(500).json({ error: 'Failed to fetch track' });
    }
  });

  // Rescan music directory
  app.post('/api/tracks/rescan', async (req, res) => {
    try {
      await scanMusicDirectory();
      const tracks = await storage.getAllTracks();
      res.json({ message: 'Music directory rescanned successfully', tracks });
    } catch (error) {
      console.error('Error rescanning music directory:', error);
      res.status(500).json({ error: 'Failed to rescan music directory' });
    }
  });

  // Get music library stats
  app.get('/api/stats', async (req, res) => {
    try {
      const tracks = await storage.getAllTracks();
      const totalTracks = tracks.length;
      const totalDuration = tracks.reduce((sum, track) => sum + track.duration, 0);
      const uniqueArtists = new Set(tracks.map(track => track.artist)).size;
      
      res.json({
        totalTracks,
        totalDuration: Math.round(totalDuration),
        uniqueArtists,
        totalSize: tracks.reduce((sum, track) => sum + track.fileSize, 0)
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
      res.status(500).json({ error: 'Failed to fetch stats' });
    }
  });

  // Initial scan on server start
  setTimeout(() => {
    scanMusicDirectory().catch(console.error);
  }, 1000);

  const httpServer = createServer(app);
  return httpServer;
}
