/**
 * Feature policy for iframe, allowing access to certain courseware-related media.
 *
 * We must use the wildcard (*) origin for each feature, as courseware content
 * may be embedded in external iframes. Notably, xblock-lti-consumer is a popular
 * block that iframes external course content.

 * This policy was selected in conference with the edX Security Working Group.
 * Changes to it should be vetted by them (security@edx.org).
 */
export const IFRAME_FEATURE_POLICY = (
  'microphone *; camera *; midi *; geolocation *; encrypted-media *; clipboard-write *'
);

export const DEFAULT_VIDEO_MODAL_HEIGHT = 500;

export const DEFAULT_VIDEO_MODAL_WIDTH = 'auto';

export const DEFAULT_VIDEO_MODAL_SIZE = 'lg';

export const DATE_FORMAT_OPTIONS = { month: 'short', day: 'numeric', year: 'numeric' } as const;

export const CATALOG_PREFIX_PATTERN = /^\[(?:OC|CB|TX|SDH)\]\s*/;

export const ORG_DISPLAY_NAMES: Record<string, string> = {
  TH: 'KHOA CÔNG NGHỆ THÔNG TIN',
  DU: 'KHOA DƯỢC',
  DDXN: 'KHOA ĐIỀU DƯỠNG - KỸ THUẬT Y HỌC',
  HQH: 'KHOA HÀN QUỐC HỌC',
  HT: 'KHOA HỆ THỐNG THÔNG TIN QUẢN LÝ',
  MC: 'KHOA KIẾN TRÚC - MỸ THUẬT',
  KHQHCC: 'KHOA.KHOA HỌC XÃ HỘI - QUAN HỆ CÔNG CHÚNG',
  LU: 'KHOA LUẬT',
  MARQT: 'KHOA MARKETING - KINH DOANH QUỐC TẾ',
  NB: 'KHOA NHẬT BẢN HỌC',
  DL: 'KHOA QUẢN TRỊ DU LỊCH - NHÀ HÀNG - KHÁCH SẠN',
  QT: 'KHOA QUẢN TRỊ KINH DOANH',
  NN: 'KHOA TIẾNG ANH',
  KT: 'KHOA TÀI CHÍNH - THƯƠNG MẠI',
  TQH: 'KHOA TRUNG QUỐC HỌC',
  TT: 'KHOA TRUYỀN THÔNG THIẾT KẾ',
  TYCN: 'KHOA THÚ Y',
  XD: 'KHOA XÂY DỰNG',
  ANNT: 'VIỆN ÂM NHẠC - NGHỆ THUẬT',
  VH: 'VIỆN CÔNG NGHỆ VIỆT HÀN',
  VJ: 'VIỆN CÔNG NGHỆ VIỆT NHẬT',
  VQ: 'VIỆN ĐÀO TẠO QUỐC TẾ',
  DT: 'VIỆN KỸ THUẬT',
  MT: 'VIỆN KHOA HỌC ỨNG DỤNG',
  ML: 'TRUNG TÂM GIÁO DỤC CHÍNH TRỊ - QUỐC PHÒNG',
  CB: 'TRUNG TÂM GIÁO DỤC THỂ CHẤT',
  ĐTNN: 'TRUNG TÂM TIN HỌC - NGOẠI NGỮ - KỸ NĂNG',
  TX: 'VIỆN HỢP TÁC PHÁT TRIỂN ĐÀO TẠO',
  SDH: 'SAU ĐẠI HỌC',
};
