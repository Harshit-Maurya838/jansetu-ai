import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { BigButton, BrandMark } from '../../components/ui';
import { colors, pillars, radius } from '../../components/theme';
import type { AuthStackParamList } from '../../navigation/types';
import { chooseLanguage } from '../../services/auth/authApi';

type Props = NativeStackScreenProps<AuthStackParamList, 'Welcome'>;

/** First launch: pick the app language. All text is shown in both languages on purpose. */
export default function WelcomeScreen({ navigation }: Props) {
  const pick = async (lang: 'en' | 'hi') => {
    await chooseLanguage(lang);
    navigation.replace('Login');
  };
  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <BrandMark size={140} />
        <Text style={styles.title}>जनसेतु</Text>
        <Text style={styles.titleEn}>JanSetu</Text>
        <Text style={styles.tagline}>लोगों का सेतु · The people's bridge</Text>
        <View style={styles.chips}>
          <Text style={[styles.chip, { color: pillars.child.fg, backgroundColor: pillars.child.bg }]}>👶 बच्चे · Children</Text>
          <Text style={[styles.chip, { color: pillars.elderly.fg, backgroundColor: pillars.elderly.bg }]}>👵 बुज़ुर्ग · Elderly</Text>
        </View>
      </View>
      <View style={styles.sheet}>
        <Text style={styles.subtitle}>भाषा चुनें · Choose language</Text>
        <BigButton title="हिन्दी" onPress={() => pick('hi')} />
        <BigButton title="English" variant="secondary" onPress={() => pick('en')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  hero: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { fontSize: 44, fontWeight: '800', color: colors.primaryDark, marginTop: 20 },
  titleEn: { fontSize: 22, fontWeight: '700', color: colors.primary, letterSpacing: 4, textTransform: 'uppercase' },
  tagline: { fontSize: 17, color: colors.muted, marginTop: 10, textAlign: 'center' },
  chips: { flexDirection: 'row', gap: 8, marginTop: 20, flexWrap: 'wrap', justifyContent: 'center' },
  chip: { fontSize: 15, fontWeight: '700', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, overflow: 'hidden' },
  sheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    padding: 24,
    paddingBottom: 36,
    borderTopWidth: 4,
    borderTopColor: colors.accent,
  },
  subtitle: { fontSize: 20, fontWeight: '700', textAlign: 'center', color: colors.text, marginBottom: 12 },
});
