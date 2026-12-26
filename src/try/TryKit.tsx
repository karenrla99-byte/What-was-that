import { useCallback, useEffect, useRef, useState, type PointerEvent as RPE, type ReactNode } from 'react';
import s from './TryIt.module.css';

/** 직접 해보기에서 같이 쓰는 도구: 폰 틀, 끌기, 잠시 뒤 실행 */

export function Phone({ children, hint }: { children: ReactNode; hint: string }) {
  return (
    // data-try: 이 안에서 누른 화살표 키로 다른 용어로 넘어가지 않게 (Detail.tsx)
    <div className={s.root} data-try>
      <div className={s.unit}>
        <p className={s.hint}>{hint}</p>
        <div className={s.phone}><div className={s.screen}>{children}</div></div>
      </div>
    </div>
  );
}

/** 끌기 도우미: 누른 뒤 움직인 거리 */
export function useDrag(onEnd: (dx: number, dy: number) => void) {
  const start = useRef<{ x: number; y: number } | null>(null);
  const [d, setD] = useState({ x: 0, y: 0 });
  return {
    d,
    dragging: start.current !== null,
    bind: {
      onPointerDown: (e: RPE) => { start.current = { x: e.clientX, y: e.clientY }; (e.currentTarget as Element).setPointerCapture(e.pointerId); },
      onPointerMove: (e: RPE) => { if (start.current) setD({ x: e.clientX - start.current.x, y: e.clientY - start.current.y }); },
      onPointerUp: () => { if (!start.current) return; start.current = null; onEnd(d.x, d.y); setD({ x: 0, y: 0 }); },
      onPointerCancel: () => { start.current = null; setD({ x: 0, y: 0 }); },
    },
  };
}

/** 잠시 뒤에 실행 (화면을 닫으면 취소) */
export function useLater() {
  const ids = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => ids.current.forEach(clearTimeout), []);
  return useCallback((fn: () => void, ms: number) => {
    const id = setTimeout(fn, ms);
    ids.current.push(id);
    return id;
  }, []);
}
