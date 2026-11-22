import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/ui/button';

// Button 사양 스크린샷 (docs/specs/components/button.md) — 변형 · 상태를 한 화면에
export default function ButtonPreview() {
  return (
    <View style={styles.container}>
      <Row label="primary (기본)">
        <Button>저장</Button>
      </Row>
      <Row label="secondary">
        <Button variant="secondary">취소</Button>
      </Row>
      <Row label="disabled">
        <Button disabled>저장</Button>
        <Button variant="secondary" disabled>
          취소
        </Button>
      </Row>
      <Row label="loading (누름 막힘)">
        <Button loading>저장</Button>
        <Button variant="secondary" loading>
          취소
        </Button>
      </Row>
    </View>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.items}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, gap: 24, padding: 24, backgroundColor: '#ffffff' },
  row: { gap: 8 },
  label: { fontSize: 13, color: '#737373' },
  items: { flexDirection: 'row', gap: 12 },
});
