import React from 'react';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import type { SvgLikeIconProps } from 'react-native-bottom-navigation-tab';

export function HomeIcon({
  color = '#111827',
  height = 24,
  width = 24,
}: SvgLikeIconProps) {
  return (
    <Svg height={height} viewBox="0 0 24 24" width={width}>
      <Path
        d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z"
        fill="none"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
      />
    </Svg>
  );
}

export function SearchIcon({
  color = '#111827',
  height = 24,
  width = 24,
}: SvgLikeIconProps) {
  return (
    <Svg height={height} viewBox="0 0 24 24" width={width}>
      <Circle
        cx={10.5}
        cy={10.5}
        fill="none"
        r={6.5}
        stroke={color}
        strokeWidth={2}
      />
      <Path
        d="m15.5 15.5 5 5"
        stroke={color}
        strokeLinecap="round"
        strokeWidth={2}
      />
    </Svg>
  );
}

export function ChatIcon({
  color = '#111827',
  height = 24,
  width = 24,
}: SvgLikeIconProps) {
  return (
    <Svg height={height} viewBox="0 0 24 24" width={width}>
      <Path
        d="M4 5.5A3.5 3.5 0 0 1 7.5 2h9A3.5 3.5 0 0 1 20 5.5v6A3.5 3.5 0 0 1 16.5 15H10l-5.5 4v-4.8A3.5 3.5 0 0 1 4 11.5z"
        fill="none"
        stroke={color}
        strokeLinejoin="round"
        strokeWidth={2}
      />
    </Svg>
  );
}

export function UserIcon({
  color = '#111827',
  height = 24,
  width = 24,
}: SvgLikeIconProps) {
  return (
    <Svg height={height} viewBox="0 0 24 24" width={width}>
      <Circle
        cx={12}
        cy={8}
        fill="none"
        r={4}
        stroke={color}
        strokeWidth={2}
      />
      <Path
        d="M4.5 21a7.5 7.5 0 0 1 15 0"
        fill="none"
        stroke={color}
        strokeLinecap="round"
        strokeWidth={2}
      />
    </Svg>
  );
}

export function SettingsIcon({
  color = '#111827',
  height = 24,
  width = 24,
}: SvgLikeIconProps) {
  return (
    <Svg height={height} viewBox="0 0 24 24" width={width}>
      <Circle
        cx={12}
        cy={12}
        fill="none"
        r={3}
        stroke={color}
        strokeWidth={2}
      />
      <Path
        d="M12 2v3M12 19v3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M2 12h3M19 12h3M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12"
        stroke={color}
        strokeLinecap="round"
        strokeWidth={2}
      />
    </Svg>
  );
}

export function SparkIcon({
  color = '#111827',
  height = 24,
  width = 24,
}: SvgLikeIconProps) {
  return (
    <Svg height={height} viewBox="0 0 24 24" width={width}>
      <Path
        d="M12 2.5 14.6 9l6.9 3-6.9 3L12 21.5 9.4 15l-6.9-3 6.9-3z"
        fill="none"
        stroke={color}
        strokeLinejoin="round"
        strokeWidth={2}
      />
    </Svg>
  );
}

export function CalendarIcon({
  color = '#111827',
  height = 24,
  width = 24,
}: SvgLikeIconProps) {
  return (
    <Svg height={height} viewBox="0 0 24 24" width={width}>
      <Rect
        fill="none"
        height={17}
        rx={3}
        stroke={color}
        strokeWidth={2}
        width={18}
        x={3}
        y={4}
      />
      <Path d="M8 2v4M16 2v4M3 9h18" stroke={color} strokeWidth={2} />
    </Svg>
  );
}

export function CloseIcon({
  color = '#111827',
  height = 24,
  width = 24,
}: SvgLikeIconProps) {
  return (
    <Svg height={height} viewBox="0 0 24 24" width={width}>
      <Path
        d="M6 6 18 18M18 6 6 18"
        fill="none"
        stroke={color}
        strokeLinecap="round"
        strokeWidth={2.6}
      />
    </Svg>
  );
}
