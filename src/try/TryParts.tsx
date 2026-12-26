import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Check, ChevronDown, ChevronLeft, ChevronRight, Eye, EyeOff, Heart, Loader, MoreVertical, RotateCcw, Search, ThumbsDown, ThumbsUp, Trash2, X } from 'lucide-react';
import { choseong, isChoseongOnly } from '../lib/hangul';
import { Phone, useDrag, useLater } from './TryKit';
import b from './TryIt.module.css';
import s from './TryMore.module.css';

/** 직접 해보기: 입력 · 버튼 · 이동 · 담기 · 평점 · 검색 · 알림 · 손동작 */

/** 펼친 목록이 열려 있을 때만 Esc로 목록을 닫음 (상세 창은 그대로) */
const escClose = (open: boolean, close: () => void) => (e: KeyboardEvent) => {
  if (e.key === 'Escape' && open) { e.stopPropagation(); close(); }
};

/* ───────── 입력 ───────── */

function Select() {
  const items = ['1반', '2반', '3반', '4반'];
  const [open, setOpen] = useState(false);
  const [v, setV] = useState<string | null>(null);
  return (
    <Phone hint="칸을 눌러 목록을 펼쳐 보세요">
      <p className={b.q}>몇 반이에요?</p>
      <div className={s.anchor} onKeyDown={escClose(open, () => setOpen(false))}>
        <button type="button" className={s.field} aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span className={v ? undefined : s.ghost}>{v ?? '반을 골라 주세요'}</span><ChevronDown className={open ? b.flip : undefined} />
        </button>
        {open && (
          <div className={s.pop} role="listbox" aria-label="반">
            {items.map((t) => <button key={t} type="button" role="option" aria-selected={v === t} className={v === t ? b.on : undefined} onClick={() => { setV(t); setOpen(false); }}>{t}{v === t && <Check />}</button>)}
          </div>
        )}
      </div>
      <div className={s.space} />
    </Phone>
  );
}

function PasswordToggle() {
  const [show, setShow] = useState(false);
  const [v, setV] = useState('sagwa123');
  return (
    <Phone hint="눈 버튼을 눌러 보세요">
      <p className={b.q}>비밀번호</p>
      <div className={s.field}>
        <input type={show ? 'text' : 'password'} value={v} maxLength={12} autoComplete="off" aria-label="연습용 비밀번호" onChange={(e) => setV(e.target.value)} />
        <button type="button" className={s.icon} aria-label={show ? '비밀번호 숨기기' : '비밀번호 보기'} onClick={() => setShow(!show)}>{show ? <EyeOff /> : <Eye />}</button>
      </div>
      <p className={b.status}>{show ? '글자가 보여요' : '점으로 가려졌어요'}</p>
      <p className={s.tiny}>진짜 비밀번호는 쓰지 마세요</p>
    </Phone>
  );
}

function TagInput() {
  const [tags, setTags] = useState(['봄', '소풍']);
  const [v, setV] = useState('');
  const add = () => {
    const t = v.trim();
    if (t && !tags.includes(t) && tags.length < 6) setTags([...tags, t]);
    setV('');
  };
  return (
    <Phone hint="낱말을 쓰고 Enter를 눌러 보세요">
      <div className={s.tagBox}>
        {tags.map((t) => <span key={t} className={s.tag}>{t}<button type="button" aria-label={`${t} 지우기`} onClick={() => setTags(tags.filter((x) => x !== t))}><X /></button></span>)}
        <input value={v} maxLength={6} placeholder="낱말" aria-label="태그 쓰기" onChange={(e) => setV(e.target.value)} onKeyDown={(e) => {
          if (e.nativeEvent.isComposing) return; // 한글을 아직 쓰는 중
          if (e.key === 'Enter') add();
          if (e.key === 'Backspace' && !v) setTags(tags.slice(0, -1));
        }} />
      </div>
      <button type="button" className={b.mainBtn} onClick={add}>추가</button>
      <p className={b.status}>{tags.length}개 · 6개까지</p>
    </Phone>
  );
}

