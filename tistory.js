/* 티스토리(1029ljw.tistory.com) 글에 적힌 예전 연락처를 상담용 번호로 바꿔 보여 줍니다. 티스토리 스킨에서 불러옵니다. */
(function () {
  var NUM = '0507-1330-3485';
  var SMS = 'sms:' + NUM.replace(/-/g, '');
  var PHONE = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  var HOME = 'https://leejuwonlaw.kr/';
  var CSS =
    '.ljw-sms{box-sizing:border-box;display:flex;align-items:stretch;max-width:868px;margin:32px auto;background:#0d2446;color:white!important;overflow:hidden;font-family:Pretendard,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;letter-spacing:-.035em;text-align:left}' +
    '.ljw-sms>img{display:block;flex:none;width:28%!important;max-width:190px!important;height:auto!important;margin:0!important;object-fit:cover;object-position:50% 12%}' +
    '.ljw-sms .ljw-b{flex:1;min-width:0;padding:26px 5%;line-height:1.6;word-break:keep-all}' +
    '.ljw-sms .ljw-b>span,.ljw-sms .ljw-b>a{display:block;color:white!important;margin:0;line-height:1.6;text-decoration:none}' +
    '.ljw-sms .ljw-b>.ljw-t{font-size:16px;color:#c6ddfb!important;font-weight:600}' +
    '.ljw-sms .ljw-b>.ljw-n{font-size:clamp(23px,4.2vw,36px);font-weight:700;letter-spacing:.005em;white-space:nowrap;margin:4px 0}' +
    '.ljw-sms .ljw-b>.ljw-d{font-size:15px;color:#edf4ff!important}' +
    '.ljw-sms .ljw-b>.ljw-f{display:inline-block;margin-top:18px;padding:9px 16px;background:white;color:#0d2446!important;font-size:14px;font-weight:bold}' +
    '.ljw-sms a:hover,.ljw-sms a:focus-visible{text-decoration:underline!important;text-underline-offset:4px}' +
    '@media(max-width:630px){.ljw-sms>img{display:none}.ljw-sms .ljw-b{padding:22px 20px}.ljw-sms .ljw-b>.ljw-n{font-size:26px}}';

  function each(sel, root, fn) { Array.prototype.forEach.call(Array.prototype.slice.call(root.querySelectorAll(sel)), fn); }
  function isOld(a) { return /5719|2138-?3484/.test(a.getAttribute('href') || ''); }

  var bannerNumber = 0;
  function banner() {
    var el = document.createElement('aside');
    el.className = 'ljw-sms';
    el.setAttribute('aria-label', '이주원 변호사 상담 안내');
    var photo = bannerNumber++ % 2 ? 'leejuwon-studio.jpg' : 'leejuwon-photo.jpg';
    el.innerHTML =
      '<img loading="lazy" src="' + HOME + photo + '" alt="이주원 변호사">' +
      '<div class="ljw-b"><span class="ljw-t">위솔브 법률사무소 · 이주원 변호사</span>' +
      (PHONE ? '<a class="ljw-n" href="' + SMS + '">' + NUM + ' ↗</a>' : '<span class="ljw-n">' + NUM + '</span>') +
      '<span class="ljw-d">성함과 지금 가장 궁금하신 점을 문자로 남겨 주시면 제가 직접 연락드리겠습니다. 상담은 유료 예약제로 진행합니다.</span>' +
      '<a class="ljw-f" href="' + HOME + '#consult">상담료 확인 및 예약 ↗</a></div>';
    return el;
  }

  function relabel(node) {
    Array.prototype.forEach.call(node.childNodes, function (n) {
      if (n.nodeType === 3) n.nodeValue = n.nodeValue.replace(/긴급상담 및 문의|상담문의 및 예약/, '문자 문의');
      else if (n.nodeType === 1) relabel(n);
    });
  }

  function run() {
    var style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);

    // 이주원 변호사 개인 블로그의 이전 소개문과 홈페이지 바로가기에만 적용합니다.
    if (location.hostname === '1029ljw.tistory.com') {
      each('.inbox p.text_about', document, function (p) {
        var bio = p.textContent.trim();
        if (bio.indexOf('위솔브 법률사무소의 이주원 변호사입니다.') !== 0 ||
            bio.indexOf('전 과정 이주원 변호사가 직접 소통, 진행합니다.') < 0 ||
            bio.indexOf(NUM) < 0 || bio.indexOf('광고책임변호사') < 0) return;
        var intro = '위솔브 법률사무소 이주원 변호사입니다.\n대한변호사협회 등록 민사법 전문변호사\n\n' +
          '처음 뵙는 자리에서는 지금 무엇이 가장 마음에 걸리시는지부터 여쭙습니다.\n\n' +
          '상담과 서면 작성, 법정 출석은 제가 직접 맡습니다. 재판이 끝나면 제가 먼저 연락드립니다. 궁금한 점은 문자나 카카오톡으로 남겨 주시면 직접 답해 드립니다.\n\n' +
          '서울대학교 법학과 졸업\n성균관대학교 법학전문대학원 졸업\n전 부산고등법원 재판연구원\n전 법무법인 KL파트너스 변호사\n현 위솔브 법률사무소 파트너변호사\n\n' +
          '상담 예약 ' + NUM + '\n서울 종로구 청계천로 71\n계원빌딩 10층 1호\n\n광고책임변호사 이주원';
        p.textContent = intro;
        p.style.whiteSpace = 'pre-line';
        p.style.wordBreak = 'keep-all';
        p.style.lineHeight = '1.75';
        p.style.overflowWrap = 'anywhere';
        var more = document.createElement('a');
        more.href = HOME + '#consult';
        more.textContent = '상담 방법과 비용 보기 ↗';
        more.style.cssText = 'display:block;margin-top:14px;font-weight:bold;text-decoration:underline;text-underline-offset:4px';
        p.appendChild(more);
      });
      each('a[href]', document, function (a) {
        if (a.textContent.trim() === '공식 홈페이지' && /^(www\.)?wesolve\.kr$/i.test(a.hostname)) {
          a.href = HOME;
          a.textContent = '이주원 변호사 홈페이지';
        }
      });
    }

    /* 같은 표에 번호가 두 줄이면 한 줄만 남깁니다. */
    each('table', document, function (t) {
      var rows = Array.prototype.filter.call(t.querySelectorAll('tr'), function (r) {
        return Array.prototype.some.call(r.querySelectorAll('a[href^="tel:"]'), isOld);
      });
      rows.slice(0, -1).forEach(function (r) { r.parentNode.removeChild(r); });
    });

    var last = null;
    each('a[href^="tel:"]', document, function (a) {
      if (!isOld(a)) return;
      if (a.querySelector('img')) {
        /* 전화 배너는 문자 배너로 바꾸고, 바로 이어진 배너는 하나만 남깁니다. */
        var box = a.closest('figure') || a;
        if (last && last.nextElementSibling === box) { box.parentNode.removeChild(box); return; }
        last = banner();
        box.parentNode.replaceChild(last, box);
        return;
      }
      relabel(a.closest('td,p,li') || a.parentNode);
      a.textContent = NUM;
      a.removeAttribute('target');
      if (PHONE) a.href = SMS;
      else { a.removeAttribute('href'); a.style.textDecoration = 'none'; }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
