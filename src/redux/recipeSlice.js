import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { searchMealsByName, getDefaultMeals } from '../services/api';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const fetchMeals = createAsyncThunk(
  'recipes/fetchMeals',
  async query => {
    const result = await searchMealsByName(query);
    return result;
  },
);

export const fetchInitialData = createAsyncThunk(
  'recipes/fetchInitialData',
  async () => {
    const result = await getDefaultMeals();
    return result;
  },
);

export const loadFavorites = createAsyncThunk(
  'recipes/loadFavorites',
  async () => {
    const jsonValue = await AsyncStorage.getItem('@favorites');
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  },
);

export const toggleFavorite = createAsyncThunk(
  'recipes/toggleFavorite',
  async (meal, { getState }) => {
    const state = getState();
    const currentFavs = state.recipes.favorites;
    const isFav = currentFavs.some(fav => fav.idMeal === meal.idMeal);

    let newFavs;
    if (isFav) {
      newFavs = currentFavs.filter(fav => fav.idMeal !== meal.idMeal);
    } else {
      newFavs = [...currentFavs, meal];
    }

    await AsyncStorage.setItem('@favorites', JSON.stringify(newFavs));
    return newFavs;
  },
);

const recipeSlice = createSlice({
  name: 'recipes',
  initialState: {
    searchResults: [],
    defaultMeals: [],
    favorites: [],
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
  },
  reducers: {
    clearSearch: state => {
      state.searchResults = state.defaultMeals;
      state.status = 'succeeded';
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchMeals.pending, state => {
        state.status = 'loading';
      })
      .addCase(fetchMeals.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.searchResults = action.payload;
      })
      .addCase(fetchMeals.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(fetchInitialData.pending, state => {
        state.status = 'loading';
      })
      .addCase(fetchInitialData.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.searchResults = action.payload;
        state.defaultMeals = action.payload;
      })
      .addCase(fetchInitialData.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(loadFavorites.fulfilled, (state, action) => {
        state.favorites = action.payload;
      })
      .addCase(toggleFavorite.fulfilled, (state, action) => {
        state.favorites = action.payload;
      });
  },
});

export const { clearSearch } = recipeSlice.actions;
export default recipeSlice.reducer;
