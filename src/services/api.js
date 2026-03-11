import { API_BASE_URL } from '../utils/constants';

export const searchMealsByName = async query => {
  try {
    const response = await fetch(`${API_BASE_URL}/search.php?s=${query}`);
    const data = await response.json();
    return data.meals || [];
  } catch (error) {
    console.error('Error fetching meals:', error);
    throw error;
  }
};

export const getMealDetailsById = async id => {
  try {
    const response = await fetch(`${API_BASE_URL}/lookup.php?i=${id}`);
    const data = await response.json();
    return data.meals ? data.meals[0] : null;
  } catch (error) {
    console.error('Error fetching meal details:', error);
    throw error;
  }
};

export const getDefaultMeals = async () => {
  try {
    const letters = ['c', 's'];
    const requests = letters.map(letter =>
      fetch(`${API_BASE_URL}/search.php?f=${letter}`).then(res => res.json()),
    );
    const results = await Promise.all(requests);
    const meals = results.flatMap(data => data.meals || []);
    return meals.slice(0, 50); // Get up to 50 meals
  } catch (error) {
    console.error('Error fetching default meals:', error);
    throw error;
  }
};
