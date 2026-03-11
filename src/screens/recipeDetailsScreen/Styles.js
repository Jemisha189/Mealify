import { StyleSheet, Dimensions, Platform } from 'react-native';

const { width } = Dimensions.get('window');

export default theme =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    scrollContent: {
      paddingBottom: theme.spacing.xl,
    },
    loader: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: theme.colors.background,
    },
    imageContainer: {
      width: width,
      height: width * 0.9,
      position: 'relative',
    },
    image: {
      width: '100%',
      height: '100%',
    },
    backButton: {
      position: 'absolute',
      left: 20,
      backgroundColor: theme.colors.card,
      width: 40,
      height: 40,
      borderRadius: 20,
      justifyContent: 'center',
      alignItems: 'center',
      elevation: 10,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.2,
      shadowRadius: 4,
      zIndex: 100,
    },
    headerIcon: {
      width: 16,
      height: 16,
    },
    contentContainer: {
      flex: 1,
      backgroundColor: theme.colors.background,
      paddingHorizontal: theme.spacing.m,
      paddingTop: theme.spacing.m,
    },
    indicator: {
      width: 40,
      height: 5,
      backgroundColor: theme.colors.border,
      borderRadius: 3,
      alignSelf: 'center',
      marginBottom: theme.spacing.m,
    },
    titleRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: theme.spacing.xs,
    },
    title: {
      ...theme.typography.header,
      fontSize: 24,
      color: theme.colors.text,
      flex: 1,
    },
    favoriteButton: {
      backgroundColor: theme.colors.card,
      width: 50,
      height: 50,
      borderRadius: 25,
      justifyContent: 'center',
      alignItems: 'center',
      elevation: 4,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.15,
      shadowRadius: 5,
    },
    favoriteIcon: {
      width: 24,
      height: 24,
    },
    metaContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: theme.spacing.l,
    },
    badge: {
      backgroundColor: theme.colors.primary + '20', // 20% opacity
      paddingHorizontal: theme.spacing.m,
      paddingVertical: theme.spacing.xs,
      borderRadius: 20,
      marginRight: theme.spacing.s,
    },
    badgeText: {
      color: theme.colors.primary,
      fontWeight: '600',
      fontSize: 12,
    },
    areaText: {
      ...theme.typography.caption,
      color: theme.colors.textLight,
      fontSize: 14,
    },
    sectionHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: theme.spacing.m,
    },
    sectionTitle: {
      ...theme.typography.title,
      fontSize: 20,
      color: theme.colors.text,
      marginLeft: theme.spacing.s,
    },
    ingredientsList: {
      backgroundColor: theme.colors.card,
      borderRadius: theme.borderRadius.l,
      padding: theme.spacing.m,
      marginBottom: theme.spacing.l,
    },
    ingredientRow: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: theme.spacing.s,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.background,
    },
    ingredientDot: {
      width: 6,
      height: 6,
      borderRadius: 3,
      backgroundColor: theme.colors.primary,
      marginRight: theme.spacing.m,
    },
    ingredientName: {
      flex: 1,
      fontSize: 15,
      color: theme.colors.text,
      fontWeight: '500',
    },
    ingredientMeasure: {
      fontSize: 14,
      color: theme.colors.textLight,
      fontWeight: '400',
    },
    instructionsCard: {
      backgroundColor: theme.colors.card,
      borderRadius: theme.borderRadius.l,
      padding: theme.spacing.m,
      lineHeight: 24,
    },
    instructions: {
      ...theme.typography.body,
      fontSize: 16,
      color: theme.colors.text,
      lineHeight: 26,
      textAlign: 'justify',
    },
  });
