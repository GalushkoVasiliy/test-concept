import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Drawer } from 'expo-router/drawer';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StyleSheet } from 'react-native';

import { DrawerMenuContent } from '@/components/home/drawer-menu-content';
import { AppThemeProvider, useAppTheme } from '@/context/theme-context';
import { themeColors } from '@/theme/colors';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={styles.root}>
      <AppThemeProvider>
        <AppNavigator />
      </AppThemeProvider>
    </GestureHandlerRootView>
  );
}

function AppNavigator() {
  const { theme } = useAppTheme();
  const colors = themeColors[theme];

  return (
    <ThemeProvider value={theme === 'dark' ? DarkTheme : DefaultTheme}>
      <Drawer
        screenOptions={{
          headerShown: false,
          drawerPosition: 'right',
          drawerType: 'slide',
          overlayColor: 'rgba(0,0,0,0.6)',
          sceneContainerStyle: { backgroundColor: colors.background },
        }}
        drawerContent={(props) => <DrawerMenuContent {...props} />}>
        <Drawer.Screen name="(tabs)" options={{ title: 'Home' }} />
      </Drawer>
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
