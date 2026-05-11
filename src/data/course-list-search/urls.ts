import { getConfig } from '@edx/frontend-platform';

export const getApiBaseUrl = () => getConfig().LMS_BASE_URL;

// export const getCourseListSearchUrl = () => `${getApiBaseUrl()}/search/unstable/v0/course_list_search/`;
export const getCourseListSearchUrl = () => `${getApiBaseUrl()}/api/ga-extensions/v1/catalog/search/`;
