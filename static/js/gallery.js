// Photo viewer: opens a small thumbnail in full, with previous/next (within the
// same row of photos), keyboard and swipe.
(function () {
  var dialog = document.querySelector(".lightbox");
  var all = Array.prototype.slice.call(document.querySelectorAll(".photo-thumb"));
  var links = [];
  if (!dialog || !all.length || typeof dialog.showModal !== "function") return;

  var img = dialog.querySelector(".lightbox-img");
  var title = dialog.querySelector(".lightbox-title");
  var meta = dialog.querySelector(".lightbox-meta");
  var count = dialog.querySelector(".lightbox-count");
  var index = 0;

  function show(i) {
    index = (i + links.length) % links.length;
    var link = links[index];
    img.src = link.getAttribute("href");
    img.alt = link.querySelector("img").alt;
    title.textContent = link.dataset.title || "";
    meta.textContent = link.dataset.meta || "";
    count.textContent = links.length > 1 ? (index + 1) + " / " + links.length : "";
  }

  var prev = dialog.querySelector(".lightbox-prev");
  var next = dialog.querySelector(".lightbox-next");

  all.forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      links = Array.prototype.slice.call(link.parentNode.querySelectorAll(".photo-thumb"));
      prev.hidden = next.hidden = links.length < 2;
      show(links.indexOf(link));
      dialog.showModal();
      document.body.classList.add("lightbox-open");
    });
  });

  dialog.addEventListener("close", function () {
    document.body.classList.remove("lightbox-open");
    links[index].focus();
  });

  dialog.querySelector(".lightbox-close").addEventListener("click", function () { dialog.close(); });
  prev.addEventListener("click", function () { show(index - 1); });
  next.addEventListener("click", function () { show(index + 1); });

  // Click on the dark backdrop closes the viewer
  dialog.addEventListener("click", function (e) {
    if (e.target === dialog) dialog.close();
  });

  dialog.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
  });

  var startX = null;
  dialog.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; }, { passive: true });
  dialog.addEventListener("touchend", function (e) {
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) show(dx < 0 ? index + 1 : index - 1);
    startX = null;
  });
})();
