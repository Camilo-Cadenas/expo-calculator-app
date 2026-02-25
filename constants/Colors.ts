export const Colors = {
  light: {
    background: '#FFFFFF',
    text: '#000000',
    primary: '#336dffd2',
    gray: '#696969',
    lightGray: '#E5E7EB',
    button: '#7e7e7e',
    buttonText: '#ffffff',
    primaryTittle: '#000000',
  },

  dark: {
    background: '#0B1C2D',   // azul marino
    text: '#E6F0FF',
    primary: '#fa9725',
    gray: '#8f8f8f',
    lightGray: '#838383',
    button: '#343e4e',
    buttonText: '#ffffff',
    primaryTittle: '#ffffff',
  },
};

export type ThemeName = keyof typeof Colors;