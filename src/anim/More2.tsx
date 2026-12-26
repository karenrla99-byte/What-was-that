import { AlertCircle, ArrowRight, Bell, Bookmark, Check, ChevronDown, CircleCheck, Delete, Eye, Fingerprint, Heart, House, Info, KeyRound, Mail, MapPin, Mic, Moon, RotateCw, ScanFace, Search, Send, Smartphone, Star, Sun, TriangleAlert, WifiOff, X } from 'lucide-react';
import type { CSSProperties, ReactNode } from 'react';
import { EASINGS, type EasingId } from './easings';
import { B, Finger, Pic, T, Tap, win } from './kit';
import { Callout, Phone, Stage } from './Stage';
import s from './More2.module.css';

/** 2026-12에 정은이 고른 용어들의 애니메이션 */
type P = { playing: boolean };
const C = 28.8;
const dl = (sec: number): CSSProperties => ({ animationDelay: `${sec}s` });

const Ic = ({ x, y, size, c = 'var(--blue)', className = '', style, children }: { x: number; y: number; size: number; c?: string; className?: string; style?: CSSProperties; children: ReactNode }) => (
  <span className={`${s.ic} ${className}`} style={{ left: `${x}em`, top: `${y}em`, width: `${size}em`, height: `${size}em`, color: c, ...style }}>{children}</span>
);

/* ───────── 속도 곡선: 위는 일정한 속도, 아래는 이 곡선 ───────── */
function curve(id: EasingId, label: string) {
  return function Curve({ playing }: P) {
    return (
      <Stage playing={playing}>
        {[['일정한 속도', 'linear'], [label, EASINGS[id].fn]].map(([t, fn], i) => (
          <span key={t}>
            <T x={14} y={18 + i * 26} size={4.4} c={i ? 'blue' : 'sub'}>{t}</T>
            <B x={14} y={35 + i * 26} w={72} h={0.7} r={0} c="g" />
            <B x={14} y={25 + i * 26} w={9} h={9} r={2.4} c={i ? 'p' : 'c'} className={s.run} style={{ animationTimingFunction: fn }} />
          </span>
        ))}
        <Callout x={50} y={70}>{EASINGS[id].note}</Callout>
      </Stage>
    );
  };
}

/* ───────── 아이콘 움직임: 가운데 큰 아이콘 하나 ───────── */
function icon(note: string, body: ReactNode) {
  return function IconMotion({ playing }: P) {
    return <Stage playing={playing}>{body}<Callout x={50} y={74}>{note}</Callout></Stage>;
  };
}
const Big = ({ className = '', children, c }: { className?: string; children: ReactNode; c?: string }) => <Ic x={33} y={28} size={34} className={className} c={c}>{children}</Ic>;
const fill = 'currentColor';

const ICONS: Record<string, (p: P) => ReactNode> = {
  pop: icon('작았다가 톡 튀어나와요', <Big className={s.pop}><Heart fill={fill} /></Big>),
  fill: icon('속이 색으로 차올라요', <><Big><Star /></Big><Big className={s.fill}><Star fill={fill} /></Big></>),
  burst: icon('사방으로 팡 퍼져요', <><Ic x={38} y={33} size={24} className={s.burstC}><Star fill={fill} /></Ic>{Array.from({ length: 8 }, (_, i) => <span key={i} className={s.ray} style={{ rotate: `${i * 45}deg` }}><i /></span>)}</>),
  draw: icon('선이 펜으로 그리듯 나타나요', <><Big c="var(--gray-2)"><House /></Big><Big className={s.draw}><House /></Big></>),
  'fly-out': icon('휙 날아가며 사라져요', <Big className={s.flyOut}><Send /></Big>),
  spin: icon('제자리에서 한 바퀴 돌아요', <Big className={s.spin}><RotateCw /></Big>),
  flip: icon('휙 돌면 뒷면이 나와요', <span className={s.flip}><B x={0} y={0} w={34} h={42} r={5} c="s" className={s.face}><T x={17} y={16} size={9} align="center" c="blue">앞</T></B><B x={0} y={0} w={34} h={42} r={5} c="p" className={`${s.face} ${s.faceB}`}><T x={17} y={16} size={9} align="center" c="white">뒤</T></B></span>),
  'rotate-swap': icon('돌면서 다른 아이콘으로 바뀌어요', <><Big className={s.swapA}><Sun /></Big><Big className={s.swapB} c="var(--ink)"><Moon /></Big></>),
  nudge: icon('“이쪽이에요” 하고 움찔', <B x={22} y={34} w={56} h={22} r={11} c="p"><T x={11} y={7} size={8} c="white">다음</T><Ic x={36} y={5.5} size={11} c="#fff" className={s.nudge}><ArrowRight /></Ic></B>),
  'squash-and-stretch': icon('눌리면 납작, 뛰면 길쭉', <><B x={26} y={69} w={48} h={0.8} r={0} c="c" /><B x={40} y={49} w={20} h={20} r={10} c="p" className={s.squash} /></>),
  heartbeat: icon('쿵쿵, 두 번 뛰고 쉬어요', <Big className={s.beat}><Heart fill={fill} /></Big>),
  blink: icon('보였다 안 보였다 해요', <><B x={26} y={38} w={14} h={14} r={7} c="p" className={s.blink} /><T x={45} y={41} size={8}>녹음 중</T></>),
  slash: icon('빗금이 그어지면 꺼진 거예요', <><Big c="var(--ink)"><Mic /></Big><svg viewBox="0 0 100 100" className={s.svg}><path d="M35 30 L65 60" pathLength="100" className={s.slashW} /><path d="M35 30 L65 60" pathLength="100" className={s.slashL} /></svg></>),
  equalizer: icon('소리가 나는 중이에요', <>{[0, 1, 2, 3, 4].map((i) => <B key={i} x={27 + i * 10} y={26} w={6} h={38} r={3} c="p" className={s.eq} style={{ animationDelay: `${[-0.2, -0.7, -0.4, -0.9, -0.1][i]}s` }} />)}</>),
  'scroll-cue': icon('아래에 더 있어요', <><B x={18} y={14} w={64} h={34} r={4} c="s"><Pic /></B><Ic x={42} y={52} size={16} className={s.cue}><ChevronDown /></Ic></>),
  'drop-in': icon('위에서 툭 떨어져 앉아요', <><B x={38} y={62} w={24} h={4} r={2} c="c" className={s.shadow} /><Big className={s.drop}><MapPin fill="var(--blue-soft)" /></Big></>),
};

