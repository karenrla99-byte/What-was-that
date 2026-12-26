import { useEffect, useRef, useState, type PointerEvent as RPE, type ReactNode } from 'react';
import { Check, Dices, Pause, Play, RotateCcw, Trash2 } from 'lucide-react';
import { Phone, useLater } from './TryKit';
import b from './TryIt.module.css';
import s from './TryMore.module.css';

/** 직접 해보기: 학습·게임 */

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function MultipleChoice() {
  const [v, setV] = useState<string | null>(null);
  const ok = v === '펭귄';
  return (
    <Phone hint="알맞은 답을 골라 보세요">
      <p className={b.q}>날지 못하는 새는?</p>
      <div className={s.choices}>
        {['참새', '펭귄', '독수리', '제비'].map((t) => <button key={t} type="button" disabled={ok} className={v === t ? (ok ? s.right : s.wrong) : undefined} onClick={() => setV(t)}>{t}{v === t && ok && <Check />}</button>)}
      </div>
      <p className={`${b.status} ${s.min}`} role="status">{v && (ok ? '맞았어요!' : '다시 골라 볼까요?')}</p>
      {ok && <button type="button" className={b.again} onClick={() => setV(null)}>다시 하기</button>}
    </Phone>
  );
}

function TrueFalse() {
  const qs: [string, boolean, string][] = [['고래는 물고기예요', false, '고래는 새끼를 젖으로 키우는 동물이에요'], ['거미는 다리가 8개예요', true, '곤충은 6개, 거미는 8개예요'], ['달은 스스로 빛나요', false, '달은 햇빛을 받아 빛나 보여요']];
  const [i, setI] = useState(0);
  const [v, setV] = useState<boolean | null>(null);
  const [q, a, why] = qs[i];
  return (
    <Phone hint="맞으면 O, 틀리면 X를 눌러 보세요">
      <div className={s.quiz}>{q}</div>
      <div className={s.ox}>
        {[true, false].map((x) => <button key={String(x)} type="button" aria-label={x ? '맞아요' : '틀려요'} disabled={v !== null} className={v === x ? (x === a ? s.right : s.wrong) : undefined} onClick={() => setV(x)}>{x ? 'O' : 'X'}</button>)}
      </div>
      <p className={`${b.status} ${s.min2}`} role="status">{v !== null && <>{v === a ? '맞았어요!' : '아쉬워요.'} {why}</>}</p>
      {v !== null && <button type="button" className={b.again} onClick={() => { setI((i + 1) % qs.length); setV(null); }}>다음 문제</button>}
    </Phone>
  );
}

function Ordering() {
  const right = ['씨앗 심기', '물 주기', '싹이 나기', '꽃이 피기'];
  const mixed = [right[2], right[0], right[3], right[1]];
  const [done, setDone] = useState<string[]>([]);
  const [bad, setBad] = useState<string | null>(null);
  const all = done.length === right.length;
  return (
    <Phone hint="먼저 하는 일부터 차례로 눌러 보세요">
      <div className={s.orders}>
        {mixed.map((t) => {
          const k = done.indexOf(t);
          return <button key={t} type="button" aria-pressed={k >= 0} disabled={k >= 0} className={k >= 0 ? s.right : bad === t ? s.wrong : undefined} onClick={() => { if (right[done.length] === t) { setDone([...done, t]); setBad(null); } else setBad(t); }}><i>{k >= 0 ? k + 1 : ''}</i>{t}</button>;
        })}
      </div>
      <p className={b.status} role="status">{all ? '순서를 다 맞혔어요!' : bad ? '그 전에 할 일이 있어요' : `${done.length + 1}번째는?`}</p>
      {all && <button type="button" className={b.again} onClick={() => setDone([])}>다시 하기</button>}
    </Phone>
  );
}

