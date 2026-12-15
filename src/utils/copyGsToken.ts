import Clipboard from '@react-native-clipboard/clipboard';
import {Alert} from 'react-native';

export const copyGsToken = (gsToken?: string) => {
  if (!gsToken) {
    Alert.alert(
      'Error',
      'No GS_TOKEN available. Please sign in or refresh your session.',
    );
    return;
  }
  Clipboard.setString(gsToken);
  Alert.alert('Success', 'GS_TOKEN copied to clipboard.');
};
