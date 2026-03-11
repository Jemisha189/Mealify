import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export default theme => {
  const cardWidth = (width - theme.spacing.m * 3) / 2; // For 2 columns
  return StyleSheet.create({
    card: {
      width: cardWidth,
      backgroundColor: theme.colors.card,
      borderRadius: theme.borderRadius.m,
      marginBottom: theme.spacing.m,
      shadowColor: theme.colors.shadow,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 6,
      elevation: 4,
      overflow: 'hidden',
    },
    imageContainer: {
      width: '100%',
      height: cardWidth, // Square image
    },
    image: {
      width: '100%',
      height: '100%',
    },
    content: {
      padding: theme.spacing.m,
    },
    title: {
      ...theme.typography.title,
      color: theme.colors.text,
      marginBottom: theme.spacing.xs,
    },
    category: {
      ...theme.typography.caption,
      color: theme.colors.textLight,
    },
  });
};
