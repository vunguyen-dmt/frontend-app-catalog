import { useMemo } from 'react';
import { useToggle } from '@openedx/paragon';
import { getConfig } from '@edx/frontend-platform';

import noCourseImg from '@src/assets/images/no-course-image.svg';

import { VideoModal } from '@src/generic';
import { CourseAboutIntroVideoModalSlot, CourseAboutIntroVideoButtonSlot } from '@src/plugin-slots/CourseAboutIntroVideoSlots';
import CourseAboutCourseImageSlot from '@src/plugin-slots/CourseAboutCourseImageSlot';
import { extractVideoFromOverview, extractYouTubeVideoId, getMediaUris } from './utils';
import type { CourseMediaTypes } from './types';

const CourseMedia = ({ courseAboutData }: CourseMediaTypes) => {
  const [isOpenVideoModal, openVideoModal, closeVideoModal] = useToggle(false);
  const { imageUrl, videoUrl } = getMediaUris(courseAboutData);
  const overviewVideo = useMemo(() => extractVideoFromOverview(courseAboutData.overview), [courseAboutData.overview]);
  const youTubeVideoId = useMemo(() => extractYouTubeVideoId(videoUrl), [videoUrl]);

  const imgSrc = imageUrl ? `${getConfig().LMS_BASE_URL}${imageUrl}` : noCourseImg;
  const hasVideo = overviewVideo || youTubeVideoId;

  if (!hasVideo) {
    return <CourseAboutCourseImageSlot imgSrc={imgSrc} altText={courseAboutData.name} />;
  }

  return (
    <>
      {overviewVideo ? (
        <VideoModal isOpen={isOpenVideoModal} close={closeVideoModal}>
          <video width="100%" controls autoPlay>
            <source src={overviewVideo.url} type={overviewVideo.type} />
          </video>
        </VideoModal>
      ) : (
        <CourseAboutIntroVideoModalSlot
          isOpen={isOpenVideoModal}
          close={closeVideoModal}
          videoId={youTubeVideoId!}
        />
      )}
      <CourseAboutIntroVideoButtonSlot
        courseImageSrc={imgSrc}
        courseImageAltText={courseAboutData.name}
        openVideoModal={openVideoModal}
      />
    </>
  );
};

export default CourseMedia;
