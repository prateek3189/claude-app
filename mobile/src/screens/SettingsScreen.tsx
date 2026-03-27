import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Switch,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/colors';

interface SettingRowProps {
  icon: string;
  iconColor: string;
  iconBg: string;
  label: string;
  value?: string;
  showChevron?: boolean;
  onPress?: () => void;
}

function SettingRow({
  icon,
  iconColor,
  iconBg,
  label,
  value,
  showChevron = true,
  onPress,
}: SettingRowProps) {
  return (
    <TouchableOpacity style={styles.settingRow} onPress={onPress} activeOpacity={0.7}>
      <View style={[styles.settingIconBg, { backgroundColor: iconBg }]}>
        <Ionicons name={icon as any} size={18} color={iconColor} />
      </View>
      <Text style={styles.settingLabel}>{label}</Text>
      <View style={styles.settingRight}>
        {value ? <Text style={styles.settingValue}>{value}</Text> : null}
        {showChevron && (
          <Ionicons name="chevron-forward" size={16} color={Colors.textMuted} />
        )}
      </View>
    </TouchableOpacity>
  );
}

interface ToggleRowProps {
  icon: string;
  iconColor: string;
  iconBg: string;
  label: string;
  value: boolean;
  onToggle: (val: boolean) => void;
}

function ToggleRow({ icon, iconColor, iconBg, label, value, onToggle }: ToggleRowProps) {
  return (
    <View style={styles.settingRow}>
      <View style={[styles.settingIconBg, { backgroundColor: iconBg }]}>
        <Ionicons name={icon as any} size={18} color={iconColor} />
      </View>
      <Text style={styles.settingLabel}>{label}</Text>
      <Switch
        value={value}
        onValueChange={onToggle}
        trackColor={{ false: Colors.border, true: Colors.primary }}
        thumbColor="#FFFFFF"
      />
    </View>
  );
}

