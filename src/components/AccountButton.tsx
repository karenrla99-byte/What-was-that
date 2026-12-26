import { CircleCheck, UserRound } from 'lucide-react';
import { openAccount, useAccount } from '../lib/account';
import s from './AccountButton.module.css';

/** 로그인하면 되는 것 (버튼 말풍선과 로그인 창에서 같이 씀) */
export function LoginPerks() {
  return (
    <ul className={s.perks}>
      {['저장한 용어를 휴대폰·컴퓨터 어디서나 볼 수 있어요', '이 브라우저에 저장해 둔 용어도 계정으로 옮겨져요', '인터넷 기록을 지워도 목록이 사라지지 않아요'].map((t) => (
        <li key={t}><CircleCheck size={17} strokeWidth={2.4} aria-hidden="true" />{t}</li>
      ))}
    </ul>
  );
}

/** 검색창 옆 로그인 버튼. 마우스를 올리면 무엇이 되는지 말풍선으로, 누르면 로그인 창으로 */
export default function AccountButton() {
  const { status, email } = useAccount();
  if (status === 'off') return null;
  const out = status === 'out';
  return (
    <div className={s.wrap}>
      <button type="button" className={`${s.btn} ${out ? s.out : s.in}`} aria-label={out ? '로그인' : '내 계정'} aria-describedby="account-tip" onClick={openAccount}>
        <UserRound size={19} strokeWidth={2.3} aria-hidden="true" />
        <span>{out ? '로그인' : '내 계정'}</span>
      </button>
      <div id="account-tip" role="tooltip" className={s.tip}>
        {out ? (
          <>
            <b>로그인하면 이런 게 돼요</b>
            <LoginPerks />
            <p>로그인하지 않아도 사전은 모두 쓸 수 있어요.</p>
          </>
        ) : (
          <>
            <b>{email || '내 계정'}</b>
            <p>저장한 용어가 계정에 보관돼요. 누르면 로그아웃할 수 있어요.</p>
          </>
        )}
      </div>
    </div>
  );
}
