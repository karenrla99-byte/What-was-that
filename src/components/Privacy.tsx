import { useEffect } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { FEEDBACK, LOGIN } from '../lib/loginConfig';
import s from './Privacy.module.css';

/** 개인정보 처리방침 (/privacy). 모으는 것이나 맡기는 곳이 바뀌면 여기도 꼭 고치기 */
export default function Privacy() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);
  if (!LOGIN) return <Navigate to="/" replace />;
  const { name, contact } = LOGIN.officer;
  return (
    <main className={s.page}>
      <Link to="/" className={s.back}><ArrowLeft size={18} aria-hidden="true" />용어 보러 가기</Link>
      <h1>개인정보 처리방침</h1>
      <p>‘그거 뭐더라?’는 로그인하지 않아도 모두 쓸 수 있어요. 로그인하지 않으면 이름이나 이메일을 모으지 않아요. 저장한 용어는 쓰는 브라우저에만 남아요.</p>

      <h2>1. 무엇을, 왜 모으나요?</h2>
      <ul>
        <li><b>구글 로그인할 때:</b> 이메일, 이름, 프로필 사진 주소, 계정 구분 번호, 로그인한 때. 누구의 목록인지 알아보려고 써요.</li>
        <li><b>쓰는 동안:</b> 저장한 용어, 동의한 때. 다른 기기에서도 목록을 보여 주려고 써요.</li>
        {FEEDBACK && <li><b>의견을 보낼 때:</b> 적은 내용과 보던 화면 주소. 이름이나 이메일은 받지 않아요. 사이트를 고치는 데만 쓰고, 다 쓰면 지워요.</li>}
        <li><b>저절로 남는 것:</b> 접속 주소(IP)와 브라우저 종류. 사이트를 보여 주고 안전하게 지키는 데 써요.</li>
      </ul>
      <p>구글 비밀번호는 받지 않아요. 광고에도 쓰지 않아요.</p>

      <h2>2. 언제까지 보관하나요?</h2>
      <p>탈퇴할 때까지 보관해요. 검색창 옆 ‘내 계정’에서 탈퇴하면 저장한 용어와 계정을 바로 지워요. 구글의 백업에 남은 것은 구글의 정해진 기간이 지나면 지워져요.</p>

      <h2>3. 다른 곳에 주나요?</h2>
      <p>다른 사람이나 회사에 팔거나 넘기지 않아요. 사이트를 운영하려고 아래 회사에 일을 맡겨요.</p>
      <ul>
        <li><b>Google LLC (Firebase):</b> 로그인 처리, 저장한 용어 보관</li>
        {FEEDBACK && <li><b>Google LLC (Apps Script·Gmail):</b> 보낸 의견을 만든 사람에게 전하기</li>}
        <li><b>Vercel Inc.:</b> 사이트 보여 주기</li>
      </ul>

      <h2>4. 다른 나라로 보내나요?</h2>
      <ul>
        <li><b>받는 곳:</b> Google LLC(미국, 문의: privacy.google.com), Vercel Inc.(미국, privacy@vercel.com)</li>
        <li><b>보내는 것:</b> 구글에는 1번의 로그인 정보와 저장한 용어{FEEDBACK && ', 보낸 의견'}, Vercel에는 접속 주소와 브라우저 종류</li>
        <li><b>때와 방법:</b> 로그인하거나{FEEDBACK && ' 의견을 보내거나'} 사이트를 쓸 때 인터넷으로 암호화해서 보내요.</li>
        <li><b>쓰는 곳과 기간:</b> 3번의 일을 하는 데 쓰고, 탈퇴하거나 맡긴 일이 끝날 때까지 보관해요.{FEEDBACK && ' 의견은 다 쓰면 지워요.'}</li>
      </ul>
      <p>원하지 않으면 로그인하지 않고 쓸 수 있어요. 이미 로그인했다면 탈퇴하면 돼요.</p>

      <h2>5. 내 정보를 보거나 지우고 싶어요</h2>
      <p>‘저장한 용어’에서 언제든 보고 뺄 수 있고, ‘내 계정’에서 탈퇴할 수 있어요. 정보를 보거나 고치거나 그만 쓰게 하고 싶으면 아래로 연락해 주세요.</p>

      <h2>6. 만 14세 미만은요?</h2>
      <p>만 14세 미만은 로그인할 수 없어요. 로그인 없이 써 주세요. 14세 미만이 가입한 것을 알게 되면 바로 지워요.</p>

      <h2>7. 어떻게 지키나요?</h2>
      <p>주고받는 정보는 암호화하고, 저장한 용어는 본인 계정으로만 볼 수 있게 막아 두었어요.</p>

      <h2>8. 물어볼 곳</h2>
      <p>개인정보 보호책임자: {name} ({contact})</p>
      <p>다른 곳의 도움이 필요하면 개인정보침해 신고센터(국번 없이 118, privacy.kisa.or.kr)에 물어볼 수 있어요.</p>
    </main>
  );
}
