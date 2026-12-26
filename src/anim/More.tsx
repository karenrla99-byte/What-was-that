import { Bell, Bot, Brush, Check, ChevronDown, Clock, Cloud, CloudOff, Database, FileText, FolderGit2, Heart, Hourglass, KeyRound, Laptop, Mic, RotateCcw, ScrollText, Search, Send, Server, Shield, Star, Store, Volume2, Zap } from 'lucide-react';
import type { CSSProperties, ReactNode } from 'react';
import { Flow, Tag, Win } from './BuildKit';
import { B, Finger, T, Tap, win } from './kit';
import { Callout, Phone, Stage } from './Stage';
import s from './More.module.css';

/** 나중에 더한 용어들의 애니메이션 (여러 묶음) */
type P = { playing: boolean };
const C = 28.8;

/** 정해진 자리의 아이콘 (단위 em) */
const Ic = ({ x, y, size, c = 'var(--blue)', className = '', children }: { x: number; y: number; size: number; c?: string; className?: string; children: ReactNode }) => (
  <span className={`${s.ic} ${className}`} style={{ left: `${x}em`, top: `${y}em`, width: `${size}em`, height: `${size}em`, color: c }}>{children}</span>
);
/** 차례로 나타나기: i번째가 d초 중 (at + i*step)% 쯤에 나타남 */
const pop = (i: number, d = 4, gap = 0.45): CSSProperties => ({ animationDuration: `${d}s`, animationDelay: `${i * gap}s` });

/* ───────── 부품 ───────── */

export function OtpInput({ playing }: P) {
  return (
    <Phone playing={playing}>
      {['2', '5', '8', '0'].map((n, i) => (
        <span key={n}>
          <B x={5} y={30} w={10.4} h={14} r={2.6} c="w" style={{ marginLeft: `${i * 12.4}em` }} />
          <B x={5} y={30} w={10.4} h={14} r={2.6} c="n" className={s.pop} style={{ marginLeft: `${i * 12.4}em`, border: '0.7em solid var(--blue)', ...pop(i) }}><T x={4.6} y={2.4} size={7.6} align="center" weight={700}>{n}</T></B>
        </span>
      ))}
      <Callout x={C} y={47}>한 칸에 숫자 하나씩</Callout>
    </Phone>
  );
}

export function CharacterCounter({ playing }: P) {
  return (
    <Phone playing={playing}>
      <B x={5} y={27} w={47.6} h={25} r={3} c="w">
        <span className={s.typing}><T x={3} y={4} size={4.6}>오늘 재미있었어요</T></span>
      </B>
      {['3/10', '6/10', '9/10'].map((t, i) => <T key={t} x={52} y={55} size={5.4} align="right" c="blue" weight={700} style={win(i, 3, 3.6)}>{t}</T>)}
      <Callout x={43} y={61}>몇 글자 썼는지 보여요</Callout>
    </Phone>
  );
}

export function VoiceInput({ playing }: P) {
  return (
    <Phone playing={playing} bare>
      <B x={5} y={10} w={47.6} h={20} r={3} c="w"><span className={s.typing}><T x={3} y={6} size={5.6}>안녕하세요</T></span></B>
      <span className={s.ring} style={{ left: '28.8em', top: '55em' }} />
      <B x={19.8} y={46} w={18} h={18} r={9} c="p"><Ic x={5} y={5} size={8} c="#fff"><Mic /></Ic></B>
      <Callout x={C} y={67}>말하면 글자로 바뀌어요</Callout>
    </Phone>
  );
}

export function SplitButton({ playing }: P) {
  return (
    <Phone playing={playing}>
      <B x={6} y={30} w={33} h={13} r={0} c="p" style={{ borderRadius: '6em 0 0 6em' }}><T x={17} y={3.8} size={5.2} align="center" c="white">저장</T></B>
      <B x={40} y={30} w={12} h={13} r={0} c="p" style={{ borderRadius: '0 6em 6em 0' }}><Ic x={2.6} y={3.4} size={6} c="#fff"><ChevronDown /></Ic></B>
      <B x={14} y={46} w={38} h={24} r={3} c="w" className={s.menu}><T x={3} y={3.6} size={4.4}>그림으로 저장</T><T x={3} y={13.4} size={4.4}>인쇄하기</T></B>
      <Tap x={46} y={36.5} at={0.12} d={4} />
      <Callout x={C} y={72}>화살표로 다른 방법 고르기</Callout>
    </Phone>
  );
}

