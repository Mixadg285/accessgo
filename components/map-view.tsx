// Native (iOS/Android): use the real map. Web uses map-view.web.tsx instead,
// because react-native-maps does not support web.
export { default, PROVIDER_GOOGLE } from 'react-native-maps';