/* ───────── 움직임 · 글자 ───────── */
function RubberBanding({ playing }: P) {
  return (
    <Phone playing={playing} bare>
      <span className={s.rubber}>{[0, 1, 2].map((i) => <B key={i} x={5} y={8 + i * 17} w={47.6} h={13} r={3} c={i ? 'a' : 's'} className={s.rubRow} style={{ ['--i' as string]: i }} />)}</span>
      <Finger className={s.rubFinger} />
      <Callout x={C} y={67}>더 당기면 늘어났다 돌아와요</Callout>
    </Phone>
  );
}

function NumberRoll({ playing }: P) {
  return (
    <Stage playing={playing}>
      {['1', '2'].map((n, i) => <B key={n} x={23 + i * 18.5} y={30} w={16.5} h={26} r={4} c="w"><T x={7.6} y={5.6} size={15} align="center" weight={700}>{n}</T></B>)}
      <B x={60} y={30} w={16.5} h={26} r={4} c="w" style={{ overflow: 'hidden' }}><span className={s.roll}>{['4', '5', '6', '7'].map((n, i) => <T key={n} x={7.6} y={5.6 + i * 26} size={15} align="center" weight={700} c="blue">{n}</T>)}</span></B>
      <Callout x={50} y={60}>바뀐 자리만 굴러가요</Callout>
    </Stage>
  );
}

function Particle({ playing }: P) {
  // '가' 모양으로 모이는 점들
  const dots = [[30, 30], [36, 30], [42, 30], [42, 36], [41, 42], [38, 48], [34, 54], [29, 59], [58, 26], [58, 32], [58, 38], [58, 44], [58, 50], [58, 56], [58, 62], [64, 44], [70, 44]];
  return (
    <Stage playing={playing}>
      {dots.map(([x, y], i) => <B key={i} x={x} y={y} w={5} h={5} r={3} c="p" className={s.particle} style={{ ['--dx' as string]: `${((i * 37) % 70) - 35}em`, ['--dy' as string]: `${((i * 53) % 60) - 30}em` }} />)}
      <Callout x={50} y={74}>점들이 모여 글자가 돼요</Callout>
    </Stage>
  );
}

function SplitFlap({ playing }: P) {
  const flap = (t: string, half: 'top' | 'bot') => <span className={`${s.half} ${s[half]}`}><b><span>{t}</span></b></span>;
  return (
    <Stage playing={playing}>
      <span className={s.board}>
        <span className={s.flapBox}>{flap('D', 'top')}{flap('D', 'bot')}</span>
        <span className={s.flapBox}>{flap('-', 'top')}{flap('-', 'bot')}</span>
        <span className={s.flapBox}>
          {flap('2', 'top')}{flap('3', 'bot')}
          <span className={s.flapDown}>{flap('3', 'top')}</span>
          <span className={s.flapUp}>{flap('2', 'bot')}</span>
        </span>
      </span>
      <Callout x={50} y={66}>글자 판이 탁 넘어가요</Callout>
    </Stage>
  );
}

