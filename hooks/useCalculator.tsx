// hooks/useCalculator.tsx
import { useState } from 'react';

type Operator = '+' | '-' | '×' | '÷' | '%';

export const useCalculator = () => {
  const [number, setNumber] = useState('0');
  const [formula, setFormula] = useState('');
  const [history, setHistory] = useState<{ expression: string; result: string }[]>([]);

  const clean = () => {
    setNumber('0');
    setFormula('');
  };

  const buildNumber = (value: string) => {
    if (number === '0' && value !== '.') {
      setNumber(value);
      return;
    }
    if (value === '.' && number.includes('.')) return;
    setNumber((prev) => prev + value);
  };

  const addOperator = (op: Operator) => {
    if (op === '%') {
      // Convertir el número actual a porcentaje
      const porcentValue = (Number(number) / 100).toString();
      setNumber(porcentValue);
      return;
    }

    setFormula((prev) => `${prev}${number}${op}`);
    setNumber('0');
  };

  const add = () => addOperator('+');
  const subtract = () => addOperator('-');
  const multiply = () => addOperator('×');
  const divide = () => addOperator('÷');
  const porcent = () => addOperator('%');

  const calculateResult = () => {
    const expression = `${formula}${number}`;
    const jsExpression = expression.replace(/×/g, '*').replace(/÷/g, '/');

    try {
      const result = eval(jsExpression).toString();
      setHistory((prev) => [...prev, { expression, result }]);
      setNumber(result);
      setFormula('');
    } catch {
      setNumber('Error');
      setFormula('');
    }
  };

  const toggleSign = () => {
    setNumber((prev) => (prev.startsWith('-') ? prev.slice(1) : `-${prev}`));
  };

  const deleteLast = () => {
    setNumber((prev) => (prev.length > 1 ? prev.slice(0, -1) : '0'));
  };

  return {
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
  };
};