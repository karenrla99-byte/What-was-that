/**
 * 구글 로그인 설정. 두 값을 모두 채워야 로그인 버튼이 보임 (비어 있으면 이 브라우저에만 저장).
 * FIREBASE의 값은 공개되어도 되는 주소표 같은 것. 데이터는 firestore.rules가 지킴
 */
type FirebaseConfig = { apiKey: string; authDomain: string; projectId: string; appId: string };
type Officer = { name: string; contact: string };

/** Firebase 콘솔 > 프로젝트 설정 > 내 앱에 나오는 값 */
const FIREBASE: FirebaseConfig | null = {
  apiKey: 'AIzaSyAiYmnn-xREPuL2nU36_PQj0bO8udeodMU',
  authDomain: 'what-was-that-81b47.firebaseapp.com',
  projectId: 'what-was-that-81b47',
  appId: '1:135463310451:web:1890fec69fe3eab4da8606',
};

/** 개인정보 처리방침에 적는 개인정보 보호책임자. contact는 이메일처럼 실제로 연락되는 곳 */
const OFFICER: Officer | null = { name: '김정은', contact: 'karenrla99@gmail.com' };

/** 의견 보내기 메일을 받는 곳 (비어 있으면 의견 보내기 버튼도 안 보임) */
export const CONTACT: string | null = OFFICER?.contact ?? null;

/** 시험할 때만: 가짜 구글 서버(에뮬레이터)로 연결 (.env.local에 VITE_FIREBASE_EMULATOR=1) */
export const EMULATOR = import.meta.env.VITE_FIREBASE_EMULATOR === '1';

const demo = EMULATOR
  ? { firebase: { apiKey: 'demo', authDomain: 'localhost', projectId: 'demo-what-was-that', appId: 'demo' }, officer: { name: '시험용', contact: 'test@example.com' } }
  : null;

export const LOGIN = demo ?? (FIREBASE && OFFICER ? { firebase: FIREBASE, officer: OFFICER } : null);
