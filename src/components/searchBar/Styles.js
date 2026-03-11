import { StyleSheet } from 'react-native';

export default theme =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.colors.card,
      borderRadius: theme.borderRadius.l,
      paddingHorizontal: theme.spacing.m,
      paddingVertical: theme.spacing.s,
      marginHorizontal: theme.spacing.m,
      marginVertical: theme.spacing.s,
      shadowColor: theme.colors.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    input: {
      flex: 1,
      fontSize: theme.typography.body.fontSize,
      color: theme.colors.text,
      marginLeft: theme.spacing.s,
      paddingVertical: 8,
    },
    icon: {
      width: 18,
      height: 18,
      tintColor: theme.colors.textLight,
    },
    closeIcon: {
      width: 12,
      height: 12,
      tintColor: theme.colors.textLight,
    },
  });
