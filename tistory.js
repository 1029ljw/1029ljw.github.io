/* 티스토리(1029ljw.tistory.com) 글에 적힌 예전 연락처를 상담용 번호로 바꿔 보여 줍니다. 티스토리 스킨에서 불러옵니다. */
(function () {
  var NUM = '0507-1330-3485';
  var SMS = 'sms:' + NUM.replace(/-/g, '');
  var PHONE = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  var CSS =
    '.ljw-sms{box-sizing:border-box;display:flex;align-items:stretch;max-width:868px;margin:24px auto;background:#11181b;border-right:10px solid #5f9d3a;color:#fff!important;text-decoration:none!important;overflow:hidden}' +
    '.ljw-sms img{display:block;flex:none;width:150px;margin:0!important;object-fit:cover;object-position:50% 12%}' +
    '.ljw-sms .ljw-b{flex:1;min-width:0;container-type:inline-size;padding:22px 24px;text-align:center;line-height:1.5;word-break:keep-all}' +
    '.ljw-sms .ljw-b>span{display:block;color:#fff}' +
    '.ljw-sms .ljw-t{font-size:22px;font-weight:700}' +
    '.ljw-sms .ljw-t b{color:#9ad35f}' +
    '.ljw-sms .ljw-n{font-size:6vw;font-size:clamp(18px,10.6cqw,56px);font-weight:800;line-height:1.25;white-space:nowrap}' +
    '.ljw-sms .ljw-d{font-size:16px}' +
    '.ljw-sms .ljw-b>.ljw-f{margin-top:2px;font-size:13px;color:#c5ced1}' +
    '@media (max-width:680px){.ljw-sms img{display:none}.ljw-sms .ljw-b{padding:18px 12px}.ljw-sms .ljw-t{font-size:17px}.ljw-sms .ljw-d{font-size:14px}}';

  function each(sel, root, fn) { Array.prototype.forEach.call(Array.prototype.slice.call(root.querySelectorAll(sel)), fn); }
  function isOld(a) { return /5719|2138-?3484/.test(a.getAttribute('href') || ''); }

  function banner() {
    var el = document.createElement(PHONE ? 'a' : 'div');
    el.className = 'ljw-sms';
    if (PHONE) el.href = SMS;
    el.innerHTML =
      '<img src="https://leejuwonlaw.kr/leejuwon-photo.jpg" alt="이주원 변호사">' +
      '<span class="ljw-b"><span class="ljw-t">이주원 변호사 <b>문자 상담</b></span>' +
      '<span class="ljw-n">' + NUM + '</span>' +
      '<span class="ljw-d">성함과 사건 내용을 자세히 적어 주시면 연락드리겠습니다.</span>' +
      '<span class="ljw-f">법률상담은 유료로 진행됩니다.</span></span>';
    return el;
  }

  function relabel(node) {
    Array.prototype.forEach.call(node.childNodes, function (n) {
      if (n.nodeType === 3) n.nodeValue = n.nodeValue.replace(/긴급상담 및 문의|상담문의 및 예약/, '문자 상담');
      else if (n.nodeType === 1) relabel(n);
    });
  }

  function run() {
    var style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);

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
