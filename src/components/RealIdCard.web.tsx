import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { cardText, colors, fonts } from '@/theme';
import { MobileId, VC_STATUS_LABEL, VcStatus, vcTypeName } from '@/types';
import DemoAvatar from './DemoAvatar';

interface Props {
  id: MobileId;
  width: number;
  variant?: 'front' | 'full';
  onPress?: () => void;
}

// 네이티브 신분증 이미지와 직인을 웹 번들에 포함하지 않는다.
export default function RealIdCard({ id, width, variant, onPress }: Props) {
  const title = vcTypeName(id.vcType);
  const resident = id.vcType === 'identitycard';
  const ink = cardText[id.vcType] ?? colors.navyText;
  const palette = resident ? colors.cardResident : id.vcType === 'mdriverlic' ? colors.cardDriver : colors.cardDefault;
  const full = variant === 'full';
  const scale = width / 355;
  const face = (
    <LinearGradient
      colors={palette}
      style={[styles.card, { width, height: 217 * scale, borderRadius: 16 * scale }]}
    >
      <View
        style={{
          flex: 1,
          flexDirection: resident ? 'row-reverse' : 'row',
          alignItems: 'center',
          paddingHorizontal: 20 * scale,
          gap: 20 * scale,
        }}
      >
        <DemoAvatar width={100 * scale} />
        <View style={{ flex: 1, gap: 5 * scale }}>
          <Text style={{ fontFamily: fonts.bold, fontSize: 21 * scale, color: ink }}>{title}</Text>
          <Text style={{ fontFamily: fonts.semibold, fontSize: 18 * scale, marginTop: 5 * scale, color: ink }}>
            {id.name}
          </Text>
          {full ? (
            <>
              <Text style={{ fontFamily: fonts.regular, fontSize: 15 * scale, color: ink }}>
                {'birthday' in id ? id.birthday : id.birth}
              </Text>
              <Text numberOfLines={2} style={{ fontFamily: fonts.regular, fontSize: 14 * scale, color: ink }}>
                {id.address}
              </Text>
            </>
          ) : (
            <View style={{ gap: 6 * scale, marginTop: 4 * scale }}>
              <View style={[styles.mask, { width: '75%', height: 12 * scale }]} />
              <View style={[styles.mask, { width: '55%', height: 12 * scale }]} />
            </View>
          )}
          <Text style={{ fontFamily: fonts.regular, fontSize: 13 * scale, marginTop: 4 * scale, color: ink }}>
            {id.vcStatus === VcStatus.NORMAL ? `발급일  ${id.vcIssuanceDate}` : VC_STATUS_LABEL[id.vcStatus]}
          </Text>
        </View>
      </View>
      <Text style={[styles.notice, { backgroundColor: ink, fontSize: 17 * scale, lineHeight: 40 * scale }]}>
        견본 · 신분증 효력 없음
      </Text>
    </LinearGradient>
  );

  if (!onPress) return face;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${title} 견본 크게 보기`}
      onPress={onPress}
      style={({ pressed }) => pressed && { opacity: 0.9 }}
    >
      {face}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { overflow: 'hidden', borderWidth: 1, borderColor: 'rgba(11,44,99,0.12)' },
  mask: { backgroundColor: 'rgba(41,56,75,0.16)', borderRadius: 4 },
  notice: { color: colors.textInverse, fontFamily: fonts.bold, textAlign: 'center' },
});
