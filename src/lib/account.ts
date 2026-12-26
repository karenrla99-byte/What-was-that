import { useSyncExternalStore } from 'react';
import type { User } from 'firebase/auth';
import { LOGIN } from './loginConfig';
import { getSaved, onToggle, replaceSaved } from './saved';

/**
 * 로그인 상태 + 저장한 용어를 계정과 맞추기.
 * 화면은 늘 saved.ts(이 브라우저)를 보고, 로그인했으면 여기서 계정에도 똑같이 적음
 */
type State = { status: 'off' | 'out' | 'loading' | 'in'; email: string; open: boolean; busy: boolean; error: string | null };

const FLAG = 'signed-in'; // 이 브라우저가 로그인한 상태인지 (이때만 Firebase를 미리 불러옴)
const hasFlag = () => {
  try {
    return localStorage.getItem(FLAG) === '1';
  } catch {
    return false;
  }
};
const setFlag = (on: boolean) => {
  try {
    if (on) localStorage.setItem(FLAG, '1');
    else localStorage.removeItem(FLAG);
  } catch {
    /* 저장이 막힌 브라우저: 새로 고치면 다시 로그인 */
  }
};

let state: State = { status: !LOGIN ? 'off' : hasFlag() ? 'loading' : 'out', email: '', open: false, busy: false, error: null };
const listeners = new Set<() => void>();
const set = (next: Partial<State>) => {
  state = { ...state, ...next };
  listeners.forEach((f) => f());
};

export const useAccount = () =>
  useSyncExternalStore(
    (f) => {
      listeners.add(f);
      return () => listeners.delete(f);
    },
    () => state,
  );

/* ───────── Firebase 불러오기 ───────── */
type Api = typeof import('./firebase');
let api: Api | null = null;
let loading: Promise<Api> | null = null;
let user: User | null = null;
/** 로그인·탈퇴를 처리하는 동안에는 상태 변화를 직접 다룸 */
let manual = false;

function start(): Promise<Api> {
  loading ??= import('./firebase').then(
    (m) => {
      api = m;
      m.watch((u) => {
        if (manual) return;
        if (u) enter(u);
        else if (hasFlag() || state.status !== 'out') exit(); // 다른 곳에서 로그아웃·탈퇴함
      });
      return m;
    },
    (e) => {
      loading = null; // 다음에 다시 시도
      throw e;
    },
  );
  return loading;
}

function enter(u: User) {
  user = u;
  setFlag(true);
  set({ status: 'in', email: u.email ?? '' });
  drain();
  refresh();
}

/** 계정에 있던 목록은 이 브라우저에서 지움 (같이 쓰는 기기에서 다음 사람에게 안 보이게) */
function exit() {
  user = null;
  waiting = [];
  setFlag(false);
  replaceSaved([]);
  set({ status: 'out', email: '' });
}

/* ───────── 저장한 용어 맞추기: 순서대로 하나씩 ───────── */
let waiting: { id: string; on: boolean }[] = [];
let chain: Promise<unknown> = Promise.resolve();
let writing = 0;
let failed = false;

function drain() {
  if (!user || !api) return;
  const { uid } = user;
  const m = api;
  for (const w of waiting) {
    writing++;
    chain = chain
      .then(() => m.put(uid, w.id, w.on))
      .catch(() => {
        failed = true;
      })
      .finally(() => {
        writing--;
        if (writing) return;
        if (failed) {
          // 계정에 못 적었으면 알려 주고, 계정에 있는 그대로 다시 보여 줌
          failed = false;
          set({ error: '계정에 저장하지 못했어요. 인터넷을 확인하고 다시 해 주세요.' });
          refresh();
        }
      });
  }
  waiting = [];
}

function refresh() {
  const m = api;
  const uid = user?.uid;
  if (!m || !uid) return;
  chain = chain
    .then(() => m.load(uid))
    .then((ids) => {
      // 읽는 사이에 새로 누른 것이 있으면, 그것까지 적은 뒤에 다시 읽음
      if (user?.uid !== uid) return;
      if (writing) refresh();
      else replaceSaved(ids);
    })
    .catch(() => undefined); // 인터넷이 없으면 이 브라우저에 있는 것을 그대로 보여 줌
}

onToggle((id, on) => {
  if (!LOGIN || !hasFlag()) return;
  if (state.error) set({ error: null });
  waiting.push({ id, on });
  if (user) drain();
  else start().catch(() => undefined);
});

if (LOGIN) {
  if (hasFlag()) start().catch(() => set({ status: 'loading' }));
  // 다른 탭에서 로그인·로그아웃했을 때
  window.addEventListener('storage', (e) => {
    if (e.key !== FLAG) return;
    if (e.newValue === '1') start().catch(() => undefined);
    else if (!api) exit();
  });
  // 다른 기기에서 저장한 것: 이 화면으로 돌아올 때 다시 읽음
  document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && refresh());
}

/* ───────── 화면에서 부르는 것 ───────── */
export const openAccount = () => {
  set({ open: true, error: null });
  // 누르자마자 구글 창이 떠야 브라우저가 막지 않아서 미리 불러옴
  start().then(() => set({}), () => set({ error: '로그인을 불러오지 못했어요. 인터넷을 확인해 주세요.' }));
};
export const closeAccount = () => set({ open: false, error: null });
export const loginReady = () => !!api;

/** 구글이 로그인을 막는 앱 속 브라우저 (인스타그램·카톡 등) */
export const inAppBrowser = /KAKAOTALK|Instagram|FBAN|FBAV|NAVER\(inapp|Line\//i.test(navigator.userAgent);

function explain(e: unknown): string | null {
  const code = (e as { code?: string })?.code ?? '';
  if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') return null;
  if (code === 'auth/popup-blocked') return '구글 창이 막혔어요. 브라우저에서 팝업을 허용하고 다시 눌러 주세요.';
  if (code === 'auth/user-mismatch') return '지금 로그인한 계정과 같은 계정을 골라 주세요.';
  return '잘 되지 않았어요. 잠시 뒤에 다시 해 주세요.';
}

export async function login() {
  if (!api || state.busy) return;
  const m = api;
  manual = true;
  set({ busy: true, error: null });
  try {
    const u = await m.login();
    try {
      await m.join(u.uid, getSaved());
    } catch (e) {
      await m.logout(); // 합치지 못했으면 로그인하지 않은 상태로. 저장한 것은 이 브라우저에 그대로 있음
      throw e;
    }
    enter(u);
    set({ open: false });
  } catch (e) {
    set({ error: explain(e) });
  } finally {
    manual = false;
    set({ busy: false });
  }
}

export async function logout() {
  if (!api || state.busy) return;
  set({ busy: true, error: null });
  manual = true;
  try {
    await chain; // 방금 누른 저장까지 계정에 적고 나가기
    await api.logout();
    exit();
    set({ open: false });
  } catch (e) {
    set({ error: explain(e) });
  } finally {
    manual = false;
    set({ busy: false });
  }
}

export async function leave() {
  if (!api || !user || state.busy) return;
  const u = user;
  set({ busy: true, error: null });
  manual = true;
  try {
    await api.leave(u);
    exit();
    set({ open: false });
  } catch (e) {
    set({ error: explain(e) });
  } finally {
    manual = false;
    set({ busy: false });
  }
}
