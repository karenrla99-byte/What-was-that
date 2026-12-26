import { useRef, useState, type ReactNode } from 'react';
import { Bell, Bookmark, Check, Delete, Heart, WifiOff, X } from 'lucide-react';
import { EASINGS, type EasingId } from '../anim/easings';
import { Phone, useDrag, useLater } from './TryKit';
import b from './TryIt.module.css';
import m from './TryMore.module.css';
import s from './TryEase.module.css';

/** 직접 해보기: 속도 곡선 · 반응 버튼 · 로그인 (2026-12) */

const NAMES: Record<EasingId, string> = { linear: '리니어', 'ease-in': '이즈 인', 'ease-out': '이즈 아웃', 'ease-in-out': '이즈 인 아웃', expo: '익스포', spring: '스프링', overshoot: '오버슈트', anticipation: '안티시페이션', elastic: '엘라스틱', steps: '스텝' };

function ease(id: EasingId) {
  return function EaseTry() {
    // 비교 상대: 리니어끼리는 의미가 없어서 이즈 아웃과 비교
    const rival: EasingId = id === 'linear' ? 'ease-out' : 'linear';
    const [go, setGo] = useState(false);
    const [slow, setSlow] = useState(false);
    return (
      <Phone hint="출발을 눌러 두 상자를 비교해 보세요">
        {[rival, id].map((e) => (
          <div key={e}>
            <p className={e === id ? s.me : s.you}>{NAMES[e]}</p>
            <div className={s.lane}><i className={e === id ? s.blue : undefined} style={{ left: go ? '78%' : '10%', transitionTimingFunction: EASINGS[e].fn, transitionDuration: slow ? '2.4s' : '1s' }} /></div>
          </div>
        ))}
        <button type="button" className={b.mainBtn} onClick={() => setGo(!go)}>{go ? '돌아오기' : '출발'}</button>
        <label className={`${b.check} ${s.center}`}><input type="checkbox" checked={slow} onChange={() => setSlow(!slow)} /><span className={b.box}><Check strokeWidth={3.5} /></span>느리게 보기</label>
      </Phone>
    );
  };
}

function RubberBand() {
  const drag = useDrag(() => undefined);
  // 당길수록 뻑뻑해지게
  const y = Math.sign(drag.d.y) * 60 * (1 - 1 / (Math.abs(drag.d.y) / 110 + 1));
  return (
    <Phone hint="목록을 위나 아래로 쭉 당겼다 놓아 보세요">
      <div className={s.rubber} {...drag.bind}>
        {['첫 번째', '두 번째', '세 번째', '마지막'].map((t, i) => <div key={t} style={{ transform: `translateY(${y * (1 + (y > 0 ? i : 3 - i) * 0.12)}px)`, transition: drag.d.y ? 'none' : undefined }}>{t}</div>)}
      </div>
      <p className={b.status}>{Math.abs(y) > 25 ? '뻑뻑하죠?' : '더 없어서 늘어나요'}</p>
    </Phone>
  );
}

function LikeBtn() {
  const [on, setOn] = useState(false);
  return (
    <Phone hint="하트를 눌러 보세요. 한 번 더 누르면 취소돼요">
      <div className={b.card}>친구의 그림</div>
      <button type="button" aria-pressed={on} aria-label="좋아요" className={`${s.react} ${on ? s.reactOn : ''}`} onClick={() => setOn(!on)}><Heart key={String(on)} className={on ? s.pop : undefined} /><b>{on ? 13 : 12}</b></button>
    </Phone>
  );
}

function pickList(kind: 'book' | 'wish') {
  const items = kind === 'book' ? ['바텀시트', '토스트', '캐러셀'] : ['요리 교실', '숲 체험', '도자기'];
  const Icon = kind === 'book' ? Bookmark : Heart;
  return function PickList() {
    const [sel, setSel] = useState<string[]>([]);
    return (
      <Phone hint={kind === 'book' ? '다시 보고 싶은 것을 저장해 보세요' : '하고 싶은 활동을 골라 담아 보세요'}>
        <div className={m.list}>
          {items.map((t) => { const on = sel.includes(t); return <div key={t}><span className={s.grow}>{t}</span><button type="button" aria-pressed={on} aria-label={`${t} ${kind === 'book' ? '저장' : '찜'}`} className={`${m.icon} ${on ? s.iconOn : ''}`} onClick={() => setSel(on ? sel.filter((x) => x !== t) : [...sel, t])}><Icon key={String(on)} className={on ? s.pop : undefined} /></button></div>; })}
        </div>
        <p className={b.q}>{kind === 'book' ? '저장한 카드' : '내 찜 목록'} {sel.length}</p>
        <div className={s.basket}>{sel.length ? sel.map((t) => <span key={t}>{t}</span>) : '아직 비었어요'}</div>
      </Phone>
    );
  };
}

function DoubleTapLike() {
  const last = useRef(0);
  const [on, setOn] = useState(false);
  const [n, setN] = useState(0);
  return (
    <Phone hint="그림을 빠르게 두 번 눌러 보세요">
      <button type="button" className={m.photo} aria-label="친구 그림. 두 번 누르면 좋아요" onClick={(e) => {
        const quick = last.current && e.timeStamp - last.current < 400;
        last.current = quick ? 0 : e.timeStamp;
        // 두 번 누르기는 켜기만 함. 취소는 아래 하트 버튼으로
        if (quick) { setOn(true); setN((x) => x + 1); }
      }}>친구 그림{n > 0 && <Heart key={n} className={m.pop1} />}</button>
      <button type="button" aria-pressed={on} aria-label="좋아요" className={`${s.react} ${on ? s.reactOn : ''}`} onClick={() => setOn(!on)}><Heart /><b>{on ? 13 : 12}</b></button>
    </Phone>
  );
}

