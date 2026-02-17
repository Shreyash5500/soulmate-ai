import React from 'react';
import { Text, TextProps, StyleProp, TextStyle } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';

type Variant = 'h1' | 'h2' | 'h3' | 'body' | 'caption';

type Props = TextProps & {
  variant?: Variant;
  weight?: 'regular' | 'medium' | 'bold';
  color?: string;
  style?: StyleProp<TextStyle>;
};

export default function AppText({ variant = 'body', weight = 'regular', color, style, children, ...rest }: Props) {
  const theme = useTheme();
  const size = theme.typography.scale[variant] || theme.typography.scale.body;
  const fontWeight = (theme.typography.weights[weight] || theme.typography.weights.regular) as TextStyle['fontWeight'];
  const fontFamily = theme.typography.fontFamily;

  return (
    <Text
      {...rest}
      style={[
        { fontSize: size, fontFamily, fontWeight, color: color || theme.colors.textPrimary },
        style
      ]}
    >
      {children}
    </Text>
  );
}