export function TableOfContents({ playing }: P) {
  return (
    <Stage playing={playing}>
      <Win x={8} y={14} w={84} h={68} kind="browser">
        {[0, 1, 2].map((i) => (
          <span key={i}>
            <B x={5} y={7 + i * 11} w={22} h={7} r={2} c="s" style={win(i, 3, 4.5)} />
            <B x={8} y={9 + i * 11} w={[14, 11, 16][i]} h={3} c="k" />
          </span>
        ))}
        <span className={s.tocPage}>
          {[0, 1, 2].map((i) => <span key={i}><B x={0} y={7 + i * 40} w={24} h={5} c="p" />{[0, 1, 2].map((k) => <B key={k} x={0} y={17 + i * 40 + k * 7} w={[42, 38, 30][k]} h={3} c="g" />)}</span>)}
        </span>
      </Win>
      <Callout x={31} y={58}>누르면 그 제목으로 가요</Callout>
    </Stage>
  );
}

export function ChatBubble({ playing }: P) {
  return (
    <Phone playing={playing} bare>
      {[['a', 5, 32, '뭐 하고 있어?'], ['p', 22.6, 30, '책 읽고 있어'], ['a', 5, 26, '나도 볼래!']].map(([c, x, w, t], i) => (
        <B key={i} x={+x} y={12 + i * 18} w={+w} h={13} r={4} c={c as 'a'} className={s.pop} style={{ [c === 'p' ? 'borderBottomRightRadius' : 'borderBottomLeftRadius']: '0.8em', ...pop(i, 4, 0.7) }}>
          <T x={+w / 2} y={4} size={4.4} align="center" c={c === 'p' ? 'white' : 'ink'}>{t}</T>
        </B>
      ))}
      <Callout x={C} y={65}>내 말은 오른쪽, 상대는 왼쪽</Callout>
    </Phone>
  );
}

export function TextToSpeech({ playing }: P) {
  return (
    <Stage playing={playing}>
      <B x={41} y={14} w={18} h={18} r={9} c="p"><Ic x={4.6} y={4.6} size={8.8} c="#fff"><Volume2 /></Ic></B>
      <B x={10} y={42} w={80} h={26} r={5} c="w" />
      {['봄이', '오면', '꽃이', '펴요'].map((t, i) => (
        <span key={t}>
          <B x={14 + i * 18.4} y={48} w={16.6} h={13} r={3} c="s" style={win(i, 4, 4)} />
          <T x={22.3 + i * 18.4} y={51} size={6.4} align="center">{t}</T>
        </span>
      ))}
      <Callout x={50} y={71}>읽는 낱말이 파랗게 켜져요</Callout>
    </Stage>
  );
}

export function Gauge({ playing }: P) {
  return (
    <Stage playing={playing}>
      <svg viewBox="0 0 100 100" className={s.svg}>
        <path d="M16 64 A34 34 0 0 1 84 64" className={s.gaugeBg} />
        <path d="M16 64 A34 34 0 0 1 84 64" pathLength="100" className={s.gaugeOn} />
        <path d="M50 64 L24 64" className={s.needle} />
        <circle cx="50" cy="64" r="4.5" fill="var(--ink)" />
      </svg>
      <T x={16} y={72} size={4.6} align="center" c="sub">조용</T>
      <T x={84} y={72} size={4.6} align="center" c="sub">시끌</T>
      <Callout x={50} y={78}>바늘로 지금 정도를 보여요</Callout>
    </Stage>
  );
}

