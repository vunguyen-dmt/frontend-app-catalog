import type { CourseMediaTypes, ExtractYouTubeVideoIdTypes, OverviewVideo } from './types';

export const extractVideoFromOverview = (overview: string): OverviewVideo | null => {
  const match = overview.match(/<[^>]*class="[^"]*course-about-hidden-info[^"]*"[^>]*>(.*?)<\/[^>]+>/);
  if (!match) {
    return null;
  }

  try {
    const parsed = JSON.parse(match[1].trim());
    if (parsed.video && parsed.videoType) {
      return { url: parsed.video, type: parsed.videoType };
    }
    return null;
  } catch {
    return null;
  }
};

export const extractYouTubeVideoId: ExtractYouTubeVideoIdTypes = (url) => {
  const match = url.match(/[?&]v=([^&#]+)/);
  return match ? match[1] : null;
};

export const getMediaUris = (courseAboutData: CourseMediaTypes['courseAboutData']) => ({
  imageUrl: courseAboutData.media.courseImage?.uri ?? '',
  videoUrl: courseAboutData.media.courseVideo?.uri ?? '',
});
