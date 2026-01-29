import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { useAppTheme } from '@/context/theme-context';
import { t } from '@/localization';
import { themeColors } from '@/theme/colors';

type HomeSearchBarProps = {
  value: string;
  onChangeText: (value: string) => void;
  onSubmit: () => void;
};

export function HomeSearchBar({ value, onChangeText, onSubmit }: HomeSearchBarProps) {
  const { theme } = useAppTheme();
  const colors = themeColors[theme];

  return (
    <View style={[styles.searchBar, { borderColor: colors.border }]}>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={t('home.search.placeholder')}
        placeholderTextColor={colors.textSecondary}
        returnKeyType="search"
        onSubmitEditing={onSubmit}
        style={[styles.searchInput, { color: colors.textPrimary }]}
      />
      <Pressable onPress={onSubmit} hitSlop={8}>
        <MaterialCommunityIcons name="magnify" size={22} color={colors.accent} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  searchBar: {
    marginTop: 36,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  searchInput: {
    flex: 1,
    color: '#E5E7EB',
    fontSize: 16,
    marginRight: 12,
  },
});
