import { useState, type CSSProperties, type ReactNode } from 'react';
import { Phone } from './TryKit';
import base from './TryIt.module.css';
import s from './TryMore.module.css';

/**
 * 꾸밈 속성·글자: 손잡이를 밀면 값이 바뀌고, 상자·글자가 바로 달라짐.
 * 화면에는 px로 보여 주고, 그릴 때는 폰 크기에 맞춰 em으로 바꿈 (16px = 1em)
 */
type Prop = { q: string; css: string; min: number; max: number; step?: number; start: number; unit: string; view: (v: number) => ReactNode };
const em = (px: number) => `${px / 16}em`;
const box = (style: CSSProperties, children: ReactNode = '버튼') => <div className={s.propBox} style={style}>{children}</div>;

const PROPS: Record<string, Prop> = {
  padding: { q: '안쪽 여백', css: 'padding', min: 0, max: 32, start: 8, unit: 'px', view: (v) => <div className={s.padBox} style={{ padding: em(v) }}><span>글자</span></div> },
  gap: { q: '간격', css: 'gap', min: 0, max: 32, start: 8, unit: 'px', view: (v) => <div className={s.gapRow} style={{ gap: em(v) }}><i /><i /><i /></div> },
  'border-radius': { q: '모서리 둥글기', css: 'border-radius', min: 0, max: 40, start: 12, unit: 'px', view: (v) => box({ borderRadius: em(v) }) },
  border: { q: '테두리 두께', css: 'border', min: 0, max: 10, start: 2, unit: 'px', view: (v) => box({ background: 'var(--blue-soft)', color: 'var(--blue-deep)', border: `${em(v)} solid var(--blue)` }) },
  'drop-shadow': { q: '그림자 크기', css: 'box-shadow', min: 0, max: 40, start: 12, unit: 'px', view: (v) => box({ background: '#fff', color: 'var(--ink)', boxShadow: `0 ${em(v / 2)} ${em(v)} rgba(28, 28, 30, ${v ? 0.28 : 0})` }, '카드') },
  opacity: { q: '투명도', css: 'opacity', min: 0, max: 100, step: 5, start: 60, unit: '%', view: (v) => <div className={s.checker}>{box({ opacity: v / 100 })}</div> },
  blur: { q: '블러', css: 'blur', min: 0, max: 16, start: 3, unit: 'px', view: (v) => <div className={s.propText} style={{ filter: `blur(${em(v)})`, fontSize: '2em' }}>비밀</div> },
  'font-weight': { q: '글자 굵기', css: 'font-weight', min: 100, max: 900, step: 100, start: 400, unit: '', view: (v) => <div className={s.propText} style={{ fontWeight: v, fontSize: '2em' }}>가나다</div> },
  'font-size': { q: '글자 크기', css: 'font-size', min: 10, max: 56, start: 20, unit: 'px', view: (v) => <div className={s.propText} style={{ fontSize: em(v) }}>가나다</div> },
  'line-height': { q: '줄 간격', css: 'line-height', min: 10, max: 26, start: 15, unit: '', view: (v) => <p className={s.propPara} style={{ lineHeight: v / 10 }}>봄이 오면 꽃이 피고 새가 노래해요. 우리도 밖으로 나가요.</p> },
  'letter-spacing': { q: '자간', css: 'letter-spacing', min: -3, max: 16, start: 0, unit: 'px', view: (v) => <div className={s.propText} style={{ letterSpacing: em(v), fontSize: '1.3em' }}>글자 사이</div> },
};

function make(id: string) {
  const p = PROPS[id];
  return function PropTry() {
    const [v, setV] = useState(p.start);
    const shown = id === 'line-height' ? (v / 10).toFixed(1) : `${v}${p.unit}`;
    return (
      <Phone hint="손잡이를 밀어 값을 바꿔 보세요">
        <div className={s.propStage}>{p.view(v)}</div>
        <p className={base.q}>{p.q} <span className={s.propVal}>{shown}</span></p>
        <input className={base.range} type="range" min={p.min} max={p.max} step={p.step ?? 1} value={v} aria-label={p.q} aria-valuetext={shown} onChange={(e) => setV(+e.target.value)} style={{ ['--p' as string]: `${((v - p.min) / (p.max - p.min)) * 100}%` }} />
        <p className={s.css}>{p.css}</p>
      </Phone>
    );
  };
}

export const TRY_PROPS = Object.fromEntries(Object.keys(PROPS).map((id) => [id, make(id)]));