function ShinyText({ playing }: P) {
  return (
    <Stage playing={playing}>
      <span className={s.shiny}><span>반가워요</span></span>
      <Callout x={50} y={60}>빛줄기가 스쳐 지나가요</Callout>
    </Stage>
  );
}

/* ───────── 로딩 · 인디케이터 ───────── */
function Shimmer({ playing }: P) {
  return (
    <Phone playing={playing} bare>
      {[[5, 8, 47.6, 28, 4], [5, 42, 12, 12, 6], [21, 43, 30, 4, 2], [21, 50, 22, 4, 2], [5, 61, 47.6, 5, 2]].map(([x, y, w, h, r], i) => <B key={i} x={x} y={y} w={w} h={h} r={r} c="g" className={s.shim} style={{ ['--x' as string]: `${-x}em` }} />)}
      <Callout x={C} y={71}>빛이 스르르 흘러가요</Callout>
    </Phone>
  );
}

const Dots = ({ x, y, gap, size, c = 'k' }: { x: number; y: number; gap: number; size: number; c?: 'k' | 'p' }) => <>{[0, 1, 2].map((i) => <B key={i} x={x + i * gap} y={y} w={size} h={size} r={size / 2} c={c} className={s.dotJump} style={dl(i * 0.16)} />)}</>;

function TypingIndicator({ playing }: P) {
  return (
    <Phone playing={playing} bare>
      <B x={20.6} y={14} w={32} h={13} r={4} c="p"><T x={16} y={4} size={4.4} align="center" c="white">언제 만날까?</T></B>
      <B x={5} y={35} w={27} h={16} r={5} c="a" style={{ borderBottomLeftRadius: '0.8em' }}><Dots x={5} y={6.4} gap={6.4} size={4} /></B>
      <Callout x={C} y={55}>상대가 쓰는 중이에요</Callout>
    </Phone>
  );
}

function LoadingDots({ playing }: P) {
  return <Stage playing={playing}><Dots x={29} y={40} gap={16} size={10} c="p" /><Callout x={50} y={62}>점이 차례로 통통</Callout></Stage>;
}

function Indeterminate({ playing }: P) {
  return (
    <Stage playing={playing}>
      <B x={14} y={42} w={72} h={7} r={3.5} c="g" style={{ overflow: 'hidden' }}><B x={0} y={0} w={26} h={7} r={3.5} c="p" className={s.indet} /></B>
      <Callout x={50} y={54}>언제 끝날지 몰라도 하는 중</Callout>
    </Stage>
  );
}

function Indicator({ playing }: P) {
  return (
    <Stage playing={playing}>
      <T x={20} y={18} size={4.4} c="sub">몇 번째 장</T>
      {[0, 1, 2, 3].map((i) => <span key={i}><B x={54 + i * 8} y={18.4} w={4.4} h={4.4} r={3} c="g" /><B x={54 + i * 8} y={18.4} w={4.4} h={4.4} r={3} c="p" style={win(i, 4, 4)} /></span>)}
      <T x={20} y={36} size={4.4} c="sub">얼마나 됐나</T>
      <B x={54} y={36.6} w={28.4} h={4} r={2} c="g" style={{ overflow: 'hidden' }}><B x={0} y={0} w={28.4} h={4} r={2} c="p" className={s.grow} /></B>
      <T x={20} y={54} size={4.4} c="sub">몇 단계</T>
      <B x={56} y={56.4} w={24} h={1} r={0} c="g" />
      {[0, 1, 2].map((i) => <span key={i}><B x={54 + i * 11.4} y={54} w={5.8} h={5.8} r={3} c="c" /><B x={54 + i * 11.4} y={54} w={5.8} h={5.8} r={3} c="p" style={win(i, 3, 4)} /></span>)}
      <Callout x={50} y={68}>지금 상태를 알려 주는 표시</Callout>
    </Stage>
  );
}

/* ───────── 생김새 ───────── */
function SingleColumn({ playing }: P) {
  return (
    <Stage playing={playing}>
      <B x={20} y={10} w={60} h={74} r={4} c="w" />
      {[16, 10, 16, 10].map((h, i) => <B key={i} x={30} y={[15, 34, 47, 66][i]} w={40} h={h} r={2.4} c={i % 2 ? 'g' : 's'} className={s.stack} style={dl(i * 0.35)} />)}
      <Callout x={50} y={79}>위에서 아래로 한 줄</Callout>
    </Stage>
  );
}