function FormValidation() {
  const [v, setV] = useState('');
  const [tried, setTried] = useState(0);
  const err = v.trim() === '' ? '별명을 써 주세요' : v.trim().length < 2 ? '두 글자 이상 써 주세요' : '';
  const bad = tried > 0 && !!err;
  const good = tried > 0 && !err;
  return (
    <Phone hint="비워 두고 확인을 눌러 보세요">
      <p className={b.q}>별명</p>
      <div key={bad ? tried : 0} className={`${s.field} ${bad ? s.bad : ''} ${good ? s.good : ''}`}>
        <input value={v} maxLength={8} placeholder="두 글자 이상" aria-label="별명" aria-invalid={bad} aria-describedby="try-err" onChange={(e) => setV(e.target.value)} />
        {good && <Check />}
      </div>
      <p id="try-err" className={s.msg} role="status">{bad ? err : good ? '좋아요!' : ''}</p>
      <button type="button" className={b.mainBtn} onClick={() => setTried(tried + 1)}>확인</button>
    </Phone>
  );
}

function Otp() {
  const CODE = '2580';
  const [v, setV] = useState(['', '', '', '']);
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const full = v.every(Boolean);
  const ok = v.join('') === CODE;
  const put = (i: number, raw: string) => {
    const digits = raw.replace(/\D/g, '');
    const next = [...v];
    if (!digits) next[i] = '';
    // 이미 숫자가 있는 칸에 쓰면 새 숫자로 바꾸고, 여러 개를 붙여 넣으면 나눠 담음
    else if (v[i] && digits.length === 2) next[i] = digits[0] === v[i] ? digits[1] : digits[0];
    else [...digits].forEach((d, k) => { if (i + k < 4) next[i + k] = d; });
    setV(next);
    if (digits) refs.current[Math.min(3, i + (v[i] ? 1 : digits.length))]?.focus();
  };
  return (
    <Phone hint="입장 코드 2580을 넣어 보세요">
      <p className={b.q}>입장 코드</p>
      <div className={s.otp}>
        {v.map((d, i) => (
          <input key={i} ref={(el) => { refs.current[i] = el; }} value={d} inputMode="numeric" autoComplete="off" aria-label={`${i + 1}번째 숫자`} className={full ? (ok ? s.good : s.bad) : undefined}
            onChange={(e) => put(i, e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Backspace' && !d && i > 0) { refs.current[i - 1]?.focus(); setV(v.map((x, k) => (k === i - 1 ? '' : x))); } }} />
        ))}
      </div>
      <p className={b.status} role="status">{full ? (ok ? '들어왔어요!' : '코드가 달라요') : '숫자를 넣으면 다음 칸으로 가요'}</p>
      <button type="button" className={b.again} onClick={() => { setV(['', '', '', '']); refs.current[0]?.focus(); }}>지우고 다시</button>
    </Phone>
  );
}

function CharCounter() {
  const MAX = 20;
  const [v, setV] = useState('오늘 재미있었어요');
  const n = Math.min(MAX, v.length);
  return (
    <Phone hint="글을 더 써 보세요">
      <p className={b.q}>한 줄 소감</p>
      <textarea className={s.area} rows={3} maxLength={MAX} value={v} aria-label="한 줄 소감" onChange={(e) => setV(e.target.value)} />
      <p className={`${s.count} ${n >= MAX ? s.countFull : ''}`}>{n}/{MAX}</p>
      <p className={b.status} role="status">{n >= MAX ? '더 쓸 수 없어요' : `${MAX - n}자 더 쓸 수 있어요`}</p>
    </Phone>
  );
}

/* ───────── 버튼 · 이동 ───────── */

function SplitButton() {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState('');
  const run = (t: string) => { setDone(t); setOpen(false); };
  return (
    <Phone hint="왼쪽과 오른쪽 화살표를 각각 눌러 보세요">
      <div className={b.lines}><i /><i /><i /></div>
      <div className={s.anchor} onKeyDown={escClose(open, () => setOpen(false))}>
        <div className={s.split}>
          <button type="button" onClick={() => run('저장했어요')}>저장</button>
          <button type="button" aria-label="다른 저장 방법" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(!open)}><ChevronDown className={open ? b.flip : undefined} /></button>
        </div>
        {open && (
          <div className={s.pop} role="menu">
            <button type="button" role="menuitem" onClick={() => run('그림으로 저장했어요')}>그림으로 저장</button>
            <button type="button" role="menuitem" onClick={() => run('인쇄 창을 열었어요')}>인쇄하기</button>
          </div>
        )}
      </div>
      <p className={`${b.status} ${s.min}`} role="status">{done}</p>
      <div className={s.space} />
    </Phone>
  );
}

function DropdownMenu() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('내 그림');
  const [star, setStar] = useState(false);
  return (
    <Phone hint="점 세 개 버튼을 눌러 보세요">
      <div className={s.anchor} onKeyDown={escClose(open, () => setOpen(false))}>
        <div className={b.row}>
          <span>{star && '★ '}{name}</span>
          <button type="button" className={s.icon} aria-label="메뉴" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(!open)}><MoreVertical /></button>
        </div>
        {open && (
          <div className={`${s.pop} ${s.popRight}`} role="menu">
            <button type="button" role="menuitem" onClick={() => { setName(name === '내 그림' ? '바다 그림' : '내 그림'); setOpen(false); }}>이름 바꾸기</button>
            <button type="button" role="menuitem" onClick={() => { setStar(!star); setOpen(false); }}>{star ? '별 떼기' : '별 붙이기'}</button>
          </div>
        )}
      </div>
      <div className={s.space} />
    </Phone>
  );
}

