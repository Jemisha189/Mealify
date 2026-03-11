import React, { useEffect } from 'react';
import { View, Text, FlatList, Image } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { loadFavorites } from '../../redux/recipeSlice';
import RecipeCard from '../../components/recipeCard/RecipeCard';
import getStyles from './Styles';
import { useTheme } from '../../hooks/useTheme';
import { images } from '../../utils/images';

const FavoritesScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const styles = getStyles(theme);

  const { favorites } = useSelector(state => state.recipes);

  useEffect(() => {
    dispatch(loadFavorites());
  }, [dispatch]);

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Image source={images.heart} style={styles.emptyImage} resizeMode="contain" />
      <Text style={styles.emptyText}>You haven't saved any favorites yet.</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={favorites}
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
      />
    </View>
  );
};

export default FavoritesScreen;