export function NotificationCenter({ playing }: P) {
  return (
    <Phone playing={playing} bare>
      <Ic x={43} y={7} size={9} c="var(--ink)" className={s.ringBell}><Bell /></Ic>
      <B x={49.4} y={6} w={4.4} h={4.4} r={3} c="p" />
      <B x={5} y={21} w={47.6} h={50} r={4} c="w" className={s.menu}>
        {[0, 1, 2].map((i) => (
          <span key={i}>
            <B x={4} y={5 + i * 14.5} w={9} h={9} r={5} c="s" />
            <B x={16} y={5.6 + i * 14.5} w={20} h={3} c="k" /><B x={16} y={10.6 + i * 14.5} w={[24, 18, 22][i]} h={2.6} c="g" />
            {i < 2 && <B x={41} y={8 + i * 14.5} w={3} h={3} r={2} c="p" />}
          </span>
        ))}
      </B>
      <Tap x={47.5} y={11.5} at={0.12} d={4} />
      <Callout x={C} y={73}>지난 알림을 모아 봐요</Callout>
    </Phone>
  );
}

/* ───────── 움직임 ───────── */

export function Morphing({ playing }: P) {
  return (
    <Stage playing={playing}>
      <span className={s.morph} />
      <Callout x={50} y={76}>모양이 스르르 바뀌어요</Callout>
    </Stage>
  );
}

/* ───────── 학습·게임 ───────── */

export function Tracing({ playing }: P) {
  return (
    <Stage playing={playing}>
      <svg viewBox="0 0 100 100" className={s.svg}>
        <path d="M26 26 H72 V76" className={s.trBg} />
        <path d="M26 26 H72 V76" pathLength="100" className={s.trOn} />
      </svg>
      <Finger className={s.trFinger} />
      <Callout x={46} y={34}>흐린 글자를 따라 그어요</Callout>
    </Stage>
  );
}

export function ListenAndChoose({ playing }: P) {
  const pics = [<Star key="s" />, <Heart key="h" />, <Cloud key="c" />, <Zap key="z" />];
  return (
    <Phone playing={playing} bare>
      <span className={s.ring} style={{ left: '28.8em', top: '16em' }} />
      <B x={20.8} y={8} w={16} h={16} r={8} c="p"><Ic x={4} y={4} size={8} c="#fff"><Volume2 /></Ic></B>
      <T x={C} y={27.4} size={4.4} align="center" c="sub">“구름”</T>
      {pics.map((p, i) => (
        <B key={i} x={5 + (i % 2) * 24.6} y={35 + Math.floor(i / 2) * 19} w={22.6} h={16.6} r={3} c="w" className={i === 2 ? s.choose : undefined}>
          <Ic x={6} y={3} size={9} c={i === 2 ? 'var(--blue)' : 'var(--gray-4)'}>{p}</Ic>
        </B>
      ))}
      <Tap x={16} y={62} at={0.36} d={4} />
      <Callout x={C} y={73}>듣고 맞는 그림 고르기</Callout>
    </Phone>
  );
}

export function Streak({ playing }: P) {
  return (
    <Stage playing={playing}>
      {[3, 4, 5].map((n, i) => <T key={n} x={50} y={18} size={13} align="center" c="blue" weight={800} style={win(i, 3, 4.2)}>{n}일 연속</T>)}
      {['월', '화', '수', '목', '금', '토', '일'].map((d, i) => (
        <span key={d}>
          <T x={13.4 + i * 12.2} y={44} size={4.4} align="center" c="sub">{d}</T>
          <B x={8.4 + i * 12.2} y={52} w={10} h={10} r={5} c={i < 3 ? 'p' : 'g'}>{i < 3 && <Ic x={2} y={2} size={6} c="#fff"><Check strokeWidth={4} /></Ic>}</B>
          {(i === 3 || i === 4) && <B x={8.4 + i * 12.2} y={52} w={10} h={10} r={5} c="p" className={i === 3 ? s.day4 : s.day5}><Ic x={2} y={2} size={6} c="#fff"><Check strokeWidth={4} /></Ic></B>}
        </span>
      ))}
      <Callout x={50} y={67}>빠지지 않은 날을 세어요</Callout>
    </Stage>
  );
}

export function ExperiencePoints({ playing }: P) {
  return (
    <Stage playing={playing}>
      <T x={50} y={26} size={14} align="center" weight={800} style={win(0, 2, 4)}>Lv.1</T>
      <T x={50} y={26} size={14} align="center" c="blue" weight={800} style={win(1, 2, 4)}>Lv.2</T>
      <B x={14} y={50} w={72} h={10} r={5} c="g" style={{ overflow: 'hidden' }}><B x={0} y={0} w={72} h={10} r={5} c="p" className={s.xp} /></B>
      <Callout x={50} y={64}>다 차면 레벨이 올라요</Callout>
    </Stage>
  );
}

