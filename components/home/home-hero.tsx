import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { useAppTheme } from '@/context/theme-context';
import { t } from '@/localization';
import { themeColors } from '@/theme/colors';

export function HomeHero() {
  const { theme } = useAppTheme();
  const colors = themeColors[theme];

  return (
    <View style={styles.hero}>
      <View style={[styles.logoCircle, { backgroundColor: colors.surface }]}>
        <MaterialCommunityIcons name="torch" size={48} color={colors.accent} />
      </View>
      <Text style={[styles.title, { color: colors.textPrimary }]}>
        {t('home.hero.titleLine')}
        {'\n'}
        <Text style={[styles.titleEmphasis, { color: colors.textSecondary }]}>
          {t('home.hero.titleEmphasis')}
        </Text>
        <Text style={[styles.titleAccent, { color: colors.accent }]}>
          {t('home.hero.titleAccent')}
        </Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    alignItems: 'center',
    marginTop: 64,
    gap: 16,
  },
  logoCircle: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 68,
    height: 68,
    borderRadius: 34,
  },
  title: {
    textAlign: 'center',
    fontSize: 28,
    fontWeight: '600',
    lineHeight: 36,
  },
  titleEmphasis: {
    fontStyle: 'italic',
  },
  titleAccent: {
    fontStyle: 'italic',
  },
});
