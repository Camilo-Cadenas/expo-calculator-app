// app/index.tsx
import { useRef } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { CalculatorButton } from '../components/CalculatorButton';
import { ThemeText } from '../components/ThemeText';
import { useCalculator } from '../hooks/useCalculator';
import { useTheme } from '../hooks/useTheme';
import { globalStyles } from '../styles/global-styles';

export default function Home() {
  const scrollRef = useRef<ScrollView>(null);
  const { colors, toggleTheme, theme } = useTheme();

  const {
    number,
    formula,
    history,
    buildNumber,
    clean,
    toggleSign,
    deleteLast,
    add,
    subtract,
    multiply,
    divide,
    porcent,
    calculateResult,
  } = useCalculator();

  return (
    <View style={[globalStyles.background, { backgroundColor: colors.background }]}>
      <View style={globalStyles.calculatorContainer}>

        {/* Botón cambiar tema */}
        <TouchableOpacity
          onPress={toggleTheme}
          style={{
            backgroundColor: colors.primary,
            padding: 10,
            borderRadius: 50,
            alignSelf: 'flex-end',
            marginBottom: 5,
          }}
        >
          <Text style={{ color: 'white', fontWeight: 'bold' }}>
            Tema: {theme === 'light' ? 'Oscuro' : 'Claro'}
          </Text>
        </TouchableOpacity>

        {/* Historial */}
        <Text style={{ color: colors.primaryTittle, textAlign: 'center', fontSize: 30 }}>Historial</Text>
        <ScrollView
          ref={scrollRef}
          style={{ maxHeight: 135, marginBottom: 5 }}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}
        >
          {history.map((item, index) => (
            <View key={index} style={{ marginBottom: 5 }}>
              <Text style={{ color: colors.gray, textAlign: 'right' }}>
                {item.expression}
              </Text>
              <Text style={{ color: colors.text, textAlign: 'right', fontSize: 20 }}>
                = {item.result}
              </Text>
            </View>
          ))}
        </ScrollView>

        <ThemeText variant='h1' style={{color: colors.text}}>{formula}</ThemeText>
        <ThemeText variant="h2" style={{color: colors.text}}>{number}</ThemeText>

        {/* Botones */}
        <View style={globalStyles.row}>
          <CalculatorButton label="%" color={colors.primary} onPress={porcent} />
        </View>
        <View style={globalStyles.row}>
          <CalculatorButton label="C" blackText onPress={clean} />
          <CalculatorButton label="+/-" blackText onPress={toggleSign} />
          <CalculatorButton label="del" blackText onPress={deleteLast} />
          <CalculatorButton label="÷" color={colors.primary} onPress={divide} />
        </View>

        <View style={globalStyles.row}>
          <CalculatorButton label="7" onPress={() => buildNumber('7')} />
          <CalculatorButton label="8" onPress={() => buildNumber('8')} />
          <CalculatorButton label="9" onPress={() => buildNumber('9')} />
          <CalculatorButton label="×" color={colors.primary} onPress={multiply} />
        </View>

        <View style={globalStyles.row}>
          <CalculatorButton label="4" onPress={() => buildNumber('4')} />
          <CalculatorButton label="5" onPress={() => buildNumber('5')} />
          <CalculatorButton label="6" onPress={() => buildNumber('6')} />
          <CalculatorButton label="-" color={colors.primary} onPress={subtract} />
        </View>

        <View style={globalStyles.row}>
          <CalculatorButton label="1" onPress={() => buildNumber('1')} />
          <CalculatorButton label="2" onPress={() => buildNumber('2')} />
          <CalculatorButton label="3" onPress={() => buildNumber('3')} />
          <CalculatorButton label="+" color={colors.primary} onPress={add} />
        </View>

        <View style={globalStyles.row}>
          <CalculatorButton label="0" doubleSize onPress={() => buildNumber('0')} />
          <CalculatorButton label="." onPress={() => buildNumber('.')} />
          <CalculatorButton label="=" color={colors.primary} onPress={calculateResult} />
        </View>

      </View>
    </View>
  );
}