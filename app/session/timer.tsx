import { View, Text, StyleSheet, TouchableOpacity, Vibration } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useEffect, useRef, useState } from 'react';
import { Colors, FontSize, Spacing, Radius } from '../../src/constants/theme';
import { formatCountdown } from '../../src/utils/format';

const WARNING_THRESHOLD = 5;

export default function RestTimerScreen() {
  const { seconds, exerciseName } = useLocalSearchParams<{
    seconds: string;
    exerciseName: string;
  }>();
  const router = useRouter();
  const total = parseInt(seconds ?? '0', 10) || 0;
  const [remaining, setRemaining] = useState(total);
  const vibratedZero = useRef(false);

  useEffect(() => {
    const t = setInterval(() => {
      setRemaining((r) => (r > 0 ? r - 1 : r));
    }, 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (remaining > 0 && remaining <= WARNING_THRESHOLD) {
      Vibration.vibrate(80);
    }
  }, [remaining]);

  useEffect(() => {
    if (remaining !== 0 || vibratedZero.current) return;
    vibratedZero.current = true;
    Vibration.vibrate(250);
    const t = setTimeout(() => router.back(), 400);
    return () => clearTimeout(t);
  }, [remaining]);

  const isWarning = remaining > 0 && remaining <= WARNING_THRESHOLD;
  const isDone = remaining <= 0;

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity
        onPress={() => router.back()}
        style={styles.closeBtn}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <Ionicons name="close" size={26} color={Colors.textSecondary} />
      </TouchableOpacity>

      <View style={styles.center}>
        <Text style={styles.label}>Resting</Text>
        {exerciseName ? <Text style={styles.exerciseName}>{exerciseName}</Text> : null}

        <Text
          style={[
            styles.countdown,
            isWarning && styles.countdownWarning,
            isDone && styles.countdownDone,
          ]}
        >
          {isDone ? "Time's up!" : formatCountdown(remaining)}
        </Text>

        <TouchableOpacity style={styles.skipBtn} onPress={() => router.back()}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  closeBtn: { padding: Spacing.md },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    marginTop: -Spacing.xxl,
  },
  label: {
    color: Colors.textMuted,
    fontSize: FontSize.md,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  exerciseName: {
    color: Colors.textSecondary,
    fontSize: FontSize.lg,
    fontWeight: '600',
    marginBottom: Spacing.lg,
  },
  countdown: {
    color: Colors.primary,
    fontSize: 88,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  countdownWarning: { color: Colors.warning },
  countdownDone: { color: Colors.success, fontSize: FontSize.xxxl },
  skipBtn: {
    marginTop: Spacing.xl,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.sm + 2,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  skipText: { color: Colors.textSecondary, fontWeight: '700', fontSize: FontSize.md },
});
