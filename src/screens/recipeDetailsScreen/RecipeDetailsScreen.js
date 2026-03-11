import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  ActivityIndicator,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { getMealDetailsById } from '../../services/api';
import { toggleFavorite } from '../../redux/recipeSlice';
import getStyles from './Styles';
import { useTheme } from '../../hooks/useTheme';
import { images } from '../../utils/images';

const RecipeDetailsScreen = ({ route, navigation }) => {
  const { mealId } = route.params;
  const dispatch = useDispatch();
  const theme = useTheme();
  const styles = getStyles(theme);
  const insets = useSafeAreaInsets();

  const { favorites } = useSelector(state => state.recipes);
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);

  const isFavorite = favorites.some(fav => fav.idMeal === mealId);

  useEffect(() => {
    let isMounted = true;
    const fetchDetails = async () => {
      try {
        const data = await getMealDetailsById(mealId);
        if (isMounted) {
          setMeal(data);
          setLoading(false);
        }
      } catch (error) {
        if (isMounted) setLoading(false);
      }
    };
    fetchDetails();
    return () => {
      isMounted = false;
    };
  }, [mealId]);

  const handleToggleFavorite = () => {
    if (meal) {
      dispatch(toggleFavorite(meal));
    }
  };

  const renderIngredients = () => {
    const ingredients = [];
    if (!meal) return ingredients;

    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];
      if (ingredient && ingredient.trim() !== '') {
        ingredients.push(
          <View key={i} style={styles.ingredientRow}>
            <View style={styles.ingredientDot} />
            <Text style={styles.ingredientName}>{ingredient}</Text>
            <Text style={styles.ingredientMeasure}>{measure}</Text>
          </View>,
        );
      }
    }
    return ingredients;
  };

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  if (!meal) {
    return (
      <View style={styles.loader}>
        <Text style={styles.instructions}>Failed to load recipe details.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        translucent
        backgroundColor="transparent"
      />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        bounces={false}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: meal.strMealThumb }}
            style={styles.image}
            resizeMode="cover"
          />
          <TouchableOpacity
            style={[styles.backButton, { top: insets.top + 10 }]}
            onPress={() => navigation.goBack()}
            activeOpacity={0.7}
            hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
          >
            <Image source={images.backArrow} style={styles.headerIcon} resizeMode="contain" />
          </TouchableOpacity>
        </View>

        <View style={styles.contentContainer}>
          <View style={styles.titleRow}>
            <Text style={styles.title}>{meal.strMeal}</Text>
            <TouchableOpacity
              onPress={handleToggleFavorite}
              style={styles.favoriteButton}
              activeOpacity={0.7}
            >
              <Image
                source={isFavorite ? images.heart : images.heartGrey}
                style={styles.favoriteIcon}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>

          <View style={styles.metaContainer}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{meal.strCategory}</Text>
            </View>
            <Text style={styles.areaText}>📍 {meal.strArea}</Text>
          </View>

          <View style={styles.sectionHeader}>
            <Text style={{ fontSize: 20 }}>🌿</Text>
            <Text style={styles.sectionTitle}>Ingredients</Text>
          </View>
          <View style={styles.ingredientsList}>{renderIngredients()}</View>

          <View style={styles.sectionHeader}>
            <Text style={{ fontSize: 20 }}>📝</Text>
            <Text style={styles.sectionTitle}>Instructions</Text>
          </View>
          <View style={styles.instructionsCard}>
            <Text style={styles.instructions}>
              {meal.strInstructions?.replace(/\. /g, '.\n')}
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default RecipeDetailsScreen;
