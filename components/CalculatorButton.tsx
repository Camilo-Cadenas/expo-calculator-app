// components/CalculatorButton.tsx
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useTheme } from '../hooks/useTheme';

interface Props {
  label: string;
  onPress: () => void;
  color?: string;
  blackText?: boolean;
  doubleSize?: boolean;
}

export const CalculatorButton = ({
  label,
  onPress,
  color,
  blackText,
  doubleSize,
}: Props) => {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.button,
        {
          backgroundColor: color ?? colors.button,
          width: doubleSize ? 170 : 80,
        },
      ]}
    >
      <Text
        style={{
          color: blackText ? '#000' : colors.buttonText,
          fontSize: 24,
          fontWeight: '600',
        }}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    height: 65,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 6,
  },
});