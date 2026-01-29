import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import { Linking, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { WebView } from 'react-native-webview';

import { useAppTheme } from '@/context/theme-context';
import { t } from '@/localization';
import { themeColors } from '@/theme/colors';

type NewsSheetProps = {
  sheetRef: React.RefObject<BottomSheet | null>;
  snapPoints: string[];
  webError: string | null;
  webKey: number;
  injectedSearchScript?: string;
  onWebError: (message: string) => void;
};

export function NewsSheet({
  sheetRef,
  snapPoints,
  webError,
  webKey,
  injectedSearchScript,
  onWebError,
}: NewsSheetProps) {
  const { theme } = useAppTheme();
  const colors = themeColors[theme];
  const themeScript = `
    (function() {
      try {
        localStorage.setItem('theme', '${theme}');
        document.documentElement.classList.remove('ff-darkmode', 'ff-lightmode');
        document.documentElement.classList.add('ff-${theme}mode');
      } catch (e) {}
    })();
    true;
  `;

  return (
    <BottomSheet
      ref={sheetRef}
      index={0}
      snapPoints={snapPoints}
      enablePanDownToClose={false}
      backgroundStyle={[styles.sheetBackground, { backgroundColor: colors.surface }]}
      handleIndicatorStyle={[styles.sheetHandle, { backgroundColor: colors.handle }]}>
      <BottomSheetView style={styles.sheetContent}>
        <View style={[styles.webViewContainer, { backgroundColor: colors.background }]}>
          {webError ? (
            <View style={styles.webError}>
              <Text style={[styles.webErrorTitle, { color: colors.textPrimary }]}>
                {t('home.web.errorTitle')}
              </Text>
              <Text style={[styles.webErrorText, { color: colors.textSecondary }]}>{webError}</Text>
              <Pressable
                onPress={() => Linking.openURL('https://www.freespoke.com/')}
                style={[styles.webErrorButton, { backgroundColor: colors.accent }]}>
                <Text style={[styles.webErrorButtonText, { color: colors.textPrimary }]}>
                  {t('home.web.openInBrowser')}
                </Text>
              </Pressable>
            </View>
          ) : (
            <WebView
              key={`web-${webKey}-${theme}`}
              source={{ uri: 'https://www.freespoke.com/news' }}
              originWhitelist={['*']}
              javaScriptEnabled
              domStorageEnabled
              startInLoadingState
              injectedJavaScript={injectedSearchScript}
              injectedJavaScriptBeforeContentLoaded={themeScript}
              applicationNameForUserAgent="Freespoke 2.0"
              userAgent={
                Platform.OS === 'android'
                  ? 'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36 Freespoke 2.0'
                  : undefined
              }
              allowsBackForwardNavigationGestures={Platform.OS !== 'web'}
              onError={(event) => {
                onWebError(event.nativeEvent.description);
              }}
            />
          )}
        </View>
      </BottomSheetView>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  sheetBackground: {
  },
  sheetHandle: {
  },
  sheetContent: {
    flex: 1,
    gap: 12,
    height: '100%',
  },
  webViewContainer: {
    flex: 1,
    borderRadius: 12,
    overflow: 'hidden',
  },
  webError: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    gap: 8,
  },
  webErrorTitle: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  webErrorText: {
    fontSize: 13,
    textAlign: 'center',
  },
  webErrorButton: {
    marginTop: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },
  webErrorButtonText: {
    fontWeight: '600',
  },
});
