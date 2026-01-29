import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useAppTheme } from '@/context/theme-context';
import { t } from '@/localization';
import { themeColors } from '@/theme/colors';

type HomeFooterProps = {
  onOpenNews: () => void;
};

export function HomeFooter({ onOpenNews }: HomeFooterProps) {
  const { theme } = useAppTheme();
  const colors = themeColors[theme];

  return (
    <View style={styles.footer}>
      <Pressable onPress={onOpenNews} hitSlop={10} style={styles.footerAction}>
        <Text style={[styles.footerCaption, { color: colors.textSecondary }]}>
          {t('home.footer.latestNews')}
        </Text>
        <MaterialCommunityIcons name="chevron-down" size={22} color={colors.icon} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    marginTop: 'auto',
    alignItems: 'center',
    paddingBottom: 18,
    gap: 12,
  },
  footerAction: {
    alignItems: 'center',
    gap: 6,
  },
  footerCaption: {
    fontSize: 14,
  },
});
