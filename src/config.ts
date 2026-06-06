// Central Configuration for Notification Filter Project

/**
 * Configure your Google Drive download link for the compiled APK here.
 * You can either replace the placeholder link below directly,
 * or configure VITE_APK_DOWNLOAD_URL in your Netlify/deployment dashboard environment variables.
 */
export const APK_DOWNLOAD_URL = 
  (import.meta as any).env?.VITE_APK_DOWNLOAD_URL || 
  "https://drive.google.com/drive/folders/placeholder-apk-notify-filter-link";