function Gutter({ playing }: P) {
  return (
    <Stage playing={playing}>
      <span className={s.cols}>{[0, 1, 2].map((i) => <i key={i} />)}</span>
      <Callout x={50} y={74}>칸과 칸 사이의 빈칸</Callout>
    </Stage>
  );
}

function SectionSpacing({ playing }: P) {
  return (
    <Stage playing={playing}>
      <span className={s.sections}>
        {[0, 1].map((k) => <span key={k}><b /><span><i /><i /><i /></span></span>)}
      </span>
      <Callout x={50} y={82}>덩어리 사이를 넓게</Callout>
    </Stage>
  );
}

function ContainerWidth({ playing }: P) {
  return (
    <Stage playing={playing}>
      <span className={s.screen}><span><i /><i /><i /><i /></span></span>
      <Callout x={50} y={72}>화면이 넓어져도 여기까지만</Callout>
    </Stage>
  );
}

function SecondaryColor({ playing }: P) {
  return (
    <Stage playing={playing}>
      <B x={14} y={24} w={34} h={18} r={9} c="p"><T x={17} y={6} size={6} align="center" c="white">저장</T></B>
      <B x={52} y={24} w={34} h={18} r={9} c="s" className={s.glow}><T x={17} y={6} size={6} align="center" c="blue">취소</T></B>
      <T x={31} y={48} size={4.6} align="center" c="sub">주요색</T><T x={69} y={48} size={4.6} align="center" c="blue">세컨더리</T>
      <Callout x={69} y={56}>옆에서 도와주는 색</Callout>
    </Stage>
  );
}

function NeutralColor({ playing }: P) {
  return (
    <Stage playing={playing}>
      {['#fff', 'var(--gray-1)', 'var(--gray-3)', 'var(--gray-4)', 'var(--ink-sub)', 'var(--ink)'].map((c, i) => <B key={c} x={11 + i * 13.2} y={32} w={12} h={26} r={3} c="n" className={s.stack} style={{ background: c, boxShadow: '0 0 0 0.3em var(--gray-2)', ...dl(i * 0.2) }} />)}
      <Callout x={50} y={63}>바탕·글자·선에 쓰는 차분한 색</Callout>
    </Stage>
  );
}

function SemanticColor({ playing }: P) {
  const rows: [string, string, string, ReactNode][] = [['저장됐어요', '#1A9E5C', '#E6F6ED', <CircleCheck key="a" />], ['확인해 주세요', '#B7791F', '#FFF5DC', <TriangleAlert key="b" />], ['문제가 생겼어요', '#D93A3A', '#FDEAEA', <AlertCircle key="c" />], ['알려 드려요', '#0077CC', '#E5F4FF', <Info key="d" />]];
  return (
    <Stage playing={playing}>
      {rows.map(([t, c, bg, ic], i) => <B key={t} x={18} y={12 + i * 16} w={64} h={13} r={3.4} c="n" className={s.stack} style={{ background: bg, ...dl(i * 0.35) }}><Ic x={4} y={3} size={7} c={c}>{ic}</Ic><T x={15} y={3.8} size={5} style={{ color: c }}><span style={{ color: c }}>{t}</span></T></B>)}
      <Callout x={50} y={77}>뜻마다 정해 둔 색</Callout>
    </Stage>
  );
}

/* ───────── 버튼 · 담기 · 데이터 ───────── */
function reactBtn(ic: ReactNode, ic2: ReactNode, body: ReactNode, note: string) {
  return function ReactBtn({ playing }: P) {
    return (
      <Phone playing={playing} bare>
        <B x={5} y={8} w={47.6} h={38} r={4} c="n" style={{ overflow: 'hidden' }}><Pic /></B>
        <Ic x={6} y={51} size={12} c="var(--gray-4)">{ic}</Ic>
        <Ic x={6} y={51} size={12} className={s.on}>{ic2}</Ic>
        {body}
        <Tap x={12} y={57} at={0.3} d={4} />
        <Callout x={C} y={66}>{note}</Callout>
      </Phone>
    );
  };
}
const LikeButton = reactBtn(<Heart />, <Heart fill={fill} />, <><T x={22} y={54} size={6.4} className={s.before}>12</T><T x={22} y={54} size={6.4} c="blue" className={s.after}>13</T></>, '마음에 들면 톡');
const BookmarkBtn = reactBtn(<Bookmark />, <Bookmark fill={fill} />, <T x={22} y={54.6} size={5} c="blue" className={s.after}>저장했어요</T>, '나중에 다시 볼 것을 저장');

