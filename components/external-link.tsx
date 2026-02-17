import { openBrowserAsync, WebBrowserPresentationStyle } from 'expo-web-browser';
import { type ComponentProps } from 'react';
import { Linking, Pressable, type GestureResponderEvent } from 'react-native';

type Props = ComponentProps<typeof Pressable> & { href: string };

export function ExternalLink({ href, onPress, ...rest }: Props) {
  const handlePress = async (event: GestureResponderEvent) => {
    onPress?.(event);
    if (process.env.EXPO_OS !== 'web') {
      // Open the link in an in-app browser on native.
      await openBrowserAsync(href, {
        presentationStyle: WebBrowserPresentationStyle.AUTOMATIC,
      });
    } else {
      // Open in default browser on web
      Linking.openURL(href);
    }
  };

  return (
    <Pressable
      {...rest}
      onPress={handlePress}
    />
  );
}