export function SettingsScreen() {
  const [notifications, setNotifications] = useState(true);
  const [dailyReminder, setDailyReminder] = useState(true);
  const [soundEffects, setSoundEffects] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [autoSave, setAutoSave] = useState(true);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.pageTitle}>Settings</Text>

        {/* Profile Card */}
        <TouchableOpacity style={styles.profileCard} activeOpacity={0.85}>
          <View style={styles.profileAvatarBg}>
            <Text style={styles.profileAvatar}>🎓</Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>Student</Text>
            <Text style={styles.profileGrade}>Tap to edit profile</Text>
            <View style={styles.profileBadge}>
              <Text style={styles.profileBadgeText}>⭐ Math Learner</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={20} color="rgba(255,255,255,0.7)" />
        </TouchableOpacity>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>0</Text>
            <Text style={styles.statLabel}>Total Points</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>🔥 0</Text>
            <Text style={styles.statLabel}>Day Streak</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>Lv. 5</Text>
            <Text style={styles.statLabel}>Current Level</Text>
          </View>
        </View>

        {/* Learning Preferences */}
        <Text style={styles.sectionTitle}>Learning Preferences</Text>
        <View style={styles.settingsGroup}>
          <SettingRow
            icon="school-outline"
            iconColor={Colors.primary}
            iconBg={Colors.primaryLight}
            label="Grade Level"
            value="9th Grade"
          />
          <View style={styles.rowDivider} />
          <SettingRow
            icon="bar-chart-outline"
            iconColor={Colors.accent}
            iconBg={Colors.accentLight}
            label="Default Difficulty"
            value="Medium"
          />
          <View style={styles.rowDivider} />
          <SettingRow
            icon="language-outline"
            iconColor={Colors.warning}
            iconBg={Colors.warningLight}
            label="Language"
            value="English"
          />
          <View style={styles.rowDivider} />
          <ToggleRow
            icon="save-outline"
            iconColor={Colors.success}
            iconBg={Colors.successLight}
            label="Auto-Save Solutions"
            value={autoSave}
            onToggle={setAutoSave}
          />
        </View>

        {/* Notifications */}
        <Text style={styles.sectionTitle}>Notifications</Text>
        <View style={styles.settingsGroup}>
          <ToggleRow
            icon="notifications-outline"
            iconColor={Colors.primary}
            iconBg={Colors.primaryLight}
            label="Push Notifications"
            value={notifications}
            onToggle={setNotifications}
          />
          <View style={styles.rowDivider} />
          <ToggleRow
            icon="alarm-outline"
            iconColor={Colors.secondary}
            iconBg={Colors.secondaryLight}
            label="Daily Study Reminder"
            value={dailyReminder}
            onToggle={setDailyReminder}
          />
          <View style={styles.rowDivider} />
          <SettingRow
            icon="time-outline"
            iconColor={Colors.accent}
            iconBg={Colors.accentLight}
            label="Reminder Time"
            value="7:00 PM"
          />
        </View>

        {/* Appearance */}
        <Text style={styles.sectionTitle}>Appearance</Text>
        <View style={styles.settingsGroup}>
          <ToggleRow
            icon="moon-outline"
            iconColor="#9B59B6"
            iconBg="#F3E8FF"
            label="Dark Mode"
            value={darkMode}
            onToggle={setDarkMode}
          />
          <View style={styles.rowDivider} />
          <ToggleRow
            icon="volume-medium-outline"
            iconColor={Colors.warning}
            iconBg={Colors.warningLight}
            label="Sound Effects"
            value={soundEffects}
            onToggle={setSoundEffects}
          />
          <View style={styles.rowDivider} />
          <SettingRow
            icon="text-outline"
            iconColor={Colors.textSecondary}
            iconBg={Colors.border}
            label="Text Size"
            value="Medium"
          />
        </View>

        {/* Account */}
        <Text style={styles.sectionTitle}>Account</Text>
        <View style={styles.settingsGroup}>
          <SettingRow
            icon="person-outline"
            iconColor={Colors.primary}
            iconBg={Colors.primaryLight}
            label="Edit Profile"
          />
          <View style={styles.rowDivider} />
          <SettingRow
            icon="lock-closed-outline"
            iconColor={Colors.accent}
            iconBg={Colors.accentLight}
            label="Change Password"
          />
          <View style={styles.rowDivider} />
          <SettingRow
            icon="shield-checkmark-outline"
            iconColor={Colors.success}
            iconBg={Colors.successLight}
            label="Privacy Settings"
          />
          <View style={styles.rowDivider} />
          <SettingRow
            icon="cloud-upload-outline"
            iconColor={Colors.warning}
            iconBg={Colors.warningLight}
            label="Backup & Sync"
            value="On"
          />
        </View>

        {/* Support */}
        <Text style={styles.sectionTitle}>Support</Text>
        <View style={styles.settingsGroup}>
          <SettingRow
            icon="help-circle-outline"
            iconColor={Colors.primary}
            iconBg={Colors.primaryLight}
            label="Help Center"
          />
          <View style={styles.rowDivider} />
          <SettingRow
            icon="chatbubble-outline"
            iconColor={Colors.accent}
            iconBg={Colors.accentLight}
            label="Send Feedback"
          />
          <View style={styles.rowDivider} />
          <SettingRow
            icon="information-circle-outline"
            iconColor={Colors.textSecondary}
            iconBg={Colors.border}
            label="About"
            value="v1.0.0"
          />
        </View>

        {/* Sign Out */}
        <TouchableOpacity style={styles.signOutBtn}>
          <Ionicons name="log-out-outline" size={18} color={Colors.secondary} />
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>

        <View style={styles.bottomPad} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scroll: { flex: 1 },
  content: {
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  pageTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: Colors.textPrimary,
    letterSpacing: -0.5,
    marginBottom: 20,
  },
  profileCard: {
    backgroundColor: Colors.primary,
    borderRadius: 20,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  profileAvatarBg: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  profileAvatar: {
    fontSize: 28,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  profileGrade: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.75)',
    marginBottom: 6,
  },
  profileBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  profileBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  statsRow: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 17,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginBottom: 3,
  },
  statLabel: {
    fontSize: 11,
    color: Colors.textMuted,
    fontWeight: '500',
  },
  statDivider: {
    width: 1,
    height: 36,
    backgroundColor: Colors.border,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 10,
    marginTop: 4,
  },
  settingsGroup: {
    backgroundColor: Colors.card,
    borderRadius: 18,
    overflow: 'hidden',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  settingIconBg: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  settingLabel: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    color: Colors.textPrimary,
  },
  settingRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  settingValue: {
    fontSize: 14,
    color: Colors.textMuted,
    fontWeight: '500',
  },
  rowDivider: {
    height: 1,
    backgroundColor: Colors.border,
    marginLeft: 62,
  },
  signOutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: Colors.secondaryLight,
    borderRadius: 16,
    paddingVertical: 15,
    marginBottom: 8,
  },
  signOutText: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.secondary,
  },
  bottomPad: { height: 24 },
});
