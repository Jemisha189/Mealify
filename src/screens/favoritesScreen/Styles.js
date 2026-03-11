import { StyleSheet } from 'react-native';

export default theme =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    listContainer: {
      padding: theme.spacing.m,
    },
    row: {
      justifyContent: 'space-between',
    },
    emptyState: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: theme.spacing.xl,
      marginTop: '50%',
    },
    emptyImage: {
      width: 80,
      height: 80,
      marginBottom: theme.spacing.m,
    },
    emptyText: {
      ...theme.typography.title,
      color: theme.colors.textLight,
      textAlign: 'center',
      marginTop: theme.spacing.m,
    },
  });
