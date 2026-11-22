import {
  ActivityIndicator,
  Pressable,
  type PressableProps,
  StyleSheet,
  Text,
} from 'react-native';

export type ButtonVariant = 'primary' | 'secondary';

export interface ButtonProps extends Omit<
  PressableProps,
  'children' | 'style' | 'disabled'
> {
  children: string;
  variant?: ButtonVariant;
  disabled?: boolean;
  /** 처리 중 — 스피너를 보이고 누름을 막는다 (중복 제출 방지) */
  loading?: boolean;
}

export function Button({
  children,
  variant = 'primary',
  disabled = false,
  loading = false,
  ...props
}: ButtonProps) {
  const inactive = disabled || loading;
  return (
    <Pressable
      accessibilityRole="button"
      // loading 중에는 라벨 Text 대신 스피너 — 접근 이름이 사라지지 않게 라벨을 명시
      accessibilityLabel={children}
      accessibilityState={{ disabled: inactive, busy: loading }}
      aria-busy={loading}
      {...props}
      disabled={inactive}
      style={({ pressed }) => [
        styles.base,
        variant === 'primary' ? styles.primary : styles.secondary,
        pressed && !inactive && styles.pressed,
        inactive && styles.inactive,
      ]}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === 'primary' ? '#ffffff' : '#171717'}
        />
      ) : (
        <Text
          style={[
            styles.label,
            variant === 'primary' ? styles.labelPrimary : styles.labelSecondary,
          ]}
        >
          {children}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 44, // iOS 최소 터치 영역
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: { backgroundColor: '#171717' },
  secondary: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#d4d4d4',
  },
  pressed: { opacity: 0.8 },
  inactive: { opacity: 0.5 },
  label: { fontSize: 15, fontWeight: '600' },
  labelPrimary: { color: '#ffffff' },
  labelSecondary: { color: '#171717' },
});
