export interface Avatar {
  id: string;
  name: string;
  imageUrl: string;
}

export interface VoiceOption {
  id: string;
  name: string;
  gender: 'male' | 'female' | 'neutral';
  preview?: string;
}

export interface VideoProject {
  id: string;
  title: string;
  createdAt: Date;
  updatedAt: Date;
  backgroundId: string;
  audioUrl?: string;
  script: string;
  captions: Caption[];
  videoUrl?: string;
}

export interface Caption {
  id: string;
  text: string;
  startTime: number;
  endTime: number;
}

export interface Background {
  id: string;
  name: string;
  imageUrl: string;
  category: 'gradient' | 'pattern' | 'solid' | 'image';
}
