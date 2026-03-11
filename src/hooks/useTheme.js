import { useSelector } from 'react-redux';
import { lightTheme, darkTheme } from '../utils/theme';

export const useTheme = () => {
  const mode = useSelector(state => state.theme.mode);
  return mode === 'dark' ? darkTheme : lightTheme;
};
