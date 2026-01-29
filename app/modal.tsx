import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { t } from '@/localization';

export default function ModalScreen() {
  const router = useRouter();
  const [premiumEnabled, setPremiumEnabled] = useState(false);
  const [darkModeEnabled, setDarkModeEnabled] = useState(true);
  const handleShare = () => {
    Share.share({
      message: 'https://www.freespoke.com/news',
      url: 'https://www.freespoke.com/news',
    }).catch(() => undefined);
  };

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.topBar}>
        <View style={styles.searchContainer}>
          <MaterialCommunityIcons name="torch" size={20} color="#22C1B8" />
          <TextInput
            placeholder={t('home.menu.searchPlaceholder')}
            placeholderTextColor="#94A3B8"
            style={styles.searchInput}
          />
        </View>
        <Pressable style={styles.shareButton} onPress={handleShare}>
          <Text style={styles.shareText}>{t('home.header.share')}</Text>
        </Pressable>
        <Pressable onPress={() => router.back()} style={styles.closeButton}>
          <MaterialCommunityIcons name="close" size={20} color="#E5E7EB" />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.authRow}>
          <Pressable style={styles.authButton}>
            <Text style={styles.authText}>{t('home.menu.signUp')}</Text>
          </Pressable>
          <Pressable style={styles.authButton}>
            <Text style={styles.authText}>{t('home.menu.logIn')}</Text>
          </Pressable>
        </View>

        <View style={styles.menuSection}>
          <Pressable style={styles.menuItem}>
            <Text style={styles.menuText}>{t('home.menu.freespokeSearch')}</Text>
            <MaterialCommunityIcons name="magnify" size={18} color="#E5E7EB" />
          </Pressable>
          <Pressable style={styles.menuItem}>
            <Text style={styles.menuText}>{t('home.menu.trendingNews')}</Text>
            <MaterialCommunityIcons name="newspaper-variant-outline" size={18} color="#E5E7EB" />
          </Pressable>
          <Pressable style={styles.menuItem}>
            <Text style={styles.menuText}>{t('home.menu.aboutFreespoke')}</Text>
            <MaterialCommunityIcons name="chevron-down" size={18} color="#E5E7EB" />
          </Pressable>
          <Pressable style={styles.menuItem}>
            <Text style={styles.menuText}>{t('home.menu.moreResources')}</Text>
            <MaterialCommunityIcons name="chevron-down" size={18} color="#E5E7EB" />
          </Pressable>
          <View style={styles.menuItem}>
            <Text style={styles.menuText}>{t('home.menu.premiumOff')}</Text>
            <Switch value={premiumEnabled} onValueChange={setPremiumEnabled} />
          </View>
          <View style={styles.menuItem}>
            <Text style={styles.menuText}>{t('home.menu.darkMode')}</Text>
            <Switch value={darkModeEnabled} onValueChange={setDarkModeEnabled} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#0B0D10',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 10,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#111827',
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
    backgroundColor: '#0F766E',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  shareText: {
    color: '#E5E7EB',
    fontWeight: '600',
  },
  closeButton: {
    padding: 6,
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  authRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
    gap: 12,
  },
  authButton: {
    flex: 1,
    backgroundColor: '#0F766E',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  authText: {
    color: '#E5E7EB',
    fontWeight: '600',
  },
  menuSection: {
    marginTop: 24,
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#1F2937',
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
    color: '#E5E7EB',
    fontSize: 16,
  },
});