function Wishlist({ playing }: P) {
  return (
    <Phone playing={playing} bare>
      <T x={5} y={9} size={4.6} c="sub">찜 목록</T>
      <Ic x={43} y={6} size={9} c="var(--ink)"><Heart /></Ic><B x={48} y={4} w={6} h={6} r={3} c="p" className={s.after}><T x={3} y={0.9} size={3.8} align="center" c="white">1</T></B>
      {[0, 1].map((i) => <B key={i} x={5 + i * 24.8} y={22} w={22.8} h={34} r={3} c="a"><B x={2} y={2} w={18.8} h={18} r={2} c="s" /><B x={2} y={24} w={12} h={3} c="c" /><Ic x={13.6} y={3} size={6.6} c="var(--blue)"><Heart fill="#fff" /></Ic></B>)}
      <Ic x={18.6} y={25} size={6.6} className={s.wish}><Heart fill={fill} /></Ic>
      <Tap x={22} y={28} at={0.24} d={4} />
      <Callout x={C} y={61}>갖고 싶은 것을 모아 둬요</Callout>
    </Phone>
  );
}

function StickyBottom({ playing }: P) {
  return (
    <Phone playing={playing} bare>
      <span className={s.scrollUp}>{Array.from({ length: 8 }, (_, i) => <B key={i} x={5} y={8 + i * 15} w={47.6} h={11} r={3} c={i % 3 ? 'a' : 's'} />)}</span>
      <B x={0} y={66} w={57.6} h={22} r={0} c="n" style={{ background: '#fff', boxShadow: '0 -1em 3em rgba(0,0,0,0.08)' }}><B x={5} y={4} w={47.6} h={12} r={6} c="p"><T x={23.8} y={3.4} size={5} align="center" c="white">신청하기</T></B></B>
      <Callout x={C} y={67} dir="down">스크롤해도 늘 아래에 있어요</Callout>
    </Phone>
  );
}

function HorizontalScroll({ playing }: P) {
  return (
    <Phone playing={playing}>
      <span className={s.hscroll}>{[0, 1, 2, 3, 4].map((i) => <B key={i} x={6 + i * 22} y={28} w={19} h={26} r={3} c={i % 2 ? 'p' : 's'} />)}</span>
      <Finger className={s.hFinger} />
      <Callout x={C} y={62}>옆으로 자유롭게 밀어요</Callout>
    </Phone>
  );
}

function Sparkline({ playing }: P) {
  return (
    <Stage playing={playing}>
      <B x={20} y={20} w={60} h={44} r={5} c="w"><T x={5} y={5} size={4.6} c="sub">읽은 책</T><T x={5} y={13} size={10} weight={700}>24권</T></B>
      <svg viewBox="0 0 100 100" className={s.svg}><path d="M26 56 L33 51 L40 53 L47 46 L54 49 L62 41 L74 36" pathLength="100" className={s.spark} /></svg>
      <Callout x={50} y={67}>눈금 없이 흐름만 작게</Callout>
    </Stage>
  );
}

function StackedBar({ playing }: P) {
  return (
    <Stage playing={playing}>
      <B x={16} y={72} w={68} h={0.8} r={0} c="c" />
      {[[18, 14, 10], [24, 12, 16], [14, 20, 12]].map((v, i) => {
        let y = 72;
        return v.map((h, k) => { y -= h; return <B key={`${i}${k}`} x={24 + i * 20} y={y} w={12} h={h - 0.6} r={1} c={(['p', 's', 'c'] as const)[k]} className={s.rise} style={dl(k * 0.45)} />; });
      })}
      <Callout x={50} y={75}>조각을 쌓아 전체까지 한눈에</Callout>
    </Stage>
  );
}

/* ───────── 입력 폼 (한 쌍씩) ───────── */
const Field = ({ y, children, w = 45.6 }: { y: number; children?: ReactNode; w?: number }) => <B x={6} y={y} w={w} h={13} r={3} c="w">{children}</B>;

