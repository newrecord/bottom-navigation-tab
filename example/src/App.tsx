import React, { useMemo, useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {
  BottomNavigationTab,
  type BottomTabItem,
  type BottomTabTooltipState,
} from 'react-native-bottom-navigation-tab';
import {
  CalendarIcon,
  ChatIcon,
  CloseIcon,
  HomeIcon,
  SearchIcon,
  SettingsIcon,
  SparkIcon,
  UserIcon,
} from './icons';

const pngIcon = {
  type: 'image' as const,
  source: {
    uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/p9sAAAAASUVORK5CYII=',
  },
};

const webpIcon = {
  type: 'image' as const,
  source: {
    uri: 'data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AA/vuUAAA=',
  },
};

const svgIcons = {
  home: { type: 'svg' as const, component: HomeIcon },
  search: { type: 'svg' as const, component: SearchIcon },
  chat: { type: 'svg' as const, component: ChatIcon },
  user: { type: 'svg' as const, component: UserIcon },
  settings: { type: 'svg' as const, component: SettingsIcon },
  close: { type: 'svg' as const, component: CloseIcon },
  spark: { type: 'svg' as const, component: SparkIcon },
  calendar: { type: 'svg' as const, component: CalendarIcon },
};

type TooltipCaseKey =
  | 'promo'
  | 'close'
  | 'auto'
  | 'first'
  | 'last'
  | 'offset'
  | 'margin'
  | 'hidden';

type TooltipCase = {
  description: string;
  label: string;
  status: string;
  tooltip: BottomTabTooltipState | null;
};

export default function App() {
  const [primaryKey, setPrimaryKey] = useState('home');
  const [compactKey, setCompactKey] = useState('search');
  const [textKey, setTextKey] = useState('today');
  const [animatedKey, setAnimatedKey] = useState('spark');
  const [tooltipActiveKey, setTooltipActiveKey] = useState('promo');
  const [tooltipCaseKey, setTooltipCaseKey] = useState<TooltipCaseKey>('promo');
  const [tooltipNonce, setTooltipNonce] = useState(0);

  const primaryItems = useMemo<BottomTabItem[]>(
    () => [
      {
        key: 'home',
        label: 'Home',
        icon: svgIcons.home,
      },
      {
        key: 'search',
        label: 'Search',
        icon: svgIcons.search,
      },
      {
        key: 'chat',
        label: 'Chat',
        icon: svgIcons.chat,
        redDot: true,
        onDoublePress: (item) => {
          console.log('double press', item.key);
        },
      },
      {
        key: 'profile',
        label: 'Profile',
        icon: svgIcons.user,
      },
      {
        key: 'settings',
        label: 'Settings',
        icon: svgIcons.settings,
      },
    ],
    [],
  );

  const compactItems = useMemo<BottomTabItem[]>(
    () => [
      {
        key: 'home',
        icon: svgIcons.home,
        accessibilityLabel: 'Home',
      },
      {
        key: 'search',
        icon: svgIcons.search,
        accessibilityLabel: 'Search',
      },
      {
        key: 'native',
        icon: pngIcon,
        accessibilityLabel: 'PNG',
      },
      {
        key: 'photo',
        icon: webpIcon,
        accessibilityLabel: 'WebP',
        redDot: {
          color: '#F97316',
          size: 9,
        },
      },
    ],
    [],
  );

  const textItems = useMemo<BottomTabItem[]>(
    () => [
      {
        key: 'today',
        label: 'Today',
      },
      {
        key: 'week',
        label: 'Week',
      },
      {
        key: 'month',
        label: 'Month',
      },
    ],
    [],
  );

  const animatedItems = useMemo<BottomTabItem[]>(
    () => [
      {
        key: 'spark',
        label: 'Spark',
        icon: svgIcons.spark,
        redDot: {
          color: '#E11D48',
          size: 10,
        },
      },
      {
        key: 'calendar',
        label: 'Plan',
        icon: svgIcons.calendar,
      },
      {
        key: 'chat',
        label: 'Talk',
        icon: svgIcons.chat,
      },
    ],
    [],
  );

  const tooltipItems = useMemo<BottomTabItem[]>(
    () => [
      {
        key: 'home',
        label: '홈',
        icon: svgIcons.home,
      },
      {
        key: 'promo',
        label: '혜택',
        icon: svgIcons.spark,
        redDot: {
          color: '#DB2777',
          size: 9,
        },
      },
      {
        key: 'chat',
        label: '채팅',
        icon: svgIcons.chat,
      },
      {
        key: 'profile',
        label: '프로필',
        icon: svgIcons.user,
      },
      {
        key: 'settings',
        label: '설정',
        icon: svgIcons.settings,
      },
    ],
    [],
  );

  const tooltipCases = useMemo<Record<TooltipCaseKey, TooltipCase>>(
    () => ({
      auto: {
        description: '프로필 탭 위에 표시되고 2.5초 후 부모 state에서 닫힙니다.',
        label: '자동 닫힘',
        status: '2.5초 후 자동 닫힘',
        tooltip: {
          anchorKey: 'profile',
          animation: 'slideUp',
          autoCloseMs: 2500,
          backgroundColor: '#4338CA',
          text: '{{2.5초}} 후 자동으로 닫혀요',
          testID: 'auto-tooltip',
        },
      },
      close: {
        description: '채팅 탭 위 툴팁의 닫기 아이콘을 누르면 closeButton reason이 전달됩니다.',
        label: '닫기 버튼',
        status: '닫기 아이콘으로 닫기',
        tooltip: {
          anchorKey: 'chat',
          backgroundColor: '#0F766E',
          closeButton: {
            accessibilityLabel: '프로모션 툴팁 닫기',
            color: '#CCFBF1',
            icon: svgIcons.close,
            size: 15,
          },
          highlightTextStyle: { color: '#A7F3D0' },
          text: '읽지 않은 {{새 메시지}} 확인',
          testID: 'close-tooltip',
        },
      },
      first: {
        description: 'margin 0을 적용해 첫 번째 탭에서는 말풍선이 왼쪽에 딱 붙을 수 있습니다.',
        label: '첫 탭',
        status: 'margin 0 + 홈 중앙 정렬',
        tooltip: {
          anchorKey: 'home',
          animation: 'fade',
          backgroundColor: '#7C2D12',
          edge: {
            height: 10,
            width: 20,
          },
          margin: 0,
          text: '왼쪽 끝에서도 {{밖으로 나가지 않고 왼쪽에 딱 붙어요}}',
          testID: 'first-edge-tooltip',
        },
      },
      hidden: {
        description: 'tooltip prop을 null로 넘겨 숨긴 상태입니다.',
        label: '숨김',
        status: '툴팁 숨김',
        tooltip: null,
      },
      last: {
        description: 'margin 0을 적용해 마지막 탭에서는 말풍선이 오른쪽에 딱 붙을 수 있습니다.',
        label: '마지막 탭',
        status: 'margin 0 + 설정 중앙 정렬',
        tooltip: {
          anchorKey: 'settings',
          animation: 'fade',
          backgroundColor: '#581C87',
          edge: {
            height: 11,
            width: 22,
          },
          radius: {
            bottomLeft: 10,
            bottomRight: 16,
            topLeft: 16,
            topRight: 10,
          },
          margin: 0,
          text: '오른쪽 끝에서도 {{밖으로 나가지 않고 오른쪽 끝에 딱 붙어요}}',
          testID: 'last-edge-tooltip',
        },
      },
      margin: {
        description: '좌우 margin을 크게 줘도 edge는 홈 탭 중앙 위치를 유지합니다.',
        label: '마진 적용',
        status: 'margin horizontal 28',
        tooltip: {
          anchorKey: 'home',
          animation: 'fade',
          backgroundColor: '#1D4ED8',
          margin: {
            horizontal: 28,
          },
          text: '마진이 적용돼도 {{꼬리는 홈 중앙}}을 그대로 가리켜요',
          testID: 'margin-tooltip',
        },
      },
      offset: {
        description: 'edge의 width와 height를 키워도 tail은 혜택 탭 중앙을 가리킵니다.',
        label: '엣지 조정',
        status: 'edge width/height 조정',
        tooltip: {
          anchorKey: 'promo',
          animation: 'fade',
          backgroundColor: '#0F172A',
          edge: {
            color: '#0F172A',
            height: 12,
            width: 26,
          },
          highlightTextStyle: { color: '#93C5FD' },
          text: '넓고 높은 엣지도 {{중앙을 가리켜요}}',
          testID: 'offset-tooltip',
        },
      },
      promo: {
        description: '혜택 탭 위에 기본 툴팁을 표시하고 {{}} 강조 텍스트를 확인합니다.',
        label: '프로모션',
        status: '강조 텍스트 표시',
        tooltip: {
          anchorKey: 'promo',
          animation: 'scale',
          backgroundColor: '#111827',
          highlightTextStyle: { color: '#FDE047' },
          text: '{{5만원}} 할인 + 추가 {{10%}}',
          testID: 'promo-tooltip',
        },
      },
    }),
    [],
  );

  const selectedTooltipCase = tooltipCases[tooltipCaseKey];
  const tooltip = useMemo(() => {
    if (!selectedTooltipCase.tooltip) {
      return null;
    }

    return {
      ...selectedTooltipCase.tooltip,
    };
  }, [selectedTooltipCase, tooltipNonce]);

  const selectTooltipCase = (key: TooltipCaseKey) => {
    const nextCase = tooltipCases[key];

    setTooltipCaseKey(key);
    setTooltipNonce((value) => value + 1);

    if (nextCase.tooltip) {
      setTooltipActiveKey(nextCase.tooltip.anchorKey);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Bottom Navigation Tab</Text>
          <Text style={styles.subtitle}>Expo 56 샘플 케이스</Text>
        </View>

        <ExampleSection
          accent="#2563EB"
          activeKey={primaryKey}
          description="5개 탭, SVG 아이콘, 레드닷, active/inactive 색상"
          title="기본 앱 바"
        >
          <BottomNavigationTab
            activeIconStyle={{ tintColor: '#2563EB' }}
            activeKey={primaryKey}
            activeTextStyle={{ color: '#2563EB', fontWeight: '800' }}
            backgroundColor="#FFFFFF"
            inactiveIconStyle={{ tintColor: '#64748B' }}
            inactiveTextStyle={{ color: '#64748B' }}
            items={primaryItems}
            onChange={setPrimaryKey}
            padding={{ bottom: 10, horizontal: 8, top: 10 }}
            radius={{ topLeft: 22, topRight: 22 }}
          />
        </ExampleSection>

        <ExampleSection
          accent="#0F766E"
          activeKey={compactKey}
          description="아이콘만 표시, PNG/WebP 이미지, 작은 radius"
          title="컴팩트 아이콘 바"
        >
          <BottomNavigationTab
            activeIconStyle={{ tintColor: '#0F766E' }}
            activeKey={compactKey}
            animation={{
              active: 'scale',
              inactive: 'fade',
              target: 'icon',
            }}
            backgroundColor="#ECFDF5"
            iconSize={26}
            inactiveIconStyle={{ tintColor: '#6B7280' }}
            items={compactItems}
            margin={{ horizontal: 18 }}
            onChange={setCompactKey}
            padding={{ bottom: 8, horizontal: 10, top: 8 }}
            radius={20}
          />
        </ExampleSection>

        <ExampleSection
          accent="#7C2D12"
          activeKey={textKey}
          description="아이콘 없이 텍스트만 표시하는 세그먼트 형태"
          title="텍스트 세그먼트"
        >
          <BottomNavigationTab
            activeItemStyle={styles.textActiveItem}
            activeKey={textKey}
            activeTextStyle={{ color: '#FFFFFF', fontWeight: '800' }}
            backgroundColor="#FFF7ED"
            inactiveTextStyle={{ color: '#9A3412', fontWeight: '700' }}
            itemStyle={styles.textItem}
            items={textItems}
            margin={{ horizontal: 20 }}
            onChange={setTextKey}
            padding={6}
            radius={18}
          />
        </ExampleSection>

        <ExampleSection
          accent="#9333EA"
          activeKey={animatedKey}
          description="bounce 애니메이션, 커스텀 레드닷, 둥근 컨테이너"
          title="알림 애니메이션 바"
        >
          <BottomNavigationTab
            activeIconStyle={{ tintColor: '#9333EA' }}
            activeKey={animatedKey}
            activeTextStyle={{ color: '#6B21A8', fontWeight: '800' }}
            animation={{
              active: 'bounce',
              inactive: {
                opacity: 0.76,
                scale: 1,
                translateY: 0,
              },
              target: 'both',
            }}
            backgroundColor="#FAF5FF"
            iconTextGap={5}
            inactiveIconStyle={{ tintColor: '#7E22CE' }}
            inactiveTextStyle={{ color: '#7E22CE' }}
            items={animatedItems}
            margin={{ horizontal: 18 }}
            onChange={setAnimatedKey}
            padding={{ bottom: 12, horizontal: 10, top: 12 }}
            radius={{
              bottomLeft: 18,
              bottomRight: 18,
              topLeft: 28,
              topRight: 28,
            }}
          />
        </ExampleSection>

        <ExampleSection
          accent="#DB2777"
          activeKey={tooltip ? tooltip.anchorKey : '숨김'}
          description="별도 state로 제어하는 말풍선 툴팁 케이스"
          title="툴팁 쇼케이스"
        >
          <View style={styles.tooltipGuide}>
            <Text style={styles.tooltipGuideTitle}>{selectedTooltipCase.label}</Text>
            <Text style={styles.tooltipGuideDescription}>
              {selectedTooltipCase.description}
            </Text>
            <Text style={styles.tooltipGuideStatus}>
              상태: {selectedTooltipCase.status}
            </Text>
          </View>

          <View style={styles.tooltipControls}>
            {([
              'promo',
              'close',
              'auto',
              'first',
              'last',
              'offset',
              'margin',
              'hidden',
            ] as const).map(
              (key) => (
                <Pressable
                  accessibilityRole="button"
                  accessibilityState={{ selected: tooltipCaseKey === key }}
                  key={key}
                  onPress={() => selectTooltipCase(key)}
                  style={[
                    styles.tooltipControl,
                    tooltipCaseKey === key && styles.tooltipControlActive,
                  ]}
                  testID={`tooltip-case-${key}`}
                >
                  <Text
                    style={[
                      styles.tooltipControlText,
                      tooltipCaseKey === key && styles.tooltipControlTextActive,
                    ]}
                  >
                    {tooltipCases[key].label}
                  </Text>
                </Pressable>
              ),
            )}
          </View>

          <View style={styles.tooltipBarSlot}>
            <BottomNavigationTab
              activeIconStyle={{ tintColor: '#DB2777' }}
              activeKey={tooltipActiveKey}
              activeTextStyle={{ color: '#BE185D', fontWeight: '800' }}
              backgroundColor="#FDF2F8"
              inactiveIconStyle={{ tintColor: '#9D174D' }}
              inactiveTextStyle={{ color: '#9D174D' }}
              items={tooltipItems}
              onChange={setTooltipActiveKey}
              onTooltipCloseRequest={() => {
                setTooltipCaseKey('hidden');
              }}
              onTooltipPress={(payload) => {
                console.log('tooltip press', payload.tooltip.anchorKey);
              }}
              padding={{ bottom: 10, horizontal: 8, top: 10 }}
              radius={24}
              tooltip={tooltip}
            />
          </View>
        </ExampleSection>
      </ScrollView>
    </SafeAreaView>
  );
}

type ExampleSectionProps = {
  accent: string;
  activeKey: string;
  children: React.ReactNode;
  description: string;
  title: string;
};

function ExampleSection({
  accent,
  activeKey,
  children,
  description,
  title,
}: ExampleSectionProps) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <View style={[styles.accent, { backgroundColor: accent }]} />
        <View style={styles.sectionCopy}>
          <Text style={styles.sectionTitle}>{title}</Text>
          <Text style={styles.sectionDescription}>{description}</Text>
        </View>
        <Text style={[styles.activeKey, { color: accent }]}>{activeKey}</Text>
      </View>
      <View style={styles.preview}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  accent: {
    borderRadius: 5,
    height: 34,
    width: 5,
  },
  activeKey: {
    fontSize: 12,
    fontWeight: '800',
  },
  content: {
    padding: 18,
    paddingBottom: 32,
  },
  header: {
    marginBottom: 18,
    paddingTop: 8,
  },
  preview: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E2E8F0',
    borderRadius: 8,
    borderWidth: 1,
    paddingVertical: 16,
  },
  safeArea: {
    backgroundColor: '#F1F5F9',
    flex: 1,
  },
  section: {
    marginBottom: 16,
  },
  sectionCopy: {
    flex: 1,
    marginHorizontal: 10,
  },
  sectionDescription: {
    color: '#64748B',
    fontSize: 12,
    lineHeight: 17,
    marginTop: 2,
  },
  sectionHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: 12,
    paddingHorizontal: 2,
  },
  sectionTitle: {
    color: '#0F172A',
    fontSize: 15,
    fontWeight: '800',
  },
  subtitle: {
    color: '#64748B',
    fontSize: 14,
    marginTop: 4,
  },
  textActiveItem: {
    backgroundColor: '#EA580C',
    borderRadius: 14,
  },
  textItem: {
    minHeight: 42,
  },
  title: {
    color: '#0F172A',
    fontSize: 28,
    fontWeight: '900',
  },
  tooltipBarSlot: {
    marginTop: 72,
  },
  tooltipControl: {
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderColor: '#E2E8F0',
    borderRadius: 8,
    borderWidth: 1,
    flexGrow: 1,
    minHeight: 34,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  tooltipControlActive: {
    backgroundColor: '#DB2777',
    borderColor: '#DB2777',
  },
  tooltipControlText: {
    color: '#475569',
    fontSize: 12,
    fontWeight: '800',
  },
  tooltipControlTextActive: {
    color: '#FFFFFF',
  },
  tooltipControls: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingHorizontal: 12,
  },
  tooltipGuide: {
    backgroundColor: '#FFF1F2',
    borderColor: '#FBCFE8',
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 12,
    marginHorizontal: 12,
    padding: 12,
  },
  tooltipGuideDescription: {
    color: '#475569',
    fontSize: 12,
    lineHeight: 18,
    marginTop: 4,
  },
  tooltipGuideStatus: {
    color: '#BE185D',
    fontSize: 12,
    fontWeight: '800',
    marginTop: 8,
  },
  tooltipGuideTitle: {
    color: '#9D174D',
    fontSize: 14,
    fontWeight: '900',
  },
});
