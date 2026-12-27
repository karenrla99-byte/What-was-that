import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from 'react';
import { CircleCheck, X } from 'lucide-react';
import { FEEDBACK } from '../lib/loginConfig';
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

type Phase = 'write' | 'sending' | 'sent' | 'failed';

/** text/plain이라야 브라우저가 Apps Script에 바로 보낼 수 있음 */
async function send(url: string, data: Record<string, string>) {
  const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(data), signal: AbortSignal.timeout(25000) });
  const out = (await res.json()) as { ok?: boolean };
  if (!out.ok) throw new Error('not sent');
}

/** 의견 보내기 창. 보내면 feedback/Code.gs가 만든 사람의 메일로 전함 (사이트에는 저장하지 않음) */
export default function FeedbackDialog() {
  const { open, kind, text } = useSyncExternalStore(subscribe, () => state);
  const ref = useRef<HTMLDialogElement>(null);
  const trap = useRef<HTMLInputElement>(null);
  const [phase, setPhase] = useState<Phase>('write');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
    if (!open) setPhase((p) => (p === 'sending' ? p : 'write'));
  }, [open]);

  if (!FEEDBACK) return null;
  const url = FEEDBACK;
  const sending = phase === 'sending';

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (sending || !text.trim()) return;
    setPhase('sending');
    try {
      await send(url, { kind, text: text.trim(), page: window.location.origin + window.location.pathname, website: trap.current?.value ?? '' });
      set({ text: '' });
      setPhase('sent');
    } catch {
      setPhase('failed');
    }
  };

  return (
    <dialog ref={ref} className={d.dialog} aria-labelledby="feedback-title" onClose={close} onClick={(e) => e.target === e.currentTarget && close()}>
      <div className={d.box}>
        <button type="button" className={d.close} aria-label="닫기" onClick={close}><X size={20} aria-hidden="true" /></button>
        <h2 id="feedback-title" className={d.title}>의견 보내기</h2>
        {phase === 'sent' ? (
          <>
            <p className={s.sent} role="status"><CircleCheck size={24} strokeWidth={2.2} aria-hidden="true" />잘 보냈어요. 의견을 주셔서 고마워요!</p>
            <button type="button" className={d.main} onClick={close}>닫기</button>
          </>
        ) : (
          <form className={s.form} onSubmit={submit}>
            <p className={d.text}>있으면 좋겠는 기능이나 용어를 알려 주세요. 만든 사람에게 바로 전해져요.</p>
            <fieldset className={s.kinds} disabled={sending}>
              <legend className="sr-only">어떤 의견인가요?</legend>
              {KINDS.map((k) => (
                <label key={k} className={s.kind}>
                  <input type="radio" name="feedback-kind" checked={kind === k} onChange={() => set({ kind: k })} />
                  <span>{k}</span>
                </label>
              ))}
            </fieldset>
            <label className="sr-only" htmlFor="feedback-text">의견 내용</label>
            <textarea id="feedback-text" className={s.text} rows={5} maxLength={1000} value={text} readOnly={sending} placeholder="예: 저장한 용어를 폴더로 나누고 싶어요" onChange={(e) => set({ text: e.target.value })} />
            {/* 자동으로 채우는 스팸 프로그램을 거르는 칸 (사람에게는 안 보임) */}
            <input ref={trap} className={s.trap} name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <p className={d.small}>이름이나 이메일은 함께 보내지 않아요. 학생 이름이나 전화번호 같은 개인정보는 적지 말아 주세요.</p>
            <button type="submit" className={d.main} disabled={sending || !text.trim()}>{sending ? '보내는 중이에요' : '보내기'}</button>
            <p className={d.error} role="alert">{phase === 'failed' && '보내지 못했어요. 쓴 글은 그대로 있어요. 잠시 뒤에 다시 보내 주세요.'}</p>
          </form>
        )}
      </div>
    </dialog>
  );
}