function TextInput({ playing }: P) {
  return (
    <Phone playing={playing} bare>
      <T x={6} y={18} size={5}>이름</T>
      <Field y={26}><span className={s.write}><T x={3} y={3.2} size={5.2}>김토끼</T></span></Field>
      <Callout x={C} y={43}>짧은 글을 한 줄만</Callout>
    </Phone>
  );
}
function PasswordInput({ playing }: P) {
  return (
    <Phone playing={playing} bare>
      <T x={6} y={18} size={5}>비밀번호</T>
      <Field y={26}>{[0, 1, 2, 3, 4, 5].map((i) => <B key={i} x={4 + i * 5} y={4.4} w={3} h={3} r={2} c="d" className={s.pwDot} style={dl(i * 0.25)} />)}<Ic x={36} y={2.6} size={6.6} c="var(--gray-4)"><Eye /></Ic></Field>
      <Callout x={C} y={43}>쓴 글자를 점으로 가려요</Callout>
    </Phone>
  );
}
function ClearButton({ playing }: P) {
  return (
    <Phone playing={playing}>
      <Field y={28}><span className={s.cleared}><T x={3} y={3.2} size={5.2}>공룡 화석</T><B x={36} y={2.8} w={6.4} h={6.4} r={4} c="k"><Ic x={1.2} y={1.2} size={4} c="#fff"><X strokeWidth={4} /></Ic></B></span></Field>
      <Tap x={45.6} y={34.6} at={0.45} d={4} />
      <Callout x={C} y={45}>한 번에 싹 비워요</Callout>
    </Phone>
  );
}
function MaxLength({ playing }: P) {
  return (
    <Phone playing={playing} bare>
      <T x={6} y={16} size={5}>별명 (5자까지)</T>
      <Field y={25}>{[...'꼬마공룡이'].map((c, i) => <T key={i} x={3.4 + i * 6} y={3.2} size={5.4}><span className={s.pwDot} style={{ display: 'inline-block', ...dl(i * 0.3) }}>{c}</span></T>)}</Field>
      <span className={s.stop}><T x={51} y={41} size={5} align="right" c="blue" weight={700}>5/5 가득!</T></span>
      <Callout x={C} y={51}>넘으면 더 안 써져요</Callout>
    </Phone>
  );
}
function NumericKeypad({ playing }: P) {
  return (
    <Phone playing={playing} bare>
      <B x={0} y={24} w={57.6} h={64} r={0} c="a" />
      {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'x'].map((k, i) => k && <B key={k} x={4 + (i % 3) * 17} y={32 + Math.floor(i / 3) * 12.4} w={15.6} h={10.6} r={2} c="w" style={{ border: 0 }}>{[1, 7, 10].includes(i) && <B x={0} y={0} w={15.6} h={10.6} r={2} c="s" style={win([1, 7, 10].indexOf(i), 3, 2.7)} />}{k === 'x' ? <Ic x={5} y={2.6} size={5.6} c="var(--ink)"><Delete /></Ic> : <T x={7.8} y={2.4} size={5.6} align="center">{k}</T>}</B>)}
      <B x={6} y={7} w={45.6} h={12} r={3} c="w"><T x={3} y={2.8} size={5}>010-</T></B>
      <Callout x={C} y={19.5}>숫자만 큼직하게</Callout>
    </Phone>
  );
}
function OnScreenKeyboard({ playing }: P) {
  return (
    <Phone playing={playing} bare>
      <B x={6} y={14} w={45.6} h={12} r={3} c="w" style={{ borderColor: 'var(--blue)' }} />
      <span className={s.keyboard}>
        <B x={0} y={0} w={57.6} h={46} r={0} c="g" />
        {['ㅂㅈㄷㄱㅅㅛㅕㅑ', 'ㅁㄴㅇㄹㅎㅗㅓ', 'ㅋㅌㅊㅍㅠㅜ'].map((r, k) => [...r].map((c, i) => <B key={c} x={3 + k * 3.2 + i * 6.5} y={4 + k * 10} w={5.6} h={8.4} r={1.2} c="w" style={{ border: 0 }}><T x={2.8} y={2} size={3.8} align="center">{c}</T></B>))}
        <B x={14} y={34} w={30} h={8} r={1.4} c="w" style={{ border: 0 }} />
      </span>
      <Tap x={26} y={20} at={0.12} d={4} />
      <Callout x={C} y={28}>아래에서 자판이 올라와요</Callout>
    </Phone>
  );
}
function OptionalField({ playing }: P) {
  return (
    <Phone playing={playing} bare>
      <T x={6} y={11} size={5}>이름 <span style={{ color: 'var(--blue)' }}>*</span></T><Field y={18} />
      <T x={6} y={39} size={5}>메모</T><T x={18} y={39.4} size={4.4} c="blue" className={s.pulse}>(선택)</T><Field y={46}><T x={3} y={3.6} size={4.4} c="sub" weight={400}>비워 둬도 돼요</T></Field>
      <Callout x={C} y={62}>안 써도 되는 칸이에요</Callout>
    </Phone>
  );
}
function SearchSuggestions({ playing }: P) {
  return (
    <Phone playing={playing} bare>
      <Field y={9}><Ic x={3} y={3} size={6} c="var(--gray-4)"><Search /></Ic><T x={12} y={3.4} size={5}>공룡</T></Field>
      <T x={6} y={28} size={4.2} c="sub">이런 건 어때요?</T>
      {[['화석', 6, 36, 17], ['뼈 박물관', 25, 36, 27], ['티라노사우루스', 6, 50, 38]].map(([t, x, y, w], i) => <B key={t} x={+x} y={+y} w={+w} h={11} r={5.5} c="s" className={s.stack} style={dl(0.4 + i * 0.3)}><T x={+w / 2} y={3.2} size={4.4} align="center" c="blue">{t}</T></B>)}
      <Callout x={C} y={64}>관련 있는 다른 말을 권해요</Callout>
    </Phone>
  );
}

