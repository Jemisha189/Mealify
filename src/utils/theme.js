const common = {
  spacing: {
    xs: 4,
    s: 8,
    m: 16,
    l: 24,
    xl: 32,
  },
  borderRadius: {
    s: 8,
    m: 16,
    l: 24,
  },
  typography: {
    header: { fontSize: 28, fontWeight: 'bold' },
    title: { fontSize: 18, fontWeight: '600' },
    body: { fontSize: 14, lineHeight: 20 },
    caption: { fontSize: 12 },
  },
};

export const lightTheme = {
  ...common,
  dark: false,
  colors: {
    primary: '#FF6B6B',
    secondary: '#FFA07A',
    background: '#F9F9F9',
    card: '#FFFFFF',
    text: '#333333',
    textLight: '#888888',
    white: '#FFFFFF',
    black: '#000000',
    error: '#FF0000',
    shadow: '#000000',
    border: '#EEEEEE',
  },
};

export const darkTheme = {
  ...common,
  dark: true,
  colors: {
    primary: '#FF6B6B',
    secondary: '#FFA07A',
    background: '#121212',
    card: '#1E1E1E',
    text: '#FFFFFF',
    textLight: '#AAAAAA',
    white: '#FFFFFF',
    black: '#000000',
    error: '#FF5252',
    shadow: '#000000',
    border: '#333333',
  },
};
