import React from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { colors, pillars, radius } from '../../components/theme';
import { BigButton } from '../../components/ui';
import { visibleModules, type ModuleKey } from '../../constants/roles';
import { useOnline } from '../../hooks/useOnline';
import type { AppStackParamList } from '../../navigation/types';
import { logout } from '../../services/auth/authApi';
import { useAuthStore } from '../../store/authStore';

type Props = NativeStackScreenProps<AppStackParamList, 'Home'>;

/** Picture + pillar colour per module, so workers with limited reading can find tiles at a glance. */
const LOOK: Record<ModuleKey, { icon: string; pillar: keyof typeof pillars }> = {
  child: { icon: '👶', pillar: 'child' },
  growth: { icon: '📏', pillar: 'child' },
  vaccination: { icon: '💉', pillar: 'child' },
  attendance: { icon: '✅', pillar: 'child' },
  meal: { icon: '🍲', pillar: 'child' },
  healthcard: { icon: '🪪', pillar: 'common' },
  elderly: { icon: '👵', pillar: 'elderly' },
  elderlyhealth: { icon: '🩺', pillar: 'elderly' },
  welfare: { icon: '🤝', pillar: 'elderly' },
  caregiver: { icon: '🏠', pillar: 'elderly' },
  sos: { icon: '🆘', pillar: 'elderly' },
  insights: { icon: '✨', pillar: 'common' },
  notifications: { icon: '🔔', pillar: 'common' },
  admin: { icon: '📊', pillar: 'common' },
  sync: { icon: '🔄', pillar: 'common' },
};

/** Module grid built from the server's `permissions` for this user. SOS (Module 10) is a full-width banner on top. */
export default function HomeScreen({ navigation }: Props) {
  const { t, i18n } = useTranslation();
  const user = useAuthStore(s => s.user)!;
  const online = useOnline();
  const modules = visibleModules(user.permissions);
  const hasSos = modules[0] === 'sos';
  const open = (module: ModuleKey) => navigation.navigate('Module', { module });
  const confirmLogout = () =>
    Alert.alert(t('common.logout'), t('home.logoutConfirm'), [
      { text: t('common.cancel'), style: 'cancel' },
      { text: t('common.logout'), style: 'destructive', onPress: logout },
    ]);
  const today = new Date().toLocaleDateString(i18n.language === 'hi' ? 'hi-IN' : 'en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  return (
    <FlatList
      style={styles.container}
      contentContainerStyle={styles.content}
      data={hasSos ? modules.slice(1) : modules}
      numColumns={2}
      keyExtractor={m => m}
      ListHeaderComponent={
        <>
          <View style={styles.hero}>
            <Text style={styles.date}>{today}</Text>
            <Text style={styles.greeting}>{t('home.greeting', { name: user.fullName })}</Text>
            <Text style={styles.role}>{t(`roles.${user.role}`)}</Text>
            <View style={[styles.status, !online && styles.statusOff]}>
              <View style={[styles.dot, online ? styles.dotOn : styles.dotOff]} />
              <Text style={styles.statusText}>{online ? t('home.online') : t('home.offline')}</Text>
            </View>
          </View>
          {/* TODO(team): show t('home.pendingSync', {count}) from sync_queue */}
          {hasSos && (
            <Pressable
              style={({ pressed }) => [styles.sos, pressed && styles.pressed]}
              onPress={() => open('sos')}
              accessibilityRole="button"
              accessibilityLabel={t('modules.sos')}>
              <Text style={styles.sosIcon}>🆘</Text>
              <Text style={styles.sosText}>{t('modules.sos')}</Text>
            </Pressable>
          )}
        </>
      }
      ListFooterComponent={
        <View style={styles.footer}>
          <BigButton title={t('common.logout')} variant="secondary" onPress={confirmLogout} />
        </View>
      }
      renderItem={({ item }) => {
        const p = pillars[LOOK[item].pillar];
        return (
          <Pressable
            style={({ pressed }) => [styles.tile, { borderBottomColor: p.fg }, pressed && styles.pressed]}
            onPress={() => open(item)}
            accessibilityRole="button">
            <View style={[styles.iconWrap, { backgroundColor: p.bg }]}>
              <Text style={styles.icon}>{LOOK[item].icon}</Text>
            </View>
            <Text style={[styles.tileText, { color: p.fg }]}>{t(`modules.${item}`)}</Text>
          </Pressable>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 12, paddingBottom: 32 },
  hero: {
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    padding: 20,
    margin: 8,
    borderBottomWidth: 5,
    borderBottomColor: colors.accent,
  },
  date: { color: '#cfe3e0', fontSize: 15 },
  greeting: { color: '#fff', fontSize: 26, fontWeight: '800', marginTop: 4 },
  role: { color: colors.accentSoft, fontSize: 16, fontWeight: '600', marginTop: 2 },
  status: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 8,
    marginTop: 14,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.14)',
  },
  statusOff: { backgroundColor: 'rgba(232,163,61,0.25)' },
  dot: { width: 10, height: 10, borderRadius: 5 },
  dotOn: { backgroundColor: '#7ed3a5' },
  dotOff: { backgroundColor: colors.accent },
  statusText: { color: '#fff', fontSize: 15, flexShrink: 1 },
  sos: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    minHeight: 84,
    margin: 8,
    borderRadius: radius.lg,
    backgroundColor: colors.danger,
    elevation: 3,
  },
  sosIcon: { fontSize: 34 },
  sosText: { color: '#fff', fontSize: 24, fontWeight: '800' },
  tile: {
    flex: 1,
    margin: 8,
    minHeight: 128,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderBottomWidth: 4,
    elevation: 1,
  },
  footer: { margin: 8, marginTop: 16 },
  pressed: { opacity: 0.85, transform: [{ scale: 0.98 }] },
  iconWrap: { width: 60, height: 60, borderRadius: 30, alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  icon: { fontSize: 30 },
  tileText: { fontSize: 17, textAlign: 'center', fontWeight: '700' },
});