/* ───────── 알림 · 손동작 ───────── */
function Alert({ playing }: P) {
  return (
    <Phone playing={playing}>
      <B x={0} y={0} w={57.6} h={88} r={0} c="n" style={{ background: 'rgba(28,28,30,0.35)' }} />
      <B x={6} y={22} w={45.6} h={40} r={5} c="n" className={s.alert} style={{ background: '#fff' }}>
        <Ic x={18.8} y={4} size={8}><WifiOff /></Ic><T x={22.8} y={15} size={4.6} align="center">연결이 끊겼어요</T>
        <B x={5} y={25} w={35.6} h={10.6} r={5.3} c="p"><T x={17.8} y={3} size={4.6} align="center" c="white">확인</T></B>
      </B>
      <Callout x={C} y={65}>버튼은 ‘확인’ 하나뿐</Callout>
    </Phone>
  );
}
function DotBadge({ playing }: P) {
  return (
    <Stage playing={playing}>
      <Big c="var(--ink)"><Bell /></Big><B x={56} y={27} w={11} h={11} r={5.5} c="p" className={s.pop} style={{ boxShadow: '0 0 0 1.4em var(--glass-bg-strong)' }} />
      <Callout x={61.5} y={24} dir="down">숫자 없이 점만</Callout>
    </Stage>
  );
}
function LiveBadge({ playing }: P) {
  return (
    <Stage playing={playing}>
      <B x={16} y={18} w={68} h={46} r={5} c="n" style={{ overflow: 'hidden' }}><Pic /></B>
      <B x={20} y={22} w={29} h={12} r={6} c="p"><B x={4.4} y={4} w={4} h={4} r={2} c="n" className={s.blink} style={{ background: '#fff' }} /><T x={11} y={3.2} size={5.4} c="white" weight={700}>LIVE</T></B>
      <Callout x={36} y={36}>지금 하고 있어요</Callout>
    </Stage>
  );
}
function DoubleTapLike({ playing }: P) {
  return (
    <Phone playing={playing} bare>
      <B x={5} y={10} w={47.6} h={48} r={4} c="n" style={{ overflow: 'hidden' }}><Pic /></B>
      <Ic x={16.8} y={22} size={24} c="#fff" className={s.heart}><Heart fill={fill} /></Ic>
      <Tap x={C} y={35} at={0.18} d={3.6} /><Tap x={C} y={35} at={0.27} d={3.6} />
      <Callout x={C} y={62}>빠르게 두 번 톡톡</Callout>
    </Phone>
  );
}

