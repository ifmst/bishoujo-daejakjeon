import { defineConfig } from '@apps-in-toss/web-framework/config';

export default defineConfig({
  // 앱인토스 콘솔에 등록한 앱 이름(영문 kebab-case)과 같아야 업로드됩니다.
  appName: 'bishoujo-daejakjeon',
  permissions: [],
  webView: { bounces: false, pullToRefreshEnabled: false, overScrollMode: 'never' },
  webBundleDir: 'dist',
  brand: { primaryColor: '#FF4F9A' },
});
