import type { CourseMediaPartial } from '../../types';

export interface OverviewVideo {
  url: string;
  type: string;
}

export interface CourseMediaTypes {
  courseAboutData: {
    name: string;
    overview: string;
    media: CourseMediaPartial;
  };
}

export type ExtractYouTubeVideoIdTypes = (url: string) => string | null;