function Pagination() {
  const N = 5;
  const [p, setP] = useState(1);
  return (
    <Phone hint="번호나 화살표를 눌러 보세요">
      <div className={s.list} key={p}>{[1, 2, 3].map((k) => <div key={k}>{(p - 1) * 3 + k}번째 글</div>)}</div>
      <nav className={s.pages} aria-label="쪽 번호">
        <button type="button" aria-label="이전 쪽" disabled={p === 1} onClick={() => setP(p - 1)}><ChevronLeft /></button>
        {Array.from({ length: N }, (_, k) => k + 1).map((k) => <button key={k} type="button" aria-label={`${k}쪽`} aria-current={k === p ? 'page' : undefined} className={k === p ? s.pageOn : undefined} onClick={() => setP(k)}>{k}</button>)}
        <button type="button" aria-label="다음 쪽" disabled={p === N} onClick={() => setP(p + 1)}><ChevronRight /></button>
      </nav>
    </Phone>
  );
}

/* ───────── 담기 · 평점 ───────── */

function Chip() {
  const books: [string, string][] = [['별 이야기', '과학'], ['토끼전', '옛이야기'], ['공룡 백과', '과학'], ['콩쥐팥쥐', '옛이야기'], ['김치 만들기', '요리']];
  const kinds = ['과학', '옛이야기', '요리'];
  const [sel, setSel] = useState<string[]>([]);
  const shown = books.filter(([, k]) => !sel.length || sel.includes(k));
  return (
    <Phone hint="칩을 눌러 골라 보세요. 여러 개도 돼요">
      <div className={s.chips}>
        {kinds.map((k) => <button key={k} type="button" aria-pressed={sel.includes(k)} className={sel.includes(k) ? s.chipOn : undefined} onClick={() => setSel(sel.includes(k) ? sel.filter((x) => x !== k) : [...sel, k])}>{k}</button>)}
      </div>
      <div className={`${s.list} ${s.listFix}`}>{shown.map(([t]) => <div key={t}>{t}</div>)}</div>
      <p className={b.status}>{shown.length}권</p>
    </Phone>
  );
}

