/**
 * '그거 뭐더라?' 의견 보내기 → 내 Gmail로.
 * script.google.com 에 붙여넣고 [배포 > 새 배포 > 웹 앱]으로 올린 뒤,
 * 나온 주소(…/exec)를 src/lib/loginConfig.ts 의 FEEDBACK_URL 에 넣기
 */
const TO = 'karenrla99@gmail.com';
const KINDS = ['기능 제안', '용어 추가', '틀린 내용', '기타'];
const MAX_PER_DAY = 50; // 장난으로 메일함이 넘치지 않게

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const d = JSON.parse(e.postData.contents);
    const text = String(d.text || '').trim().slice(0, 1000);
    if (d.website || !text || KINDS.indexOf(d.kind) < 0) return reply(false);

    lock.waitLock(10000);
    const props = PropertiesService.getScriptProperties();
    const today = Utilities.formatDate(new Date(), 'Asia/Seoul', 'yyyy-MM-dd');
    const n = props.getProperty('day') === today ? Number(props.getProperty('count')) : 0;
    if (n >= MAX_PER_DAY) return reply(false);

    const page = String(d.page || '').slice(0, 200);
    MailApp.sendEmail({ to: TO, subject: '[그거 뭐더라?] ' + d.kind, body: text + '\n\n보던 화면: ' + page });
    props.setProperties({ day: today, count: String(n + 1) });
    return reply(true);
  } catch (err) {
    console.error(err);
    return reply(false);
  } finally {
    lock.releaseLock();
  }
}

function reply(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok })).setMimeType(ContentService.MimeType.JSON);
}

/** 처음 한 번 [실행]해서 메일 보내기를 허락하고, 시험 메일이 오는지 확인 */
function test() {
  MailApp.sendEmail({ to: TO, subject: '[그거 뭐더라?] 시험 메일', body: '이 메일이 보이면 준비가 끝났어요.' });
}
