import { Check, CircleAlert } from 'lucide-react';
import s from './Toast.module.css';

/** 화면 아래에 잠깐 떴다 사라지는 알림 */
export default function Toast({ message, failed = false }: { message: string | null; failed?: boolean }) {
  return (
    <div className={s.wrap} role="status" aria-live="polite">
      {message && (
        <div className={s.toast} key={message}>
          {failed ? <CircleAlert size={18} strokeWidth={2.4} aria-hidden="true" /> : <Check size={18} strokeWidth={3} aria-hidden="true" />}
          {message}
        </div>
      )}
    </div>
  );
}
