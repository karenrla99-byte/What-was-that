import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, X } from 'lucide-react';
import { closeAccount, inAppBrowser, leave, login, loginReady, logout, useAccount } from '../lib/account';
import { useSavedIds } from '../lib/saved';
import s from './AccountDialog.module.css';

/** 로그인 · 내 계정 창 */
export default function AccountDialog() {
  const { status, email, open, busy, error } = useAccount();
  const savedCount = useSavedIds().length;
  const ref = useRef<HTMLDialogElement>(null);
  const [agreed, setAgreed] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    if (!open) {
      setAgreed(false);
      setLeaving(false);
    }
  }, [open]);

  return (
    <dialog ref={ref} className={s.dialog} aria-labelledby="account-title" onClose={closeAccount} onClick={(e) => e.target === e.currentTarget && closeAccount()}>
      <div className={s.box}>
        <button type="button" className={s.close} aria-label="닫기" onClick={closeAccount}><X size={20} aria-hidden="true" /></button>
        {status === 'in' ? (
          <>
            <h2 id="account-title" className={s.title}>내 계정</h2>
            <p className={s.text}>{email}</p>
            {leaving ? (
              <>
                <p className={s.text}>계정과 저장한 용어 {savedCount}개가 바로 지워지고, 되돌릴 수 없어요.</p>
                <button type="button" className={s.main} disabled={busy} onClick={leave}>{busy ? '지우는 중이에요' : '모두 지우고 탈퇴하기'}</button>
                <button type="button" className={s.sub} disabled={busy} onClick={() => setLeaving(false)}>그만두기</button>
              </>
            ) : (
              <>
                <p className={s.text}>저장한 용어를 다른 기기에서도 볼 수 있어요. 로그아웃하면 이 기기에서는 목록이 사라지고, 계정에는 남아 있어요.</p>
                <button type="button" className={s.main} disabled={busy} onClick={logout}>로그아웃</button>
                <button type="button" className={s.sub} disabled={busy} onClick={() => setLeaving(true)}>탈퇴하기</button>
              </>
            )}
          </>
        ) : (
          <>
            <h2 id="account-title" className={s.title}>로그인</h2>
            <p className={s.text}>로그인하면 저장한 용어를 다른 기기에서도 볼 수 있어요.{savedCount > 0 && ` 이 브라우저에 저장한 ${savedCount}개도 계정으로 옮겨져요.`}</p>
            {inAppBrowser ? (
              <p className={s.warn}>앱 안에서 연 화면에서는 구글 로그인이 안 돼요. 메뉴에서 ‘다른 브라우저로 열기’를 눌러 크롬이나 사파리로 열어 주세요.</p>
            ) : (
              <>
                <label className={s.agree}>
                  <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
                  <span className={s.tick} aria-hidden="true"><Check size={16} strokeWidth={3.5} /></span>
                  <span>만 14세 이상이고, 개인정보 수집·이용에 동의해요. (필수)</span>
                </label>
                <p className={s.small}>모으는 정보: 구글 계정의 이메일·이름·프로필 사진 주소, 저장한 용어 · 쓰는 곳: 로그인, 저장한 용어 보여 주기 · 보관: 탈퇴할 때까지. 동의하지 않아도 로그인 없이 쓸 수 있어요. <Link to="/privacy" onClick={closeAccount}>개인정보 처리방침</Link></p>
                <button type="button" className={s.main} disabled={!agreed || busy || !loginReady()} onClick={login}>{busy ? '구글 창에서 이어 가 주세요' : '구글로 로그인'}</button>
              </>
            )}
          </>
        )}
        <p className={s.error} role="alert">{error}</p>
      </div>
    </dialog>
  );
}
