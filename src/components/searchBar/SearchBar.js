import React from 'react';
import { View, TextInput, TouchableOpacity, Image } from 'react-native';
import getStyles from './Styles';
import { useTheme } from '../../hooks/useTheme';
import { images } from '../../utils/images';

const SearchBar = ({ value, onChangeText, onSubmit }) => {
  const theme = useTheme();
  const styles = getStyles(theme);

  return (
    <View style={styles.container}>
      <Image source={images.search} style={styles.icon} resizeMode="contain" />
      <TextInput
        style={styles.input}
        placeholder="Search for a recipe..."
        placeholderTextColor={theme.colors.textLight}
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={onSubmit}
        returnKeyType="search"
      />
      {value.length > 0 && (
        <TouchableOpacity onPress={() => onChangeText('')}>
          <Image source={images.close} style={styles.closeIcon} resizeMode="contain" />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default SearchBar;
