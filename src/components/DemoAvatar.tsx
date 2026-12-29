import React from 'react';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

// 웹 견본 카드와 정보 제공 결과에 공통으로 쓰는 가상 인물.
export default function DemoAvatar({ width }: { width: number }) {
  return (
    <Svg width={width} height={width * 122 / 96} viewBox="0 0 96 122">
      <Rect width="96" height="122" rx="8" fill="#FFFFFF" />
      <Circle cx="48" cy="48" r="39" fill="#EDF3FC" />
      <Path d="M8 122Q8 93 35 87H61Q88 93 88 122Z" fill="#596E91" />
      <Path d="M35 87H61L55 122H41Z" fill="#F5F7FA" />
      <Path d="M39 68H57V81L61 87Q48 97 35 87L39 81Z" fill="#FFBBB7" />
      <Path d="M39 75V68H57V81Q46 82 39 75Z" fill="#EE969B" />
      <Path d="M27 41Q27 23 48 23Q69 23 69 41V48C77 47 75 60 68 60Q62 77 48 77Q34 77 28 60C21 60 19 47 27 48Z" fill="#FFBBB7" />
      <Path d="M25 48C18 33 21 23 32 21C42 9 70 16 71 31Q76 35 71 48L67 50L64 35Q46 28 32 36L29 50Z" fill="#26344C" />
    </Svg>
  );
}