/* ───────── 로그인 방법 ───────── */
function scan(ic: ReactNode, note: string) {
  return function Scan({ playing }: P) {
    return (
      <Phone playing={playing} bare>
        <Ic x={14.8} y={14} size={28} c="var(--gray-3)">{ic}</Ic>
        <Ic x={14.8} y={14} size={28} className={s.scan}>{ic}</Ic>
        <T x={C} y={49} size={5} align="center" c="sub" className={s.before}>확인하는 중</T>
        <T x={C} y={49} size={5} align="center" c="blue" className={s.after}>열렸어요!</T>
        <Callout x={C} y={57}>{note}</Callout>
      </Phone>
    );
  };
}
function MagicLink({ playing }: P) {
  return (
    <Phone playing={playing} bare>
      <B x={5} y={13} w={47.6} h={42} r={4} c="w" className={s.mail}><Ic x={18} y={3} size={10}><Mail /></Ic><T x={23} y={15} size={4.4} align="center">로그인 링크가 왔어요</T><B x={6} y={25} w={34.6} h={11} r={5.5} c="p"><T x={17.3} y={3} size={4.6} align="center" c="white">들어가기</T></B></B>
      <Tap x={C} y={44} at={0.45} d={4} />
      <Callout x={C} y={59}>메일 속 링크만 누르면 끝</Callout>
    </Phone>
  );
}
function Passkey({ playing }: P) {
  return (
    <Stage playing={playing}>
      <Ic x={12} y={26} size={30} c="var(--ink)"><Smartphone strokeWidth={1.4} /></Ic><Ic x={21} y={34} size={12}><Fingerprint /></Ic>
      <Ic x={38} y={35} size={12} className={s.key2}><KeyRound /></Ic>
      <B x={66} y={26} w={24} h={30} r={4} c="w"><Ic x={6} y={8} size={11} className={s.after}><Check strokeWidth={3.5} /></Ic></B>
      <Callout x={50} y={64}>휴대폰 잠금 풀기로 로그인</Callout>
    </Stage>
  );
}
function PinCode({ playing }: P) {
  return (
    <Phone playing={playing} bare>
      {[0, 1, 2, 3].map((i) => <span key={i}><B x={14.4 + i * 8} y={12} w={4.8} h={4.8} r={3} c="g" /><B x={14.4 + i * 8} y={12} w={4.8} h={4.8} r={3} c="p" className={s.pwDot} style={dl(i * 0.45)} /></span>)}
      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n, i) => <B key={n} x={8 + (i % 3) * 15} y={25 + Math.floor(i / 3) * 14} w={11.6} h={11.6} r={6} c="a"><T x={5.8} y={3} size={5.4} align="center">{n}</T></B>)}
      <Callout x={C} y={69}>짧은 숫자로 빠르게</Callout>
    </Phone>
  );
}
function QrLogin({ playing }: P) {
  const on = [0, 1, 2, 4, 6, 8, 10, 12, 13, 14, 16, 19, 20, 22, 24];
  return (
    <Stage playing={playing}>
      <B x={10} y={18} w={50} h={42} r={4} c="w">{Array.from({ length: 25 }, (_, i) => <B key={i} x={11 + (i % 5) * 5.4} y={7 + Math.floor(i / 5) * 5.4} w={5} h={5} r={0.6} c={on.includes(i) ? 'd' : 'n'} />)}</B>
      <B x={31} y={60} w={8} h={6} r={0} c="g" /><B x={22} y={65} w={26} h={2.4} c="g" />
      <span className={s.phoneIn}><Smartphone fill="#fff" /></span>
      <B x={20} y={24} w={30} h={1.2} r={0.6} c="p" className={s.beam} />
      <Callout x={50} y={73}>휴대폰으로 찍으면 들어가요</Callout>
    </Stage>
  );
}
function RememberMe({ playing }: P) {
  return (
    <Phone playing={playing} bare>
      <Field y={10}><B x={3} y={4} w={18} h={3.6} c="g" /></Field><Field y={27}><B x={3} y={4} w={14} h={3.6} c="g" /></Field>
      <B x={6} y={46} w={8} h={8} r={2} c="w" /><B x={6} y={46} w={8} h={8} r={2} c="p" className={s.on}><Ic x={1.4} y={1.4} size={5.2} c="#fff"><Check strokeWidth={4} /></Ic></B>
      <T x={17} y={47.4} size={5}>로그인 유지</T>
      <Tap x={10} y={50} at={0.3} d={4} />
      <Callout x={C} y={58}>다음에 다시 안 해도 돼요</Callout>
    </Phone>
  );
}

export const MORE2: Record<string, (p: P) => ReactNode> = {
  ...ICONS,
  overshoot: curve('overshoot', '오버슈트'), expo: curve('expo', '익스포 아웃'), anticipation: curve('anticipation', '안티시페이션'), elastic: curve('elastic', '엘라스틱'), steps: curve('steps', '스텝'),
  'rubber-banding': RubberBanding, 'number-roll': NumberRoll, particle: Particle, 'split-flap': SplitFlap, 'shiny-text': ShinyText,
  shimmer: Shimmer, 'typing-indicator': TypingIndicator, 'loading-dots': LoadingDots, 'indeterminate-progress': Indeterminate, indicator: Indicator,
  'single-column-layout': SingleColumn, gutter: Gutter, 'section-spacing': SectionSpacing, 'container-width': ContainerWidth, 'secondary-color': SecondaryColor, 'neutral-color': NeutralColor, 'semantic-color': SemanticColor,
  'like-button': LikeButton, bookmark: BookmarkBtn, 'wishlist-button': Wishlist, 'sticky-bottom-button': StickyBottom, 'horizontal-scroll': HorizontalScroll, sparkline: Sparkline, 'stacked-bar-chart': StackedBar,
  'text-input': TextInput, 'password-input': PasswordInput, 'clear-button': ClearButton, 'max-length': MaxLength, 'numeric-keypad': NumericKeypad, 'on-screen-keyboard': OnScreenKeyboard, 'optional-field': OptionalField, 'search-suggestions': SearchSuggestions,
  alert: Alert, 'dot-badge': DotBadge, 'live-badge': LiveBadge, 'double-tap-to-like': DoubleTapLike,
  'magic-link': MagicLink, passkey: Passkey, 'face-recognition': scan(<ScanFace />, '카메라가 얼굴을 알아봐요'), 'fingerprint-recognition': scan(<Fingerprint />, '손가락을 대면 열려요'), 'pin-code': PinCode, 'qr-code-login': QrLogin, 'remember-me': RememberMe,
};