function Flashcard() {
  const cards = [['apple', '사과'], ['tree', '나무'], ['moon', '달']];
  const [i, setI] = useState(0);
  const [back, setBack] = useState(false);
  return (
    <Phone hint="카드를 눌러 뒤집어 보세요">
      <button type="button" className={s.flip} aria-label={back ? `뜻: ${cards[i][1]}` : `낱말: ${cards[i][0]}`} onClick={() => setBack(!back)}>
        <span key={i} className={`${s.flipIn} ${back ? s.flipBack : ''}`}><b lang="en">{cards[i][0]}</b><b>{cards[i][1]}</b></span>
      </button>
      <p className={b.status}>{i + 1} / {cards.length}</p>
      <button type="button" className={b.mainBtn} onClick={() => { setBack(false); setI((i + 1) % cards.length); }}>다음 카드</button>
    </Phone>
  );
}

/** 'ㄱ' 따라 쓰기: 길 위의 점을 지나가면 채워짐 */
const PATH = [...Array.from({ length: 9 }, (_, k) => [22 + k * 7, 26]), ...Array.from({ length: 8 }, (_, k) => [78, 33 + k * 7])];

/** 화면 좌표 → 그림 안 0~100 좌표 */
const at = (e: RPE) => {
  const r = e.currentTarget.getBoundingClientRect();
  return [((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100] as const;
};

function Tracing() {
  const [n, setN] = useState(0);
  const [lines, setLines] = useState<string[]>([]);
  const down = useRef(false);
  const done = n >= PATH.length;
  const move = (e: RPE, first = false) => {
    const [x, y] = at(e);
    setLines((v) => (first ? [...v, `M${x} ${y}`] : [...v.slice(0, -1), `${v[v.length - 1]} L${x} ${y}`]));
    // 빨리 그어도 되게, 손가락이 닿은 가장 먼 점까지 채움 (4칸 앞까지만)
    setN((v) => { let m = v; for (let k = v; k < Math.min(PATH.length, v + 4); k++) if (Math.hypot(PATH[k][0] - x, PATH[k][1] - y) < 13) m = k + 1; return m; });
  };
  return (
    <Phone hint="파란 점에서 시작해 흐린 글자를 따라 그어 보세요">
      <svg className={s.trace} viewBox="0 0 100 100" role="img" aria-label="흐린 글자 기역"
        onPointerDown={(e) => { if (done) return; down.current = true; e.currentTarget.setPointerCapture(e.pointerId); move(e, true); }}
        onPointerMove={(e) => down.current && !done && move(e)} onPointerUp={() => { down.current = false; }} onPointerCancel={() => { down.current = false; }}>
        <path d="M22 26 H78 V82" className={s.traceBg} />
        <path d="M22 26 H78 V82" className={s.traceDots} />
        {lines.map((d, k) => <path key={k} d={d} className={s.tracePen} />)}
        {!done && <circle cx={PATH[n][0]} cy={PATH[n][1]} r="4.5" className={s.traceDot} />}
      </svg>
      <p className={b.status} role="status">{done ? '참 잘했어요!' : `${Math.round((n / PATH.length) * 100)}%`}</p>
      <button type="button" className={b.again} onClick={() => { down.current = false; setN(0); setLines([]); }}>지우고 다시</button>
    </Phone>
  );
}

function Timer() {
  const FULL = 10;
  const [t, setT] = useState(FULL);
  const [run, setRun] = useState(false);
  useEffect(() => {
    if (!run) return;
    const id = setInterval(() => setT((v) => Math.max(0, v - 1)), 1000);
    return () => clearInterval(id);
  }, [run]);
  useEffect(() => { if (t === 0) setRun(false); }, [t]);
  return (
    <Phone hint="시작을 눌러 시간을 재 보세요">
      <div className={s.timer}>
        <svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="43" /><circle cx="50" cy="50" r="43" pathLength="100" strokeDasharray={`${(t / FULL) * 100} 100`} className={s.timerOn} /></svg>
        <b role="timer">{t}</b>
      </div>
      <div className={s.two}>
        <button type="button" className={b.mainBtn} onClick={() => { if (t === 0) setT(FULL); setRun(!run); }}>{run ? <><Pause />멈춤</> : <><Play />{t === 0 ? '다시' : '시작'}</>}</button>
        <button type="button" className={`${b.mainBtn} ${s.soft}`} aria-label="처음으로" onClick={() => { setRun(false); setT(FULL); }}><RotateCcw /></button>
      </div>
      <p className={`${b.status} ${s.min}`} role="status">{t === 0 && '시간이 다 됐어요!'}</p>
    </Phone>
  );
}

function Wheel() {
  const names = ['1모둠', '2모둠', '3모둠', '4모둠', '5모둠', '6모둠'];
  const [turn, setTurn] = useState(0);
  const [who, setWho] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const later = useLater();
  const spin = () => {
    const k = Math.floor(Math.random() * names.length);
    // k번 칸의 가운데가 위쪽 화살표에 오게
    const goal = 360 - (k * 60 + 30);
    setTurn((v) => v - (((v % 360) + 360) % 360) + 360 * 4 + goal);
    setWho(null);
    setBusy(true);
    later(() => { setWho(k); setBusy(false); }, calm() ? 0 : 2500);
  };
  return (
    <Phone hint="돌리기를 눌러 한 모둠을 뽑아 보세요">
      <div className={s.wheelWrap}>
        <div className={s.wheel} style={{ transform: `rotate(${turn}deg)` }}>{names.map((t, k) => <span key={t} style={{ transform: `rotate(${k * 60 + 30}deg)` }}>{k + 1}</span>)}</div>
        <i />
      </div>
      <p className={b.status} role="status">{busy ? '두근두근…' : who !== null ? `${names[who]} 당첨!` : '누가 될까요?'}</p>
      <button type="button" className={b.mainBtn} disabled={busy} onClick={spin}>돌리기</button>
    </Phone>
  );
}

const PIPS: Record<number, number[]> = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };

function Dice() {
  const [n, setN] = useState(1);
  const [pos, setPos] = useState(0);
  const [busy, setBusy] = useState(false);
  const later = useLater();
  const END = 11;
  const roll = () => {
    if (pos === END) { setPos(0); return; }
    const goal = 1 + Math.floor(Math.random() * 6);
    const finish = () => { setN(goal); setPos((p) => Math.min(END, p + goal)); setBusy(false); };
    if (calm()) { finish(); return; }
    setBusy(true);
    for (let k = 1; k <= 6; k++) later(() => setN((v) => (v % 6) + 1), k * 80);
    later(finish, 600);
  };
  return (
    <Phone hint="주사위를 굴려 말을 움직여 보세요">
      <div className={`${s.dice} ${busy ? s.diceRoll : ''}`} role="img" aria-label={`주사위 ${n}`}>{Array.from({ length: 9 }, (_, k) => <i key={k} className={PIPS[n].includes(k) ? s.pip : undefined} />)}</div>
      <div className={s.board}>{Array.from({ length: END + 1 }, (_, k) => <i key={k} className={k === pos ? s.here : k < pos ? s.past : undefined}>{k === END ? '끝' : ''}</i>)}</div>
      <button type="button" className={b.mainBtn} disabled={busy} onClick={roll}><Dices />{pos === END ? '도착! 다시 하기' : '굴리기'}</button>
    </Phone>
  );
}

function Xp() {
  const [xp, setXp] = useState(40);
  const lv = Math.floor(xp / 100) + 1;
  const now = xp % 100;
  return (
    <Phone hint="문제를 풀어 경험치를 모아 보세요">
      <p key={lv} className={`${b.big} ${lv > 1 ? s.levelUp : ''}`}>Lv.{lv}<small>{lv > 1 && now < 30 ? '레벨이 올랐어요!' : '새싹 탐험가'}</small></p>
      <div className={s.xp} role="progressbar" aria-label="경험치" aria-valuenow={now} aria-valuemin={0} aria-valuemax={100}><i key={lv} style={{ width: `${now}%` }} /></div>
      <p className={b.status}>{now} / 100</p>
      <button type="button" className={b.mainBtn} onClick={() => setXp(xp + 20)}>문제 풀기 +20</button>
    </Phone>
  );
}

function Drawing() {
  const ref = useRef<HTMLCanvasElement>(null);
  const last = useRef<readonly [number, number] | null>(null);
  const [w, setW] = useState(10);
  const draw = (e: RPE) => {
    const c = ref.current?.getContext('2d');
    if (!c || !last.current) return;
    const [x, y] = at(e);
    c.strokeStyle = '#0095FF';
    c.lineWidth = w;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(last.current[0] * 5, last.current[1] * 5);
    c.lineTo(x * 5, y * 5);
    c.stroke();
    last.current = [x, y];
  };
  return (
    <Phone hint="빈 곳에 자유롭게 그려 보세요">
      <canvas ref={ref} width={500} height={500} className={s.canvas} aria-label="그림 그리는 곳" onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); last.current = at(e); draw(e); }} onPointerMove={draw} onPointerUp={() => { last.current = null; }} onPointerCancel={() => { last.current = null; }} />
      <div className={s.pens}>
        {[[10, '얇은 펜'], [22, '보통 펜'], [40, '굵은 펜']].map(([v, t]) => <button key={v} type="button" aria-label={String(t)} aria-pressed={w === v} className={w === v ? s.penOn : undefined} onClick={() => setW(Number(v))}><i style={{ width: `${Number(v) / 36}em`, height: `${Number(v) / 36}em` }} /></button>)}
        <button type="button" aria-label="모두 지우기" onClick={() => ref.current?.getContext('2d')?.clearRect(0, 0, 500, 500)}><Trash2 /></button>
      </div>
    </Phone>
  );
}

