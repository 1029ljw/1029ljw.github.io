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

    // 개인 블로그의 공식 홈페이지 바로가기만 변경합니다.
    if (location.hostname === '1029ljw.tistory.com') {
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
