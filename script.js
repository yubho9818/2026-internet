// 사이트 공통 동작: 푸터 연도, 카드 등장 효과, 이메일 복사
(function () {
  'use strict';

  // 1. 푸터의 연도를 자동으로 표시
  var y = document.getElementById('year');
  if (y) { y.textContent = new Date().getFullYear(); }

  // 2. 스크롤하면 카드가 살짝 떠오르는 등장 효과
  //    (스크립트가 없거나 실패해도 내용은 그대로 보이도록 나중에 한 번 더 확인한다)
  var targets = document.querySelectorAll(
    '.hero-copy-wrap, .hero-panel, .project-card, .project-list li, .about-strip, .tool-card, .info-list, .dot-list, .contact-list, .contact-form, .page-block'
  );
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var revealAll = function (list) {
    for (var i = 0; i < list.length; i++) { list[i].classList.add('is-in'); }
  };

  if (targets.length && 'IntersectionObserver' in window && !reduceMotion) {
    var items = Array.prototype.slice.call(targets);
    var observer = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          entries[i].target.classList.add('is-in');
          observer.unobserve(entries[i].target);
        }
      }
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });

    for (var i = 0; i < items.length; i++) {
      items[i].classList.add('reveal');
      items[i].style.transitionDelay = Math.min(i * 45, 270) + 'ms';
      observer.observe(items[i]);
    }

    // 안전장치: 1.2초 뒤에도 보이지 않는 카드가 있으면 그냥 보여 준다
    window.setTimeout(function () { revealAll(items); }, 1200);
  }

  // 3. 연락처 페이지의 이메일 복사 버튼
  var copyButtons = document.querySelectorAll('[data-copy]');
  Array.prototype.forEach.call(copyButtons, function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      var done = function () {
        var original = btn.textContent;
        btn.textContent = '복사됨!';
        window.setTimeout(function () { btn.textContent = original; }, 1400);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, done);
      } else {
        done();
      }
    });
  });
})();
