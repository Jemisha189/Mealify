import { StyleSheet } from 'react-native';

export default theme =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    customHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: theme.spacing.m,
      paddingTop: theme.spacing.l,
      paddingBottom: theme.spacing.s,
    },
    header: {
      ...theme.typography.header,
      color: theme.colors.text,
      marginBottom: -2,
    },
    subtitle: {
      ...theme.typography.caption,
      color: theme.colors.textLight,
      fontSize: 14,
    },
    headerIcons: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    iconButton: {
      marginLeft: theme.spacing.m,
      backgroundColor: theme.colors.card,
      width: 40,
      height: 40,
      borderRadius: 20,
      alignItems: 'center',
      justifyContent: 'center',
      elevation: 2,
      shadowColor: theme.colors.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    headerIconImage: {
      width: 22,
      height: 22,
    },
    listContainer: {
      padding: theme.spacing.m,
      paddingTop: theme.spacing.xs,
    },
    row: {
      justifyContent: 'space-between',
    },
    loader: {
      marginTop: theme.spacing.xl,
    },
    emptyState: {
      alignItems: 'center',
      marginTop: theme.spacing.xl,
      paddingHorizontal: theme.spacing.xl,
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