/* ───────── 만들고 배포하기 ───────── */

export function Webhook({ playing }: P) {
  return (
    <Stage playing={playing}>
      <Flow nodes={[{ x: 22, y: 46, icon: <Store />, label: '다른 서비스' }, { x: 78, y: 46, icon: <Laptop />, label: '내 앱' }]} token={<Bell />} d={3.6} />
      <Tag x={50} y={24} kind="soft">새 답변이 왔어요!</Tag>
      <Callout x={50} y={72}>묻지 않아도 먼저 알려 줘요</Callout>
    </Stage>
  );
}

export function ServerlessFunction({ playing }: P) {
  return (
    <Stage playing={playing}>
      <Flow nodes={[{ x: 18, y: 46, icon: <Laptop />, label: '화면' }, { x: 50, y: 46, icon: <Zap />, label: '함수', sq: true, size: 22 }, { x: 82, y: 46, icon: <Bot />, label: 'AI' }]} path={[0, 1, 2]} token={<Send />} d={4.4} />
      <Tag x={50} y={20} kind="gray" style={win(0, 2, 4.4)}>부르면 일해요</Tag>
      <Tag x={50} y={20} kind="gray" style={win(1, 2, 4.4)}>끝나면 쉬어요</Tag>
      <Callout x={50} y={72}>필요할 때만 잠깐 켜져요</Callout>
    </Stage>
  );
}

export function RateLimiting({ playing }: P) {
  return (
    <Stage playing={playing}>
      <B x={56} y={18} w={3} h={52} r={1.5} c="c" />
      <Ic x={49.5} y={36} size={16} className={s.shield}><Shield fill="#fff" /></Ic>
      <Ic x={74} y={35} size={18} c="var(--gray-4)"><Server /></Ic>
      {[0, 1, 2, 3, 4].map((i) => <B key={i} x={10} y={24 + i * 9.4} w={6} h={6} r={3} c={i < 3 ? 'p' : 'k'} className={i < 3 ? s.pass : s.blocked} style={{ animationDelay: `${i * 0.3}s` }} />)}
      <T x={82} y={56} size={4.4} align="center" c="sub">1분에 3번</T>
      <Callout x={50} y={74}>너무 많이 오면 막아요</Callout>
    </Stage>
  );
}

export function Gitignore({ playing }: P) {
  return (
    <Stage playing={playing}>
      <T x={26} y={14} size={4.6} align="center" c="sub">내 컴퓨터</T>
      <T x={78} y={26} size={4.6} align="center" c="sub">깃허브</T>
      <Ic x={68} y={34} size={20} c="var(--ink)"><FolderGit2 /></Ic>
      {['index.html', 'style.css', '.env'].map((t, i) => (
        <B key={t} x={8} y={22 + i * 17} w={36} h={13} r={3} c={i === 2 ? 'a' : 's'} className={i === 2 ? s.stay : s.fly} style={{ animationDelay: `${i * 0.35}s` }}>
          <Ic x={3} y={3.4} size={6} c={i === 2 ? 'var(--gray-4)' : 'var(--blue)'}>{i === 2 ? <KeyRound /> : <FileText />}</Ic>
          <T x={11} y={4.2} size={4.2}>{t}</T>
        </B>
      ))}
      <Callout x={32} y={72}>적어 둔 파일은 안 올라가요</Callout>
    </Stage>
  );
}

export function CorsError({ playing }: P) {
  return (
    <Stage playing={playing}>
      <Ic x={10} y={32} size={20}><Laptop /></Ic>
      <Ic x={71} y={32} size={19} c="var(--gray-4)"><Database /></Ic>
      <T x={20} y={56} size={4.4} align="center" c="sub">내 사이트</T>
      <T x={80} y={56} size={4.4} align="center" c="sub">다른 사이트</T>
      <B x={53} y={26} w={3.4} h={34} r={1.7} c="d" />
      <B x={34} y={39} w={6.6} h={6.6} r={4} c="p" className={s.bounce} />
      <Tag x={50} y={16} kind="dark">허락이 없어요</Tag>
      <Callout x={54.6} y={64}>브라우저가 막아요</Callout>
    </Stage>
  );
}

