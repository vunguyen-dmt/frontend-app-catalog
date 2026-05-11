import { mockCourseAboutResponse } from '@src/__mocks__';
import { extractVideoFromOverview, extractYouTubeVideoId, getMediaUris } from '../utils';

describe('Course Media Utils', () => {
  describe('extractVideoFromOverview', () => {
    it('extracts video from hidden info element', () => {
      const overview = '<div>content</div><p class="course-about-hidden-info d-none">{ "video": "https://cdn.example.com/video.mp4", "videoType": "video/mp4" }</p>';
      expect(extractVideoFromOverview(overview)).toEqual({
        url: 'https://cdn.example.com/video.mp4',
        type: 'video/mp4',
      });
    });

    it('extracts video from any tag with the class', () => {
      const overview = '<div class="course-about-hidden-info">{ "video": "https://cdn.example.com/video.mp4", "videoType": "video/mp4" }</div>';
      expect(extractVideoFromOverview(overview)).toEqual({
        url: 'https://cdn.example.com/video.mp4',
        type: 'video/mp4',
      });
    });

    it('returns null when hidden info element is missing', () => {
      expect(extractVideoFromOverview('<div>no hidden info</div>')).toBeNull();
    });

    it('returns null when inner HTML is not valid JSON', () => {
      const overview = '<p class="course-about-hidden-info">not json</p>';
      expect(extractVideoFromOverview(overview)).toBeNull();
    });

    it('returns null when JSON is missing video field', () => {
      const overview = '<p class="course-about-hidden-info">{ "videoType": "video/mp4" }</p>';
      expect(extractVideoFromOverview(overview)).toBeNull();
    });

    it('returns null when JSON is missing videoType field', () => {
      const overview = '<p class="course-about-hidden-info">{ "video": "https://cdn.example.com/video.mp4" }</p>';
      expect(extractVideoFromOverview(overview)).toBeNull();
    });

    it('returns null for empty overview', () => {
      expect(extractVideoFromOverview('')).toBeNull();
    });
  });

  describe('extractYouTubeVideoId', () => {
    it('extracts video ID from standard YouTube URL', () => {
      expect(extractYouTubeVideoId('https://www.youtube.com/watch?v=abc123')).toBe('abc123');
    });

    it('extracts video ID from YouTube URL with additional parameters', () => {
      expect(extractYouTubeVideoId('https://www.youtube.com/watch?v=abc123&t=30s&feature=share')).toBe('abc123');
    });

    it('extracts video ID from YouTube URL with hash', () => {
      expect(extractYouTubeVideoId('https://www.youtube.com/watch?v=abc123#t=30s')).toBe('abc123');
    });

    it('returns null for non-YouTube URL', () => {
      expect(extractYouTubeVideoId('https://example.com/video')).toBeNull();
    });

    it('returns null for invalid URL', () => {
      expect(extractYouTubeVideoId('not-a-url')).toBeNull();
    });

    it('returns null for empty URL', () => {
      expect(extractYouTubeVideoId('')).toBeNull();
    });
  });

  describe('getMediaUris', () => {
    const mockCourseData = {
      name: mockCourseAboutResponse.name,
      overview: mockCourseAboutResponse.overview,
      media: mockCourseAboutResponse.media,
    };

    it('returns correct URIs when both image and video are present', () => {
      const result = getMediaUris(mockCourseData);
      expect(result).toEqual({
        imageUrl: mockCourseAboutResponse.media.courseImage.uri,
        videoUrl: mockCourseAboutResponse.media.courseVideo?.uri,
      });
    });

    it('returns empty string for imageUrl when courseImage is missing', () => {
      const dataWithoutImage = {
        ...mockCourseData,
        media: {
          courseImage: { uri: '' },
          courseVideo: { uri: mockCourseAboutResponse.media.courseVideo?.uri },
        },
      };
      const result = getMediaUris(dataWithoutImage);
      expect(result).toEqual({
        imageUrl: '',
        videoUrl: mockCourseAboutResponse.media.courseVideo?.uri,
      });
    });

    it('returns empty string for videoUrl when courseVideo is missing', () => {
      const dataWithoutVideo = {
        ...mockCourseData,
        media: {
          courseImage: { uri: mockCourseAboutResponse.media.courseImage.uri },
        },
      };
      const result = getMediaUris(dataWithoutVideo);
      expect(result).toEqual({
        imageUrl: mockCourseAboutResponse.media.courseImage.uri,
        videoUrl: '',
      });
    });

    it('returns empty strings when media object is empty', () => {
      const emptyData = {
        ...mockCourseData,
        media: {
          courseImage: { uri: '' },
        },
      };
      const result = getMediaUris(emptyData);
      expect(result).toEqual({
        imageUrl: '',
        videoUrl: '',
      });
    });

    it('handles null values in media object', () => {
      const dataWithNulls = {
        ...mockCourseData,
        media: {
          courseImage: null,
          courseVideo: null,
        },
      };
      const result = getMediaUris(dataWithNulls as any);
      expect(result).toEqual({
        imageUrl: '',
        videoUrl: '',
      });
    });
  });
});