function HScroll() {
  const books = ['별', '공룡', '바다', '숲', '우주', '로봇'];
  const ref = useRef<HTMLDivElement>(null);
  const from = useRef<{ x: number; left: number } | null>(null);
  return (
    <Phone hint="책을 옆으로 쭉 밀어 보세요">
      <p className={b.q}>추천 책</p>
      {/* 손가락은 원래 스크롤로, 마우스는 끌어서 */}
      <div ref={ref} className={s.hs} tabIndex={0} role="group" aria-label="추천 책 목록"
        onPointerDown={(e) => { if (e.pointerType === 'mouse' && ref.current) { from.current = { x: e.clientX, left: ref.current.scrollLeft }; e.currentTarget.setPointerCapture(e.pointerId); } }}
        onPointerMove={(e) => { if (from.current && ref.current) ref.current.scrollLeft = from.current.left - (e.clientX - from.current.x); }}
        onPointerUp={() => { from.current = null; }} onPointerCancel={() => { from.current = null; }}>
        {books.map((t) => <div key={t}>{t}</div>)}
      </div>
      <p className={b.status}>한 장씩 멈추지 않아요</p>
    </Phone>
  );
}

function AlertTry() {
  const [open, setOpen] = useState(false);
  return (
    <Phone hint="버튼을 눌러 알럿을 띄워 보세요">
      <button type="button" className={b.mainBtn} onClick={() => setOpen(true)}><Bell />인터넷 끊어 보기</button>
      <div className={`${b.dim} ${open ? b.dimOn : ''}`} />
      {open && (
        <div className={b.modal} role="alertdialog" aria-modal="true" aria-label="연결이 끊겼어요" onKeyDown={(e) => { if (e.key === 'Escape') { e.stopPropagation(); setOpen(false); } }}>
          <WifiOff className={s.alertIc} />
          <b>연결이 끊겼어요</b>
          <p>인터넷을 확인해 주세요.</p>
          <button type="button" autoFocus className={b.mainBtn} onClick={() => setOpen(false)}>확인</button>
        </div>
      )}
    </Phone>
  );
}

function Pin() {
  const CODE = '1234';
  const [v, setV] = useState('');
  const [msg, setMsg] = useState('연습 번호는 1234예요');
  const later = useLater();
  const full = v.length === 4;
  const press = (k: string) => {
    if (full) return;
    const next = v + k;
    setV(next);
    if (next.length < 4) return;
    const ok = next === CODE;
    setMsg(ok ? '열렸어요!' : '번호가 달라요');
    later(() => { setV(''); if (ok) setMsg('연습 번호는 1234예요'); }, ok ? 1400 : 700);
  };
  return (
    <Phone hint="숫자 네 개를 눌러 보세요">
      <div className={`${s.pinDots} ${full && v !== CODE ? s.shake : ''}`} role="img" aria-label={`${v.length}자리 눌렀어요`}>{[0, 1, 2, 3].map((i) => <i key={i} className={i < v.length ? s.pinOn : undefined} />)}</div>
      <p className={b.status} role="status">{msg}</p>
      <div className={s.pad}>{['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0'].map((k, i) => (k ? <button key={k} type="button" onClick={() => press(k)}>{k}</button> : <span key={i} />))}<button type="button" aria-label="한 자리 지우기" onClick={() => !full && setV(v.slice(0, -1))}><Delete /></button></div>
    </Phone>
  );
}

function ClearBtn() {
  const [v, setV] = useState('공룡 화석');
  const ref = useRef<HTMLInputElement>(null);
  return (
    <Phone hint="× 버튼을 눌러 보세요">
      <div className={m.field}><input ref={ref} value={v} maxLength={10} placeholder="찾을 말" aria-label="찾을 말" onChange={(e) => setV(e.target.value)} />{v && <button type="button" className={`${m.icon} ${s.clear}`} aria-label="모두 지우기" onClick={() => { setV(''); ref.current?.focus(); }}><X strokeWidth={3} /></button>}</div>
      <p className={b.status}>{v ? '글이 있을 때만 보여요' : '다 지웠어요. 다시 써 보세요'}</p>
    </Phone>
  );
}

function MaxLen() {
  const [v, setV] = useState('꼬마공');
  const full = v.length >= 5;
  return (
    <Phone hint="다섯 글자보다 더 써 보세요">
      <p className={b.q}>별명 (5자까지)</p>
      <div className={m.field}><input value={v} maxLength={5} aria-label="별명" onChange={(e) => setV(e.target.value)} /></div>
      <p className={b.status} role="status">{full ? '다 찼어요. 더 안 써져요' : `${5 - v.length}자 더 쓸 수 있어요`}</p>
    </Phone>
  );
}

export const TRY_EASE: Record<string, () => ReactNode> = {
  ...Object.fromEntries((Object.keys(EASINGS) as EasingId[]).map((id) => [id, ease(id)])),
  'rubber-banding': RubberBand,
  'like-button': LikeBtn,
  bookmark: pickList('book'),
  'wishlist-button': pickList('wish'),
  'double-tap-to-like': DoubleTapLike,
  'horizontal-scroll': HScroll,
  alert: AlertTry,
  'pin-code': Pin,
  'clear-button': ClearBtn,
  'max-length': MaxLen,
};
