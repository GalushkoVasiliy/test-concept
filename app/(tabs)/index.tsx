import { StatusBar } from 'expo-status-bar';
import { useCallback, useMemo, useRef, useState } from 'react';
import { Keyboard, Share, StyleSheet, View } from 'react-native';
import BottomSheet from '@gorhom/bottom-sheet';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { runOnJS } from 'react-native-reanimated';
import { DrawerActions, useNavigation } from '@react-navigation/native';

import { HomeFooter } from '@/components/home/home-footer';
import { HomeHeader } from '@/components/home/home-header';
import { HomeHero } from '@/components/home/home-hero';
import { HomeSearchBar } from '@/components/home/home-search-bar';
import { NewsSheet } from '@/components/home/news-sheet';
import { useAppTheme } from '@/context/theme-context';
import { themeColors } from '@/theme/colors';

export default function HomeScreen() {
  const navigation = useNavigation();
  const { theme } = useAppTheme();
  const colors = themeColors[theme];
  const sheetRef = useRef<BottomSheet | null>(null);
  const snapPoints = useMemo(() => ['30%', '70%', '95%'], []);
  const [webError, setWebError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeQuery, setActiveQuery] = useState('');
  const [webKey, setWebKey] = useState(0);
  const [isAboutOpen, setIsAboutOpen] = useState(false);

  const openSheet = useCallback(() => {
    sheetRef.current?.snapToIndex(1);
  }, []);

  const gesture = useMemo(
    () =>
      Gesture.Pan().onEnd((event) => {
        if (event.translationY < -60) {
          runOnJS(openSheet)();
        }
      }),
    [openSheet]
  );

  const handleShare = useCallback(() => {
    Share.share({
      message: 'https://www.freespoke.com/news',
      url: 'https://www.freespoke.com/news',
    }).catch(() => undefined);
  }, []);

  const submitSearch = useCallback(() => {
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      return;
    }
    setWebError(null);
    setActiveQuery(trimmed);
    setWebKey((current) => current + 1);
    openSheet();
    Keyboard.dismiss();
  }, [openSheet, searchQuery]);

  const injectedSearchScript = useMemo(() => {
    if (!activeQuery) {
      return undefined;
    }
    const escaped = activeQuery.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$/g, '\\$');
    return `
      (function() {
        var query = \`${escaped}\`;
        var input = document.querySelector('input[type="search"], input[placeholder*="search" i]');
        if (input) {
          input.focus();
          input.value = query;
          input.dispatchEvent(new Event('input', { bubbles: true }));
          var form = input.closest('form');
          if (form) {
            form.dispatchEvent(new Event('submit', { bubbles: true }));
          } else {
            var enter = new KeyboardEvent('keydown', { bubbles: true, key: 'Enter', code: 'Enter' });
            input.dispatchEvent(enter);
          }
        }
      })();
      true;
    `;
  }, [activeQuery]);

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
      <GestureDetector gesture={gesture}>
        <SafeAreaView style={styles.container}>
          <HomeHeader
            onMenuPress={() => navigation.dispatch(DrawerActions.openDrawer())}
            onSharePress={handleShare}
            onAboutPress={() => setIsAboutOpen((prev) => !prev)}
            isAboutOpen={isAboutOpen}
          />
          <HomeHero />
          <HomeSearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmit={submitSearch}
          />
          <HomeFooter onOpenNews={openSheet} />
        </SafeAreaView>
      </GestureDetector>

      <NewsSheet
        sheetRef={sheetRef}
        snapPoints={snapPoints}
        webError={webError}
        webKey={webKey}
        injectedSearchScript={injectedSearchScript}
        onWebError={setWebError}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#0B0D10',
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 8,
  },
});
