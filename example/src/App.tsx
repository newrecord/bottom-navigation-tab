import React, { useMemo, useState } from 'react';
import {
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
} from 'react-native-bottom-navigation-tab';
import {
  CalendarIcon,
  ChatIcon,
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
  spark: { type: 'svg' as const, component: SparkIcon },
  calendar: { type: 'svg' as const, component: CalendarIcon },
};

export default function App() {
  const [primaryKey, setPrimaryKey] = useState('home');
  const [compactKey, setCompactKey] = useState('search');
  const [textKey, setTextKey] = useState('today');
  const [animatedKey, setAnimatedKey] = useState('spark');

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

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Bottom Navigation Tab</Text>
          <Text style={styles.subtitle}>Expo 56 sample variants</Text>
        </View>

        <ExampleSection
          accent="#2563EB"
          activeKey={primaryKey}
          description="5 items, SVG icons, red dot, active/inactive tint"
          title="Default App Bar"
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
          description="Icon only, PNG/WebP data images, compact radius"
          title="Compact Icon Bar"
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
          description="Text only, wider spacing, no icon dependency"
          title="Text Segments"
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
          description="Bounce animation, custom red dot size, rounded container"
          title="Animated Notification Bar"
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
});
