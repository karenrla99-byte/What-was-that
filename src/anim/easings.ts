/** 속도 곡선: 카드 애니메이션(More2)과 직접 해보기(TryEase)가 같이 씀 */
export const EASINGS = {
  linear: { fn: 'linear', note: '처음부터 끝까지 같은 속도예요' },
  'ease-in': { fn: 'cubic-bezier(0.55, 0, 1, 0.45)', note: '천천히 출발해서 점점 빨라져요' },
  'ease-out': { fn: 'cubic-bezier(0, 0.55, 0.45, 1)', note: '빠르게 출발해서 천천히 멈춰요' },
  'ease-in-out': { fn: 'cubic-bezier(0.65, 0, 0.35, 1)', note: '천천히, 빠르게, 다시 천천히' },
  expo: { fn: 'cubic-bezier(0.16, 1, 0.3, 1)', note: '확 갔다가 아주 부드럽게 멈춰요' },
  spring: { fn: 'linear(0, 0.35 12%, 0.88 25%, 1.1 35%, 1.12 41%, 1.02 55%, 0.98 65%, 1 82%, 1)', note: '살짝 흔들리며 자리 잡아요' },
  overshoot: { fn: 'cubic-bezier(0.34, 1.56, 0.64, 1)', note: '한 번 지나쳤다가 돌아와요' },
  anticipation: { fn: 'cubic-bezier(0.5, -0.6, 0.7, 1)', note: '뒤로 살짝 물러났다 가요' },
  elastic: { fn: 'linear(0, 0.5 7%, 1.25 16%, 1.32 20%, 1.05 28%, 0.86 36%, 0.9 42%, 1.05 52%, 1.04 58%, 0.98 68%, 1.01 84%, 1)', note: '고무줄처럼 여러 번 흔들려요' },
  steps: { fn: 'steps(8)', note: '초침처럼 뚝뚝 끊어져요' },
} as const;
export type EasingId = keyof typeof EASINGS;
