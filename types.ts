export enum AppState {
  WELCOME,
  UPLOADING,
  GENERATING_IMAGES,
  GENERATING_VIDEO,
  GENERATING_LETTER,
  LETTER,
  RESULTS,
}

export interface GeneratedContent {
  images: string[];
  videoUrl?: string;
  letter?: string;
}