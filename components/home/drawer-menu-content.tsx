import {
  DrawerContentComponentProps,
  DrawerContentScrollView,
} from '@react-navigation/drawer';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';
import {
  Pressable,
  Share,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppTheme } from '@/context/theme-context';
import { t } from '@/localization';
import { themeColors } from '@/theme/colors';

export function DrawerMenuContent(props: DrawerContentComponentProps) {
  const [premiumEnabled, setPremiumEnabled] = useState(false);
  const { theme, setTheme } = useAppTheme();
  const colors = themeColors[theme];
  const darkModeEnabled = theme === 'dark';

  const handleShare = () => {
    Share.share({
      message: 'https://www.freespoke.com/news',
      url: 'https://www.freespoke.com/news',
    }).catch(() => undefined);
  };

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: colors.background }]}>
      <DrawerContentScrollView {...props} contentContainerStyle={styles.content}>
        <View style={styles.topBar}>
          <View style={[styles.searchContainer, { backgroundColor: colors.surface }]}>
            <MaterialCommunityIcons name="torch" size={20} color={colors.accent} />
            <TextInput
              placeholder={t('home.menu.searchPlaceholder')}
              placeholderTextColor={colors.textSecondary}
              style={[styles.searchInput, { color: colors.textPrimary }]}
            />
          </View>
          <Pressable
            style={[styles.shareButton, { backgroundColor: colors.accent }]}
            onPress={handleShare}>
            <Text style={[styles.shareText, { color: colors.textPrimary }]}>
              {t('home.header.share')}
            </Text>
          </Pressable>
          <Pressable onPress={() => props.navigation.closeDrawer()} style={styles.closeButton}>
            <MaterialCommunityIcons name="close" size={20} color={colors.icon} />
          </Pressable>
        </View>

        <View style={styles.authRow}>
          <Pressable style={[styles.authButton, { backgroundColor: colors.accent }]}>
            <Text style={[styles.authText, { color: colors.textPrimary }]}>
              {t('home.menu.signUp')}
            </Text>
          </Pressable>
          <Pressable style={[styles.authButton, { backgroundColor: colors.accent }]}>
            <Text style={[styles.authText, { color: colors.textPrimary }]}>
              {t('home.menu.logIn')}
            </Text>
          </Pressable>
        </View>

        <View style={[styles.menuSection, { borderColor: colors.border }]}>
          <Pressable style={[styles.menuItem, { borderBottomColor: colors.border }]}>
            <Text style={[styles.menuText, { color: colors.textPrimary }]}>
              {t('home.menu.freespokeSearch')}
            </Text>
            <MaterialCommunityIcons name="magnify" size={18} color={colors.icon} />
          </Pressable>
          <Pressable style={[styles.menuItem, { borderBottomColor: colors.border }]}>
            <Text style={[styles.menuText, { color: colors.textPrimary }]}>
              {t('home.menu.trendingNews')}
            </Text>
            <MaterialCommunityIcons
              name="newspaper-variant-outline"
              size={18}
              color={colors.icon}
            />
          </Pressable>
          <Pressable style={[styles.menuItem, { borderBottomColor: colors.border }]}>
            <Text style={[styles.menuText, { color: colors.textPrimary }]}>
              {t('home.menu.aboutFreespoke')}
            </Text>
            <MaterialCommunityIcons name="chevron-down" size={18} color={colors.icon} />
          </Pressable>
          <Pressable style={[styles.menuItem, { borderBottomColor: colors.border }]}>
            <Text style={[styles.menuText, { color: colors.textPrimary }]}>
              {t('home.menu.moreResources')}
            </Text>
            <MaterialCommunityIcons name="chevron-down" size={18} color={colors.icon} />
          </Pressable>
          <View style={[styles.menuItem, { borderBottomColor: colors.border }]}>
            <Text style={[styles.menuText, { color: colors.textPrimary }]}>
              {t('home.menu.premiumOff')}
            </Text>
            <Switch value={premiumEnabled} onValueChange={setPremiumEnabled} />
          </View>
          <View style={[styles.menuItem, { borderBottomColor: colors.border }]}>
            <Text style={[styles.menuText, { color: colors.textPrimary }]}>
              {t('home.menu.darkMode')}
            </Text>
            <Switch
              value={darkModeEnabled}
              onValueChange={(value) => setTheme(value ? 'dark' : 'light')}
            />
          </View>
        </View>
      </DrawerContentScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 10,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 10,
    paddingHorizontal: 12,
    gap: 8,
    height: 40,
  },
  searchInput: {
    flex: 1,
    color: '#E5E7EB',
  },
  shareButton: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  shareText: {
    fontWeight: '600',
  },
  closeButton: {
    padding: 6,
  },
  authRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
    gap: 12,
  },
  authButton: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  authText: {
    fontWeight: '600',
  },
  menuSection: {
    marginTop: 24,
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#1F2937',
  },
  menuText: {
    fontSize: 16,
  },
});
