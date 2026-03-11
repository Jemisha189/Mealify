import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  RefreshControl,
  TouchableOpacity,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchMeals,
  clearSearch,
  fetchInitialData,
} from '../../redux/recipeSlice';
import { toggleTheme } from '../../redux/themeSlice';
import SearchBar from '../../components/searchBar/SearchBar';
import RecipeCard from '../../components/recipeCard/RecipeCard';
import getStyles from './Styles';
import { useTheme } from '../../hooks/useTheme';
import { images } from '../../utils/images';

const HomeScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const styles = getStyles(theme);

  const { searchResults, status, error } = useSelector(state => state.recipes);
  const mode = useSelector(state => state.theme.mode);
  const [query, setQuery] = useState('');

  useEffect(() => {
    dispatch(fetchInitialData());
  }, [dispatch]);

  const handleSearch = text => {
    setQuery(text);
    if (text.trim().length > 2) {
      dispatch(fetchMeals(text));
    } else if (text.trim().length === 0) {
      dispatch(clearSearch());
    }
  };

  const onRefresh = () => {
    if (query.trim().length > 2) {
      dispatch(fetchMeals(query));
    } else if (query.trim().length === 0) {
      dispatch(fetchInitialData());
    }
  };

  const renderEmptyState = () => {
    if (status === 'loading')
      return (
        <ActivityIndicator
          size="large"
          color={theme.colors.primary}
          style={styles.loader}
        />
      );
    if (status === 'idle')
      return (
        <View style={styles.emptyState}>
          <Image source={images.burger} style={styles.emptyImage} resizeMode="contain" />
          <Text style={styles.emptyText}>
            Search for your favorite meals to get started!
          </Text>
        </View>
      );
    if (
      status === 'succeeded' &&
      (!searchResults || searchResults.length === 0)
    )
      return (
        <View style={styles.emptyState}>
          <Image source={images.food} style={styles.emptyImage} resizeMode="contain" />
          <Text style={styles.emptyText}>
            No recipes found. Try another ingredient!
          </Text>
        </View>
      );
    if (status === 'failed')
      return (
        <View style={styles.emptyState}>
          <Image source={images.warning} style={styles.emptyImage} resizeMode="contain" />
          <Text style={styles.emptyText}>{error || 'An error occurred.'}</Text>
        </View>
      );
    return null;
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.customHeader}>
        <View>
          <Text style={styles.header}>Mealify</Text>
          <Text style={styles.subtitle}>Recipe Finder App</Text>
        </View>
        <View style={styles.headerIcons}>
          <TouchableOpacity
            onPress={() => dispatch(toggleTheme())}
            style={styles.iconButton}
          >
            <Image
              source={mode === 'dark' ? images.sun : images.moon}
              style={styles.headerIconImage}
              resizeMode="contain"
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate('Favorites')}
            style={styles.iconButton}
          >
            <Image source={images.heart} style={styles.headerIconImage} resizeMode="contain" />
          </TouchableOpacity>
        </View>
      </View>

      <SearchBar
        value={query}
        onChangeText={handleSearch}
        onSubmit={() => query.trim().length > 0 && dispatch(fetchMeals(query))}
      />

      <FlatList
        data={searchResults}
        keyExtractor={item => item.idMeal}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <RecipeCard
            meal={item}
            onPress={() =>
              navigation.navigate('RecipeDetails', {
                mealId: item.idMeal,
                mealTitle: item.strMeal,
              })
            }
          />
        )}
        ListEmptyComponent={renderEmptyState}
        refreshControl={
          <RefreshControl
            refreshing={status === 'loading' && searchResults.length > 0}
            onRefresh={onRefresh}
            tintColor={theme.colors.primary}
            colors={[theme.colors.primary]}
          />
        }
      />
    </SafeAreaView>
  );
};

export default HomeScreen;