function LoadMore() {
  const MAX = 12;
  const [n, setN] = useState(3);
  const [busy, setBusy] = useState(false);
  const later = useLater();
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => { if (n > 3) box.current?.scrollTo({ top: box.current.scrollHeight, behavior: 'smooth' }); }, [n]);
  return (
    <Phone hint="더보기를 눌러 이어서 불러와 보세요">
      <div className={`${s.list} ${s.scroll}`} ref={box} tabIndex={0} aria-label="글 목록">{Array.from({ length: n }, (_, k) => <div key={k}>{k + 1}번째 글</div>)}</div>
      {n < MAX ? (
        <button type="button" className={b.mainBtn} disabled={busy} onClick={() => { setBusy(true); later(() => { setN((x) => x + 3); setBusy(false); }, 700); }}>{busy ? <Loader className={s.spin} /> : '더보기'}</button>
      ) : (
        <button type="button" className={b.again} onClick={() => setN(3)}>모두 봤어요 · 처음부터</button>
      )}
    </Phone>
  );
}

function EmojiRating() {
  const items = [['😢', '속상해요'], ['😐', '그저 그래요'], ['🙂', '좋아요'], ['😆', '신나요']];
  const [v, setV] = useState<number | null>(null);
  return (
    <Phone hint="지금 기분을 눌러 보세요">
      <p className={b.q}>오늘 기분은 어때요?</p>
      <div className={s.emojis} role="radiogroup" aria-label="기분">
        {items.map(([e, t], k) => <button key={t} type="button" role="radio" aria-checked={v === k} aria-label={t} className={v === k ? s.emojiOn : v !== null ? s.emojiOff : undefined} onClick={() => setV(k)}>{e}</button>)}
      </div>
      <p className={`${b.status} ${s.min}`} role="status">{v !== null && items[v][1]}</p>
    </Phone>
  );
}

function Thumbs() {
  const [v, setV] = useState<'up' | 'down' | null>(null);
  return (
    <Phone hint="한 번 더 누르면 취소돼요">
      <div className={b.card}>오늘의 급식</div>
      <div className={s.thumbs}>
        <button type="button" aria-pressed={v === 'up'} aria-label="좋아요" className={v === 'up' ? s.thumbOn : undefined} onClick={() => setV(v === 'up' ? null : 'up')}><ThumbsUp />{12 + (v === 'up' ? 1 : 0)}</button>
        <button type="button" aria-pressed={v === 'down'} aria-label="싫어요" className={v === 'down' ? s.thumbOn : undefined} onClick={() => setV(v === 'down' ? null : 'down')}><ThumbsDown />{2 + (v === 'down' ? 1 : 0)}</button>
      </div>
    </Phone>
  );
}

/* ───────── 검색 · 알림 ───────── */

const ANIMALS = ['고양이', '강아지', '기린', '거북이', '나비', '다람쥐', '돌고래', '사자', '사슴', '토끼', '코끼리', '호랑이', '하마', '펭귄'];

function searchTry(cho: boolean) {
  return function SearchTry() {
    const [v, setV] = useState('');
    const [picked, setPicked] = useState('');
    const q = v.trim();
    const hits = !q || q === picked ? [] : ANIMALS.filter((a) => (cho && isChoseongOnly(q) ? choseong(a).startsWith(q) : a.startsWith(q))).slice(0, 4);
    return (
      <Phone hint={cho ? '첫소리만 써 보세요. 예: ㄱㅇㅈ' : '한 글자만 써 보세요. 예: 사'}>
        <div className={s.field}><Search /><input value={v} maxLength={8} placeholder="동물 이름" aria-label="동물 이름" onChange={(e) => { setV(e.target.value); setPicked(''); }} />{v && <button type="button" className={s.icon} aria-label="지우기" onClick={() => { setV(''); setPicked(''); }}><X /></button>}</div>
        {cho && <div className={s.keys}>{['ㄱ', 'ㅅ', 'ㅇ', 'ㅈ', 'ㅌ', 'ㅎ'].map((k) => <button key={k} type="button" onClick={() => { setV((x) => (picked ? k : (x + k).slice(0, 8))); setPicked(''); }}>{k}</button>)}</div>}
        <div className={`${s.list} ${s.hits}`} aria-live="polite">
          {hits.map((h) => <button key={h} type="button" onClick={() => { setV(h); setPicked(h); }}>{cho && <small>{choseong(h)}</small>}{h}</button>)}
          {q && !picked && !hits.length && <p className={b.status}>찾는 동물이 없어요</p>}
          {picked && <p className={b.status}>{picked}, 골랐어요!</p>}
        </div>
      </Phone>
    );
  };
}

