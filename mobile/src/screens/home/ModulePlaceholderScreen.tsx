import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { BrandMark } from '../../components/ui';
import { colors, radius } from '../../components/theme';
import { MODULE_DOC } from '../../constants/roles';
import type { AppStackParamList } from '../../navigation/types';

type Props = NativeStackScreenProps<AppStackParamList, 'Module'>;

/** Stand-in until each module's real screens (src/screens/<module>/) are built in Phase II. */
export default function ModulePlaceholderScreen({ route }: Props) {
  const { t } = useTranslation();
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <BrandMark size={64} />
        <Text style={styles.title}>{t(`modules.${route.params.module}`)}</Text>
        <Text style={styles.text}>{t('common.comingSoon')}</Text>
        <Text style={styles.doc}>docs/modules/{MODULE_DOC[route.params.module]}-*.md</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: colors.background },
  card: { backgroundColor: colors.surface, borderRadius: radius.lg, padding: 28, alignItems: 'center' },
  title: { fontSize: 22, fontWeight: '800', color: colors.primaryDark, textAlign: 'center' },
  text: { fontSize: 18, textAlign: 'center', color: colors.text, marginTop: 8 },
  doc: { marginTop: 12, color: colors.muted, fontSize: 14 },
});
