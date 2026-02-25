// components/ThemeText.tsx
import { Text, TextProps } from 'react-native';
import { useTheme } from '../hooks/useTheme';

type Props = TextProps & {
  variant?: 'h1' | 'h2' | 'normal';
};

export const ThemeText = ({ variant = 'normal', style, ...props }: Props) => {
  const { colors } = useTheme();

  return (
    <Text
      {...props}
      style={[
        {
          color: colors.text,
          fontSize: variant === 'h1' ? 25 : variant === 'h2' ? 50 : 16,
          textAlign: 'right',
        },
        style,
      ]}
    />
  );
};