export function Timeout({ playing }: P) {
  return (
    <Stage playing={playing}>
      <span style={{ ...win(0, 2, 5), position: 'absolute', inset: 0 }}>
        <Ic x={37} y={22} size={26} className={s.sand}><Hourglass /></Ic>
        <T x={50} y={56} size={6} align="center" c="sub">기다리는 중…</T>
      </span>
      <span style={{ ...win(1, 2, 5), position: 'absolute', inset: 0 }}>
        <Ic x={37} y={18} size={26} c="var(--gray-4)"><CloudOff /></Ic>
        <T x={50} y={48} size={6} align="center">답이 없어요</T>
        <B x={30} y={59} w={40} h={12} r={6} c="p"><Ic x={5} y={3.2} size={5.6} c="#fff"><RotateCcw /></Ic><T x={13} y={3.6} size={4.8} c="white">다시 시도</T></B>
      </span>
      <Callout x={50} y={74}>정한 시간이 지나면 멈춰요</Callout>
    </Stage>
  );
}

/* ───────── AI와 일하기 ───────── */

export function Skill({ playing }: P) {
  return (
    <Stage playing={playing}>
      <Flow nodes={[{ x: 22, y: 30, icon: <ScrollText />, label: '학습지 만드는 법', sq: true }, { x: 78, y: 30, icon: <Bot />, label: 'AI' }, { x: 50, y: 66, icon: <FileText />, label: '학습지', sq: true }]} path={[0, 1, 2]} token={<Brush />} d={4.6} />
    </Stage>
  );
}

export function Subagent({ playing }: P) {
  return (
    <Stage playing={playing}>
      <svg viewBox="0 0 100 100" className={s.svg}>{[20, 50, 80].map((x) => <path key={x} d={`M50 32 L${x} 54`} className={s.wire} />)}</svg>
      <B x={40} y={12} w={20} h={20} r={10} c="p"><Ic x={5} y={5} size={10} c="#fff"><Bot /></Ic></B>
      {[<Search key="a" />, <Brush key="b" />, <Check key="c" />].map((ic, i) => (
        <B key={i} x={12 + i * 30} y={54} w={16} h={16} r={8} c="s" className={s.worker} style={{ animationDelay: `${i * 0.35}s` }}><Ic x={4} y={4} size={8}>{ic}</Ic></B>
      ))}
      {['조사', '그리기', '확인'].map((t, i) => <T key={t} x={20 + i * 30} y={73} size={4.4} align="center" c="sub">{t}</T>)}
      <Callout x={50} y={79}>일을 나눠 맡아요</Callout>
    </Stage>
  );
}

export function SlashCommand({ playing }: P) {
  return (
    <Stage playing={playing}>
      <Win x={10} y={18} w={80} h={56} kind="plain" title="AI에게 말하기" fs={1}>
        <B x={5} y={30} w={69} h={12} r={4} c="w"><span className={s.typing}><T x={3} y={2.8} size={5} c="blue" weight={700}>/점검</T></span></B>
        <B x={5} y={5} w={44} h={22} r={3} c="a" className={s.menu}><B x={2} y={2} w={40} h={8.6} r={2} c="s" /><T x={4} y={3.8} size={4.2}>/점검 배포 전 확인</T><T x={4} y={13.6} size={4.2} c="sub">/요약 짧게 줄이기</T></B>
      </Win>
      <Callout x={32} y={71}>/로 시작하는 짧은 명령</Callout>
    </Stage>
  );
}

export function KnowledgeCutoff({ playing }: P) {
  return (
    <Stage playing={playing}>
      <B x={8} y={46} w={84} h={3} r={1.5} c="g" />
      <B x={8} y={46} w={50} h={3} r={1.5} c="p" />
      <B x={57} y={34} w={2.4} h={27} r={1.2} c="d" />
      <T x={33} y={52} size={4.8} align="center" c="blue">배운 내용</T>
      <T x={76} y={52} size={4.8} align="center" c="sub">모르는 일</T>
      <Ic x={27} y={26} size={13}><Bot /></Ic>
      <span className={s.today}><Clock /></span>
      <Callout x={58.2} y={63}>여기까지만 배웠어요</Callout>
    </Stage>
  );
}

