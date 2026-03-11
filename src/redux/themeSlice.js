import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Appearance } from 'react-native';

export const loadTheme = createAsyncThunk('theme/loadTheme', async () => {
  const savedTheme = await AsyncStorage.getItem('@theme');
  if (savedTheme) {
    return savedTheme;
  }
  return Appearance.getColorScheme() || 'light';
});

export const toggleTheme = createAsyncThunk(
  'theme/toggleTheme',
  async (_, { getState }) => {
    const currentTheme = getState().theme.mode;
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    await AsyncStorage.setItem('@theme', newTheme);
    return newTheme;
  },
);

const themeSlice = createSlice({
  name: 'theme',
  initialState: {
    mode: 'light',
    status: 'idle',
  },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(loadTheme.fulfilled, (state, action) => {
        state.mode = action.payload;
        state.status = 'succeeded';
      })
      .addCase(toggleTheme.fulfilled, (state, action) => {
        state.mode = action.payload;
      });
  },
});

export default themeSlice.reducer;
