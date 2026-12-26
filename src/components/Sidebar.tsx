import { NavLink } from 'react-router-dom';
import { Bookmark, LayoutGrid, UserRound } from 'lucide-react';
import { GROUPS, subId, type GroupKey } from '../data/groups';
import { openAccount, useAccount } from '../lib/account';
import { savedTerms, useSavedIds } from '../lib/saved';
import GlassCard from './GlassCard';
import s from './Sidebar.module.css';

type Props = {
  current: GroupKey | null;
  /** 스크롤로 지금 보고 있는 작은 분류 */
  activeSub: string | null;
  open: boolean;
  onClose: () => void;
};

export default function Sidebar({ current, activeSub, open, onClose }: Props) {
  const { status, email } = useAccount();
  const savedCount = savedTerms(useSavedIds()).length;
  const goSub = (sub: string) => {
    document.getElementById(subId(sub))?.scrollIntoView({ block: 'start' });
    onClose();
  };

  return (
    <>
      <div className={`${s.scrim} ${open ? s.scrimOn : ''}`} onClick={onClose} aria-hidden="true" />
      <GlassCard as="aside" className={`${s.side} ${open ? s.open : ''}`} aria-label="카테고리">
        <NavLink to="/" className={s.brand} onClick={onClose}>
          <h1 className={s.title}>
            <img src="/brand/title.webp" alt="그거 뭐더라? 바이브코딩 용어사전 · Vibe Glossary" width={640} height={218} />
          </h1>
        </NavLink>

        <nav className={s.nav}>
          <ul>
            <li>
              <NavLink to="/" end onClick={onClose} className={({ isActive }) => `${s.item} ${isActive ? s.active : ''}`}>
                <LayoutGrid size={18} strokeWidth={2.2} aria-hidden="true" />
                전체
              </NavLink>
            </li>
            <li>
              <NavLink to="/saved" onClick={onClose} className={({ isActive }) => `${s.item} ${isActive ? s.active : ''}`}>
                <Bookmark size={18} strokeWidth={2.2} aria-hidden="true" />
                저장한 용어
                {savedCount > 0 && <span className={s.badge}>{savedCount}</span>}
              </NavLink>
            </li>
            {GROUPS.map((g) => {
              const Icon = g.icon;
              const on = current === g.key;
              return (
                <li key={g.key}>
                  <NavLink
                    to={`/c/${g.key}`}
                    onClick={() => g.subs.length <= 1 && onClose()}
                    aria-expanded={on}
                    className={`${s.item} ${on ? s.active : ''}`}
                  >
                    <Icon size={18} strokeWidth={2.2} aria-hidden="true" />
                    {g.name}
                  </NavLink>
                  <div className={`${s.acc} ${on ? s.accOpen : ''}`}>
                    <ul className={s.subs} inert={!on}>
                      {g.subs.map((sub) => (
                        <li key={sub}>
                          <button
                            type="button"
                            className={`${s.sub} ${on && activeSub === sub ? s.subActive : ''}`}
                            aria-current={on && activeSub === sub ? 'true' : undefined}
                            onClick={() => goSub(sub)}
                          >
                            {sub}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>
        {status !== 'off' && (
          <button type="button" className={`${s.item} ${s.account}`} onClick={() => { onClose(); openAccount(); }}>
            <UserRound size={18} strokeWidth={2.2} aria-hidden="true" />
            <span>{status === 'out' ? '로그인' : '내 계정'}{email && <small>{email}</small>}</span>
          </button>
        )}
      </GlassCard>
    </>
  );
}
