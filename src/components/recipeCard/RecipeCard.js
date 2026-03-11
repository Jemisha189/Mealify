import React from 'react';
import { TouchableOpacity, Image, Text, View } from 'react-native';
import getStyles from './Styles';
import { useTheme } from '../../hooks/useTheme';

const RecipeCard = ({ meal, onPress }) => {
  const theme = useTheme();
  const styles = getStyles(theme);

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: meal.strMealThumb }}
          style={styles.image}
          resizeMode="cover"
        />
      </View>
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>
          {meal.strMeal}
        </Text>
        <Text style={styles.category} numberOfLines={1}>
          {meal.strCategory || 'Unknown'}{' '}
          {meal.strArea ? `• ${meal.strArea}` : ''}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default RecipeCard;
