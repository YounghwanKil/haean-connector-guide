(function () {
  var root = document.documentElement;
  function onScroll() { root.toggleAttribute("data-scrolled", window.scrollY > 8); }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // 모바일 메뉴: Esc나 바깥을 누르면 닫는다
  var menu = document.querySelector(".m-menu");
  addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu.open) { menu.open = false; menu.querySelector("summary").focus(); }
  });
  addEventListener("click", function (e) { if (menu.open && !menu.contains(e.target)) menu.open = false; });

  // 복사 버튼
  var say = document.getElementById("say");
  document.querySelectorAll(".code").forEach(function (box) {
    var pre = box.querySelector("pre"), b = document.createElement("button");
    b.type = "button"; b.className = "copy"; b.textContent = "복사";
    b.setAttribute("aria-label", "복사: " + box.dataset.name);
    b.addEventListener("click", function () {
      navigator.clipboard.writeText(pre.textContent.trim()).then(function () {
        b.textContent = "복사됨"; b.setAttribute("data-done", ""); say.textContent = box.dataset.name + " 복사했습니다.";
      }, function () {
        getSelection().selectAllChildren(pre);
        b.textContent = "직접 복사"; say.textContent = "복사하지 못했습니다. 글을 골라 두었으니 직접 복사해 주세요.";
      });
      setTimeout(function () { b.textContent = "복사"; b.removeAttribute("data-done"); say.textContent = ""; }, 2400);
    });
    box.appendChild(b);
  });

  // 영상을 열 수 없으면 글 안내로 이끈다
  var video = document.querySelector("video"), off = document.getElementById("video-off");
  if (video && off) {
    var last = video.querySelector("source:last-of-type");
    var show = function () { off.hidden = false; };
    last.addEventListener("error", show);
    if (video.networkState === 3) show();
  }
})();