function Undo() {
  const [gone, setGone] = useState(false);
  const [snack, setSnack] = useState(false);
  useEffect(() => {
    if (!snack) return;
    const t = setTimeout(() => setSnack(false), 5000);
    return () => clearTimeout(t);
  }, [snack]);
  return (
    <Phone hint="지운 뒤 5초 안에 실행 취소를 눌러 보세요">
      <div className={`${b.card} ${gone ? b.cardGone : ''}`}>{gone ? '비었어요' : '내 그림.png'}</div>
      {gone && !snack
        ? <button type="button" className={b.again} onClick={() => setGone(false)}>처음부터 다시</button>
        : <button type="button" className={`${b.mainBtn} ${b.dark}`} disabled={gone} onClick={() => { setGone(true); setSnack(true); }}><Trash2 />지우기</button>}
      {snack && <div className={s.snack} role="status">지웠어요<button type="button" onClick={() => { setGone(false); setSnack(false); }}><RotateCcw />실행 취소</button><i /></div>}
    </Phone>
  );
}

function Tooltip() {
  const [on, setOn] = useState(false);
  return (
    <Phone hint="물음표에 마우스를 올리거나 눌러 보세요">
      <div className={s.tipRow}>
        <b>학급 코드</b>
        <span className={s.tipWrap}>
          <button type="button" className={s.tipBtn} aria-label="학급 코드가 뭐예요?" aria-describedby="try-tip" onPointerEnter={(e) => e.pointerType === 'mouse' && setOn(true)} onPointerLeave={(e) => e.pointerType === 'mouse' && setOn(false)} onFocus={(e) => e.currentTarget.matches(':focus-visible') && setOn(true)} onBlur={() => setOn(false)} onPointerUp={(e) => e.pointerType !== 'mouse' && setOn(!on)}>?</button>
          <span id="try-tip" role="tooltip" className={`${s.tip} ${on ? s.tipOn : ''}`}>선생님이 알려 준 번호예요</span>
        </span>
      </div>
      <div className={s.field}><span className={s.ghost}>코드 쓰기</span></div>
    </Phone>
  );
}

/* ───────── 손동작 ───────── */

function LongPress() {
  const [hold, setHold] = useState(false);
  const [open, setOpen] = useState(false);
  const t = useRef<ReturnType<typeof setTimeout>>(undefined);
  const start = () => { if (hold) return; setOpen(false); setHold(true); t.current = setTimeout(() => { setHold(false); setOpen(true); }, 700); };
  const stop = () => { clearTimeout(t.current); setHold(false); };
  useEffect(() => () => clearTimeout(t.current), []);
  return (
    <Phone hint="사진을 꾹 누르고 있어 보세요">
      <button type="button" className={`${s.photo} ${hold ? s.photoHold : ''}`} onPointerDown={start} onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop} onContextMenu={(e) => e.preventDefault()}
        onKeyDown={(e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); start(); } }} onKeyUp={stop} onBlur={stop}><i />사진</button>
      <div className={s.menuSlot}>
        {open ? <div className={s.quick}>{['공유', '저장', '지우기'].map((x) => <button key={x} type="button" onClick={() => setOpen(false)}>{x}</button>)}</div> : <p className={b.status}>{hold ? '조금만 더…' : '짧게 누르면 안 열려요'}</p>}
      </div>
    </Phone>
  );
}

