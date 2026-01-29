import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useAppTheme } from '@/context/theme-context';
import { t } from '@/localization';
import { themeColors } from '@/theme/colors';

type HomeHeaderProps = {
  onMenuPress: () => void;
  onAboutPress: () => void;
  onSharePress?: () => void;
  isAboutOpen?: boolean;
};

export function HomeHeader({ onMenuPress, onSharePress, onAboutPress, isAboutOpen }: HomeHeaderProps) {
  const { theme } = useAppTheme();
  const colors = themeColors[theme];

  return (
    <View>
      <View style={styles.header}>
        <Pressable style={styles.headerLeft} hitSlop={8} onPress={onAboutPress}>
          <Text style={[styles.headerText, { color: colors.textPrimary }]}>
            {t('home.header.about')}
          </Text>
          <MaterialCommunityIcons
            name={isAboutOpen ? 'chevron-up' : 'chevron-down'}
            size={18}
            color={colors.icon}
          />
        </Pressable>
        <View style={styles.headerRight}>
          <Pressable
            style={[styles.shareButton, { backgroundColor: colors.accent }]}
            hitSlop={8}
            onPress={onSharePress}>
            <Text style={[styles.shareText, { color: colors.textPrimary }]}>
              {t('home.header.share')}
            </Text>
          </Pressable>
          <Pressable style={styles.menuButton} hitSlop={8} onPress={onMenuPress}>
            <MaterialCommunityIcons name="menu" size={22} color={colors.icon} />
          </Pressable>
        </View>
      </View>
      {isAboutOpen ? (
        <View
          style={[
            styles.dropdown,
            { backgroundColor: colors.surfaceElevated, borderColor: colors.border },
          ]}>
          <Text style={[styles.dropdownItem, { color: colors.textPrimary }]}>
            {t('home.header.aboutMenu.ourWhy')}
          </Text>
          <Text style={[styles.dropdownItem, { color: colors.textPrimary }]}>
            {t('home.header.aboutMenu.gettingStarted')}
          </Text>
          <Text style={[styles.dropdownItem, { color: colors.textPrimary }]}>
            {t('home.header.aboutMenu.biasRatings')}
          </Text>
          <Text style={[styles.dropdownItem, { color: colors.textPrimary }]}>
            {t('home.header.aboutMenu.notBigTech')}
          </Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  headerText: {
    fontSize: 16,
    fontWeight: '500',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  shareButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 10,
  },
  shareText: {
    fontWeight: '600',
  },
  menuButton: {
    padding: 6,
  },
  dropdown: {
    marginTop: 12,
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 18,
    borderWidth: 1,
    gap: 16,
  },
  dropdownItem: {
    fontSize: 16,
  },
});
