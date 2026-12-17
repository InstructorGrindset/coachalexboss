/* Copy buttons next to email addresses. */
document.addEventListener('click', function (e) {
  var btn = e.target.closest && e.target.closest('.email-copy-btn');
  if (!btn) return;
  var email = btn.getAttribute('data-email'), label = btn.textContent, done = btn.getAttribute('data-done') || 'Copied';
  function ok() {
    btn.textContent = done; btn.classList.add('is-done');
    setTimeout(function () { btn.textContent = label; btn.classList.remove('is-done'); }, 1800);
  }
  function fallback() {
    var addr = btn.parentNode.querySelector('.email-addr');
    var r = document.createRange(); r.selectNodeContents(addr);
    var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
    try { if (document.execCommand('copy')) ok(); } catch (err) {}
  }
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(email).then(ok, fallback);
  else fallback();
});
