import { initializeApp } from 'firebase/app';
import {
  GoogleAuthProvider, browserLocalPersistence, browserPopupRedirectResolver, connectAuthEmulator, deleteUser, indexedDBLocalPersistence,
  initializeAuth, onAuthStateChanged, reauthenticateWithPopup, signInWithCredential, signInWithPopup, signOut, type User,
} from 'firebase/auth';
import { arrayRemove, arrayUnion, connectFirestoreEmulator, deleteDoc, doc, getDoc, getFirestore, serverTimestamp, setDoc } from 'firebase/firestore/lite';
import { EMULATOR, LOGIN } from './loginConfig';

/** Firebase와 직접 이야기하는 곳. 무거워서 로그인할 때만 불러옴 (account.ts에서 import()) */
const app = initializeApp(LOGIN!.firebase);
const auth = initializeAuth(app, {
  persistence: [indexedDBLocalPersistence, browserLocalPersistence],
  popupRedirectResolver: browserPopupRedirectResolver,
});
auth.languageCode = 'ko';
const db = getFirestore(app);
if (EMULATOR) {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
  connectFirestoreEmulator(db, '127.0.0.1', 8080);
}

const google = () => {
  const p = new GoogleAuthProvider();
  p.setCustomParameters({ prompt: 'select_account' }); // 같이 쓰는 기기에서 남의 계정으로 바로 들어가지 않게
  return p;
};
/** 사람마다 문서 하나: terms(먼저 저장한 것이 앞), agreedAt(동의한 때) */
const mine = (uid: string) => doc(db, 'users', uid);

export const watch = (f: (u: User | null) => void) => onAuthStateChanged(auth, f);
export const login = async () =>
  (EMULATOR // 시험할 때는 구글 창 없이 가짜 계정으로
    ? await signInWithCredential(auth, GoogleAuthProvider.credential('{"sub":"tester","email":"tester@example.com","email_verified":true}'))
    : await signInWithPopup(auth, google())
  ).user;
export const logout = () => signOut(auth);

/** 처음 로그인: 동의한 때를 남기고, 이 브라우저에 있던 것을 계정에 합침 */
export const join = (uid: string, ids: string[]) =>
  setDoc(mine(uid), { agreedAt: serverTimestamp(), ...(ids.length ? { terms: arrayUnion(...[...ids].reverse()) } : {}) }, { merge: true });

export const load = async (uid: string): Promise<string[]> => {
  const terms: unknown = (await getDoc(mine(uid))).data()?.terms;
  return Array.isArray(terms) ? terms.filter((x): x is string => typeof x === 'string').reverse() : [];
};

export const put = (uid: string, id: string, on: boolean) => setDoc(mine(uid), { terms: on ? arrayUnion(id) : arrayRemove(id) }, { merge: true });

/** 탈퇴: 저장한 것을 지운 다음 계정을 지움. 로그인한 지 오래됐으면 구글로 한 번 더 확인 */
export async function leave(user: User) {
  const age = Date.now() - Date.parse(user.metadata.lastSignInTime ?? '');
  if (!(age < 4 * 60_000)) await reauthenticateWithPopup(user, google());
  await deleteDoc(mine(user.uid));
  await deleteUser(user);
}
