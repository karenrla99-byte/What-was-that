import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { X } from 'lucide-react';
import { CONTACT } from '../lib/loginConfig';
import d from './AccountDialog.module.css';
import s from './FeedbackDialog.module.css';

const KINDS = ['기능 제안', '용어 추가', '틀린 내용', '기타'] as const;
type Kind = (typeof KINDS)[number];
type State = { open: boolean; kind: Kind; text: string };

let state: State = { open: false, kind: '기능 제안', text: '' };
const subs = new Set<() => void>();
const set = (next: Partial<State>) => {
  state = { ...state, ...next };
  subs.forEach((f) => f());
};
const subscribe = (f: () => void) => {
  subs.add(f);
  return () => void subs.delete(f);
};

/** 의견 창 열기. 내용을 주면 채워서 엶 (쓰던 글이 있으면 그 글을 지킴) */
export const openFeedback = (kind?: Kind, text?: string) =>
  set({ open: true, ...(kind && !state.text.trim() ? { kind, text: text ?? '' } : {}) });
const close = () => set({ open: false });

/** 휴대폰은 메일 앱, 컴퓨터는 Gmail 화면을 먼저 권함 (컴퓨터에는 메일 앱이 없는 경우가 많음) */
const phone = window.matchMedia('(hover: none) and (pointer: coarse)').matches;

/** 의견 보내기 창. 사이트에는 저장하지 않고, 쓴 내용을 채워서 메일 쓰기 화면을 열어 줌 */
export default function FeedbackDialog() {
  const { open, kind, text } = useSyncExternalStore(subscribe, () => state);
  const ref = useRef<HTMLDialogElement>(null);
  const [note, setNote] = useState('');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
    if (!open) setNote('');
  }, [open]);

  if (!CONTACT) return null;

  const ready = text.trim().length > 0;
  const subject = `[그거 뭐더라?] ${kind}`;
  const body = `${text.trim()}\n\n보던 화면: ${window.location.origin}${window.location.pathname}`;
  const q = (v: string) => encodeURIComponent(v.replace(/\n/g, '\r\n'));
  const mailto = `mailto:${CONTACT}?subject=${q(subject)}&body=${q(body)}`;
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT)}&su=${q(subject)}&body=${q(body)}`;
  const opened = () => setNote('메일 화면에서 [보내기]까지 눌러야 전해져요. 화면이 안 열리면 ‘내용 복사’를 써 주세요.');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`받는 사람: ${CONTACT}\n제목: ${subject}\n\n${body}`);
      setNote('복사했어요. 쓰는 메일에 붙여넣어 보내 주세요.');
    } catch {
      setNote('복사하지 못했어요. 내용을 길게 눌러 직접 복사해 주세요.');
    }
  };

  return (
    <dialog ref={ref} className={d.dialog} aria-labelledby="feedback-title" onClose={close} onClick={(e) => e.target === e.currentTarget && close()}>
      <div className={d.box}>
        <button type="button" className={d.close} aria-label="닫기" onClick={close}><X size={20} aria-hidden="true" /></button>
        <h2 id="feedback-title" className={d.title}>의견 보내기</h2>
        <p className={d.text}>있으면 좋겠는 기능이나 용어를 알려 주세요. 만든 사람의 메일로 가요.</p>
        <fieldset className={s.kinds}>
          <legend className="sr-only">어떤 의견인가요?</legend>
          {KINDS.map((k) => (
            <label key={k} className={s.kind}>
              <input type="radio" name="feedback-kind" checked={kind === k} onChange={() => set({ kind: k })} />
              <span>{k}</span>
            </label>
          ))}
        </fieldset>
        <label className="sr-only" htmlFor="feedback-text">의견 내용</label>
        <textarea id="feedback-text" className={s.text} rows={5} maxLength={500} value={text} placeholder="예: 저장한 용어를 폴더로 나누고 싶어요" onChange={(e) => set({ text: e.target.value })} />
        <p className={d.small}>보내는 사람의 메일 주소가 함께 전해져요. 학생 이름이나 전화번호 같은 개인정보는 적지 말아 주세요.</p>
        {ready ? (
          <a className={`${d.main} ${s.link}`} onClick={opened} {...(phone ? { href: mailto } : { href: gmail, target: '_blank', rel: 'noreferrer' })}>
            {phone ? '메일 앱으로 보내기' : 'Gmail로 보내기'}
          </a>
        ) : (
          <button type="button" className={d.main} disabled>내용을 적어 주세요</button>
        )}
        {ready && (
          <div className={s.more}>
            {!phone && <a className={`${d.sub} ${s.link}`} href={mailto} onClick={opened}>다른 메일 앱</a>}
            <button type="button" className={d.sub} onClick={copy}>내용 복사</button>
          </div>
        )}
        <p className={s.note} role="status">{note}</p>
      </div>
    </dialog>
  );
}
