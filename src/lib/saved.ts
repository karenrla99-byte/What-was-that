import { useSyncExternalStore } from 'react';
import { TERM_MAP, type Term } from '../data/terms';

/**
 * 저장한 용어 (최근에 저장한 것이 앞). 이 브라우저에 용어 id만 남김.
 * 로그인했을 때 계정과 맞추는 일은 account.ts가 함
 */
const KEY = 'saved-terms';

function read(): string[] {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(v) ? [...new Set(v.filter((x): x is string => typeof x === 'string'))] : [];
  } catch {
    return [];
  }
}

let ids = read();
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((f) => f());

// 다른 탭에서 바꾼 것도 바로 보이게
window.addEventListener('storage', (e) => {
  if (e.key !== KEY && e.key !== null) return;
  ids = read();
  emit();
});

/** 저장하거나 빼기. 브라우저가 저장을 막아 두면 아무것도 바꾸지 않고 false */
export function toggleSaved(id: string): boolean {
  const next = ids.includes(id) ? ids.filter((x) => x !== id) : [id, ...ids];
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    return false;
  }
  ids = next;
  emit();
  toggled?.(id, next.includes(id));
  return true;
}

let toggled: ((id: string, on: boolean) => void) | undefined;
/** account.ts가 계정에도 적으려고 씀 */
export const onToggle = (f: typeof toggled) => {
  toggled = f;
};
export const getSaved = () => ids;

/** 계정에서 읽은 목록으로 바꾸기 */
export function replaceSaved(next: string[]) {
  if (next.join() === ids.join()) return;
  ids = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* 저장이 막혀도 이 화면에서는 보임 */
  }
  emit();
}

/** 이름이 바뀌거나 없어진 용어는 건너뜀 */
export const savedTerms = (list = ids): Term[] => list.map((id) => TERM_MAP.get(id)).filter((t): t is Term => !!t);

export function useSavedIds(): string[] {
  return useSyncExternalStore(
    (f) => {
      listeners.add(f);
      return () => listeners.delete(f);
    },
    () => ids,
  );
}
