import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark } from 'lucide-react';
import { openAccount, useAccount } from '../lib/account';
import { savedTerms, useSavedIds } from '../lib/saved';
import CardGrid from './CardGrid';
import TermCard from './TermCard';
import s from './SearchResults.module.css';
import m from './SavedList.module.css';

/** 저장한 용어 모아보기 (/saved) */
export default function SavedList() {
  const ids = useSavedIds();
  const terms = useMemo(() => savedTerms(ids), [ids]);
  const { status, error, open } = useAccount();
  const loginBtn = status === 'out' && (
    <button type="button" className={m.login} onClick={openAccount}>로그인하고 다른 기기에서도 보기</button>
  );

  if (!terms.length) {
    return (
      <section className={s.empty}>
        <span className={s.emptyIcon}>
          <Bookmark size={36} strokeWidth={1.8} aria-hidden="true" />
        </span>
        <h2 className={s.emptyTitle}>아직 저장한 용어가 없어요</h2>
        <p className={s.emptyText}>용어를 열고 위쪽의 ‘저장’을 누르면 여기에 모여요.</p>
        <Link to="/" className={m.go}>용어 보러 가기</Link>
        {loginBtn}
      </section>
    );
  }

  return (
    <>
      <h2 className={s.heading}>
        저장한 용어 <span className={s.count}>{terms.length}</span>
      </h2>
      {status === 'in' || status === 'loading' ? (
        <p className={m.note} role="status">{(!open && error) || '내 계정에 저장돼요. 다른 기기에서도 볼 수 있어요.'}</p>
      ) : (
        <p className={m.note}>지금 쓰는 이 브라우저에만 저장돼요. 여럿이 쓰는 기기라면 다른 사람에게도 보여요. {loginBtn}</p>
      )}
      <CardGrid>
        {terms.map((t, i) => (
          <TermCard key={t.id} term={t} index={i} />
        ))}
      </CardGrid>
    </>
  );
}