function Coloring() {
  const colors = ['#0095FF', '#005FA3', '#8FD0FF', '#C9CCD3', '#FFFFFF'];
  const names = ['파랑', '진한 파랑', '하늘색', '회색', '하양'];
  const parts: [string, ReactNode][] = [
    ['지붕', <path key="r" d="M12 46 L50 14 L88 46Z" />], ['벽', <path key="w" d="M20 46 H80 V90 H20Z" />],
    ['문', <path key="d" d="M54 62 H70 V90 H54Z" />], ['창문', <path key="n" d="M29 57 H45 V72 H29Z" />],
  ];
  const [c, setC] = useState(0);
  const [fill, setFill] = useState<Record<string, number>>({});
  return (
    <Phone hint="색을 고르고 집을 눌러 칠해 보세요">
      <svg className={s.house} viewBox="0 0 100 100" role="group" aria-label="집 그림">
        {parts.map(([t, shape]) => <g key={t} role="button" tabIndex={0} aria-label={`${t}, ${names[fill[t] ?? 4]}`} fill={colors[fill[t] ?? 4]} onClick={() => setFill({ ...fill, [t]: c })} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setFill({ ...fill, [t]: c }); } }}>{shape}</g>)}
      </svg>
      <div className={s.paints} role="radiogroup" aria-label="색">{colors.map((x, k) => <button key={x} type="button" role="radio" aria-checked={c === k} aria-label={names[k]} className={c === k ? s.paintOn : undefined} style={{ background: x }} onClick={() => setC(k)} />)}</div>
      <button type="button" className={b.again} onClick={() => setFill({})}>모두 지우기</button>
    </Phone>
  );
}

export const TRY_LEARN: Record<string, () => ReactNode> = {
  'multiple-choice': MultipleChoice,
  'true-false': TrueFalse,
  ordering: Ordering,
  flashcard: Flashcard,
  tracing: Tracing,
  timer: Timer,
  'random-picker-spinner-wheel': Wheel,
  'dice-roll': Dice,
  'experience-points': Xp,
  'drawing-canvas': Drawing,
  coloring: Coloring,
};
