export interface Episode {
  id: number;
  series: string;
  title: string;
  date: string;
  duration: string;
  size: string;
  genre: string;
  addedDate: string;
  playUrl: string;
  downloadUrl: string;
}

export interface Series {
  name: string;
  genre: string;
  episodeCount: number;
}

export interface Genre {
  name: string;
  episodeCount: number;
  icon: string;
}

export interface Collection {
  id: string;
  name: string;
  description: string;
  episodeCount: number;
  icon: string;
}

export interface OnThisDayEntry {
  year: number;
  series: string;
  title: string;
  id: number;
}

export interface PlayerState {
  episode: Episode | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
}
