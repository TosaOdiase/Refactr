// utils/constants.ts
export const ACCEPTED_IMAGE_FORMATS = ['jpeg', 'png', 'webp', 'gif', 'tiff'] as const;
export type AllowedImageFormat = typeof ACCEPTED_IMAGE_FORMATS[number];

export const ACCEPTED_DOC_FORMATS = ['pdf', 'docx', 'txt', 'rtf', 'odt'] as const;
export type AllowedDocFormat = typeof ACCEPTED_DOC_FORMATS[number];

export const ACCEPTED_VIDEO_FORMATS = ['mp4', 'avi', 'mov', 'mkv', 'webm'] as const;
export type AllowedVideoFormat = typeof ACCEPTED_VIDEO_FORMATS[number];

export const ACCEPTED_AUDIO_FORMATS = ['mp3', 'wav', 'ogg', 'flac', 'aac'] as const;
export type AllowedAudioFormat = typeof ACCEPTED_AUDIO_FORMATS[number];

