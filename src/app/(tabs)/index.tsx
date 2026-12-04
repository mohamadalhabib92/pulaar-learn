import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useMemo } from 'react';
import { Linking, StyleSheet, View } from 'react-native';
import { ProvisionalBanner, QuestStrip } from '../../components/Quest';
import { Badge, Body, Button, Card, Chip, DialectBadge, H1, H2, H3, Muted, PulaarText, Row, Screen } from '../../components/ui';
import { SOURCE, continueTarget, lessonsForPack } from '../../data/lessons';
import { DIALECTS, PACKS, type PackFilter } from '../../data/packs';
import { BUNDLED, BUNDLED_NOV, WONNOO } from '../../data/recordings';
import { EPISODES } from '../../data/contes';
import { useI18n } from '../../lib/i18n';
import { appStore, lessonStatus } from '../../lib/store';
import { useVerre } from '../../lib/verre';

export default function Learn() {
  const { t, lang } = useI18n();
  const { colors, radius, space, relief } = useVerre();
  const s = appStore.useStore();
  const styles = useMemo(
    () =>
      StyleSheet.create({
        hero: {
          backgroundColor: colors.primaryFill,
          borderRadius: radius.lg,
          padding: space.xl,
          gap: space.xs,
          borderTopWidth: 1,
          borderTopColor: 'rgba(255,255,255,0.45)',
          ...relief(colors, false),
        },
        node: {
          width: 44,
          height: 44,
          borderRadius: 22,
          borderWidth: 2,
          borderColor: colors.border,
          backgroundColor: colors.surfaceSolid,
          alignItems: 'center',
          justifyContent: 'center',
          marginTop: space.md,
        },
        nodeSeen: { borderColor: colors.primary },
        nodeDone: { backgroundColor: colors.primaryFill, borderColor: colors.primaryFill },
        line: { flex: 1, width: 2, backgroundColor: colors.border, marginTop: 2, marginBottom: -space.sm - 14 },
        icon: { width: 44, height: 44, borderRadius: 14, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' },
      }),
    [colors, radius, space, relief],
  );
  const started = Object.keys(s.lessons).length > 0 || s.listened.length > 0;
  const next = continueTarget(s.packFilter, (id) => lessonStatus(s, id) === 'mastered');
  const pathLessons = lessonsForPack(s.packFilter);
  const pathDialect = pathLessons.length && pathLessons.every((l) => l.dialect === pathLessons[0].dialect) ? pathLessons[0].dialect : null;

  return (
    <Screen>
      <View style={styles.hero}>
        <Muted color={colors.onPrimaryMuted}>{t('appName')}</Muted>
        <H1 color={colors.onPrimary}>{t('hello')}</H1>
        <Body color={colors.onPrimaryMuted}>{t('tagline')}</Body>
        {next ? (
          <Button
            variant="accent"
            label={started ? t('continueLesson', { n: next.n }) : t('startFirst')}
            icon={<Ionicons name="play" size={18} color={colors.accentInk} />}
            onPress={() => router.push(`/lesson/${next.id}`)}
            style={{ alignSelf: 'flex-start', marginTop: space.sm }}
          />
        ) : (
          <Body color={colors.onPrimary}>{t('dialectEmpty')}</Body>
        )}
      </View>

      {s.questEnabled ? <QuestStrip /> : null}
      <ProvisionalBanner />

      <H3>{t('dialectFilter')}</H3>
      <Row style={{ flexWrap: 'wrap' }}>
        {(['all', 'mauritania', 'gambia'] as const).map((id) => {
          const count = lessonsForPack(id).length;
          const name = t(id === 'all' ? 'packAll' : id === 'mauritania' ? 'packMauritania' : 'packGambia');
          return (
            <Chip
              key={id}
              label={`${name} · ${count}`}
              active={s.packFilter === id}
              onPress={() => appStore.set({ packFilter: id })}
            />
          );
        })}
      </Row>
      {s.packFilter === 'gambia' ? <Muted>{t('dialectEmpty')}</Muted> : null}
      <Row style={{ flexWrap: 'wrap' }}>
        {(['uploads', 'contes'] as PackFilter[]).map((id) => (
          <Chip key={id} label={t(id === 'contes' ? 'packContes' : 'packUploads')} active={s.packFilter === id} onPress={() => appStore.set({ packFilter: id })} />
        ))}
      </Row>

      {pathLessons.length ? (
        <>
          <Row style={{ flexWrap: 'wrap', justifyContent: 'space-between' }}>
            <H2 style={{ flex: 1 }}>{t('lessonsPath')}</H2>
            {pathDialect ? <DialectBadge flag={DIALECTS[pathDialect].flag} label={DIALECTS[pathDialect][lang]} /> : null}
          </Row>
          {pathDialect === 'mr' ? (
            <>
              <Muted>{t('peaceCorpsMention')}</Muted>
              <Muted>{t('peaceCorpsRights')}</Muted>
            </>
          ) : null}
          <View style={{ gap: space.sm }}>
            {pathLessons.map((l, idx) => {
              const st = lessonStatus(s, l.id);
              const best = s.lessons[l.id]?.best ?? 0;
              const dialect = DIALECTS[l.dialect];
              return (
                <View key={l.id} style={{ flexDirection: 'row', gap: space.md, alignItems: 'stretch' }}>
                  {s.questEnabled ? (
                    <View style={{ alignItems: 'center', width: 44 }}>
                      <View style={[styles.node, st === 'mastered' ? styles.nodeDone : st === 'seen' ? styles.nodeSeen : null]}>
                        {st === 'mastered' ? <Ionicons name="checkmark" size={18} color={colors.onPrimary} /> : <Body style={{ fontWeight: '800' }} color={st === 'seen' ? colors.primary : colors.muted}>{l.n}</Body>}
                      </View>
                      {idx < pathLessons.length - 1 ? <View style={styles.line} /> : null}
                    </View>
                  ) : null}
                  <Card style={{ flex: 1, paddingVertical: space.md }} onPress={() => router.push(`/lesson/${l.id}`)} accessibilityLabel={`${t('lessonN', { n: l.n })} ${l.title[lang]} ${dialect[lang]}`}>
                    <Row>
                      <View style={styles.icon}>
                        <Ionicons name={`${l.icon}-outline` as keyof typeof Ionicons.glyphMap} size={20} color={colors.primary} />
                      </View>
                      <View style={{ flex: 1, gap: 2 }}>
                        <Muted>{t('lessonN', { n: l.n })} · {t('items', { n: l.items.length })}{l.upload ? ' · 🎧' : ''}</Muted>
                        <H3>{l.title[lang]}</H3>
                        <DialectBadge flag={dialect.flag} label={dialect[lang]} />
                      </View>
                      <Badge label={st === 'mastered' ? `${t('mastered')} ${best} %` : st === 'seen' ? t('seen') : t('newL')} tone={st === 'mastered' ? 'ok' : st === 'seen' ? 'info' : 'neutral'} />
                    </Row>
                  </Card>
                </View>
              );
            })}
          </View>
        </>
      ) : null}

      {s.packFilter === 'all' || s.packFilter === 'gambia' ? (
        <Card style={{ gap: space.sm, borderStyle: 'dashed' }}>
          <Row style={{ flexWrap: 'wrap' }}>
            <Ionicons name="cloud-offline-outline" size={20} color={colors.muted} />
            <H3 style={{ flex: 1 }}>{t('nativePack')}</H3>
            <DialectBadge flag="🇬🇲" label={t('packGambia')} tone="warn" />
          </Row>
          <Muted>{t('nativePackText')}</Muted>
          <Button small variant="secondary" label={t('importNow')} onPress={() => router.push('/import')} style={{ alignSelf: 'flex-start' }} />
        </Card>
      ) : null}

      {s.packFilter === 'all' || s.packFilter === 'uploads' ? (
        <Card style={{ gap: space.sm }} onPress={() => router.push('/audio')}>
          <Row style={{ flexWrap: 'wrap' }}>
            <H3 style={{ flex: 1 }}>{t('packMohamed')}</H3>
            <DialectBadge label={t('reviewTodo')} tone="warn" />
          </Row>
          <Muted>{t('uploadsPackText')}</Muted>
          <Muted>{BUNDLED.length} · {PACKS.find((p) => p.id === 'uploads')?.name[lang]}</Muted>
        </Card>
      ) : null}

      {s.packFilter === 'all' || s.packFilter === 'uploads' ? (
        <Card style={{ gap: space.sm }} onPress={() => router.push('/audio')}>
          <Row style={{ flexWrap: 'wrap' }}>
            <H3 style={{ flex: 1 }}>{t('packUploadsNov')}</H3>
            <DialectBadge label={t('titleToConfirm')} tone="warn" />
          </Row>
          <Muted>{t('uploadsNovText')}</Muted>
          <Muted>{BUNDLED_NOV.length} · {PACKS.find((p) => p.id === 'uploads_nov')?.name[lang]}</Muted>
        </Card>
      ) : null}

      {s.packFilter === 'all' || s.packFilter === 'contes' ? (
        <Card style={{ gap: space.sm }} onPress={() => router.push('/contes')} accessibilityLabel={t('contesOpen')}>
          <Row style={{ flexWrap: 'wrap' }}>
            <Ionicons name="moon-outline" size={20} color={colors.primary} />
            <H3 style={{ flex: 1 }}>{t('contesTitle')}</H3>
            <DialectBadge label={t('reviewAi')} tone="warn" />
          </Row>
          <Muted>{t('contesIntro')}</Muted>
          <Muted>{EPISODES.length} · {t('contesOpen')} →</Muted>
        </Card>
      ) : null}

      <H2>{t('readings')}</H2>
      <Card style={{ gap: space.sm }}>
        <Row>
          <Ionicons name="book-outline" size={20} color={colors.primary} />
          <PulaarText bold style={{ flex: 1, fontSize: 16, fontWeight: '700', color: colors.text }}>{WONNOO.title}</PulaarText>
        </Row>
        <Badge label={t('wonnooStatus')} tone="warn" />
        <PulaarText style={{ fontSize: 13, lineHeight: 18, color: colors.muted }}>{t('wonnooText', { t: WONNOO.title, n: WONNOO.tales, p: WONNOO.pages, f: WONNOO.firstTale })}</PulaarText>
      </Card>

      <Card style={{ gap: 4 }}>
        <Muted style={{ fontWeight: '700' }}>{t('sourceCredit')}</Muted>
        <Muted>{SOURCE.title}</Muted>
        <Muted>{SOURCE.license[lang]}</Muted>
        <Body color={colors.primary} onPress={() => Linking.openURL(SOURCE.url).catch(() => undefined)} accessibilityRole="link">
          livelingua.com
        </Body>
      </Card>
    </Screen>
  );
}