function DoubleTap() {
  const last = useRef(0);
  const [on, setOn] = useState(false);
  const [n, setN] = useState(0);
  return (
    <Phone hint="사진을 빠르게 두 번 눌러 보세요">
      <button type="button" className={s.photo} aria-label="사진. 두 번 누르면 하트" onClick={(e) => {
        const gap = e.timeStamp - last.current;
        if (last.current && gap < 400) { setOn((v) => !v); setN((x) => x + 1); last.current = 0; } else last.current = e.timeStamp;
      }}>사진{on && <Heart key={n} className={s.pop1} />}</button>
      <p className={`${b.status} ${s.like}`} role="status"><Heart className={on ? s.likeOn : undefined} />{on ? '좋아요!' : '아직 안 눌렀어요'}</p>
    </Phone>
  );
}

function SwipeRow({ name, onDelete }: { name: string; onDelete: () => void }) {
  const [open, setOpen] = useState(false);
  const drag = useDrag((dx) => { if (dx < -30) setOpen(true); if (dx > 20) setOpen(false); });
  return (
    <div className={s.swRow}>
      <button type="button" className={s.swDel} aria-label={`${name} 지우기`} onFocus={() => setOpen(true)} onBlur={() => setOpen(false)} onClick={onDelete}><Trash2 /></button>
      <div className={s.swFront} style={{ transform: `translateX(min(0em, calc(${open ? '-3.4em' : '0em'} + ${drag.d.x}px)))`, transition: drag.d.x ? 'none' : undefined }} {...drag.bind}>{name}</div>
    </div>
  );
}

function SwipeDelete() {
  const all = ['우유 사기', '숙제하기', '책 읽기'];
  const [items, setItems] = useState(all);
  return (
    <Phone hint="할 일을 왼쪽으로 밀어 보세요">
      <div className={s.swList}>{items.map((t) => <SwipeRow key={t} name={t} onDelete={() => setItems((v) => v.filter((x) => x !== t))} />)}</div>
      {items.length < 3 && <button type="button" className={b.again} onClick={() => setItems(all)}>다시 채우기</button>}
    </Phone>
  );
}

function PullRefresh() {
  const [n, setN] = useState(3);
  const [busy, setBusy] = useState(false);
  const later = useLater();
  const go = () => { if (busy) return; setBusy(true); later(() => { setBusy(false); setN((x) => x + 1); }, 900); };
  const drag = useDrag((_, dy) => { if (dy > 50) go(); });
  const y = busy ? 40 : Math.max(0, Math.min(70, drag.d.y * 0.7));
  return (
    <Phone hint="목록을 아래로 당겼다 놓아 보세요">
      <div className={s.pull} tabIndex={0} role="button" aria-label="새로고침" onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } }} {...drag.bind}>
        <Loader className={`${s.pullIc} ${busy ? s.spin : ''}`} style={busy ? undefined : { opacity: Math.min(1, y / 35), rotate: `${y * 5}deg` }} />
        <div className={s.list} style={{ transform: `translateY(${y}px)`, transition: drag.d.y ? 'none' : undefined }}>
          {[0, 1, 2, 3].map((k) => n - k > 0 && <div key={n - k} className={k === 0 && n > 3 ? b.on : undefined}>{n - k}번째 소식</div>)}
        </div>
      </div>
      <p className={b.status} role="status">{busy ? '불러오는 중' : n > 3 ? '새 소식이 왔어요' : '맨 위에서 당겨요'}</p>
    </Phone>
  );
}

export const TRY_PARTS: Record<string, () => ReactNode> = {
  select: Select,
  'password-visibility-toggle': PasswordToggle,
  'tag-input': TagInput,
  'form-validation': FormValidation,
  'otp-input': Otp,
  'character-counter': CharCounter,
  'split-button': SplitButton,
  'dropdown-menu': DropdownMenu,
  pagination: Pagination,
  chip: Chip,
  'load-more': LoadMore,
  'emoji-rating': EmojiRating,
  'thumbs-up-thumbs-down': Thumbs,
  autocomplete: searchTry(false),
  'initial-consonant-search': searchTry(true),
  undo: Undo,
  tooltip: Tooltip,
  'long-press': LongPress,
  'double-tap': DoubleTap,
  'swipe-to-delete': SwipeDelete,
  'pull-to-refresh': PullRefresh,
};
