(function () {
  var btn = document.querySelector(".navtoggle");
  var menu = document.getElementById("mobmenu");
  if (!btn || !menu) return;
  btn.addEventListener("click", function () {
    var open = menu.classList.toggle("open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.textContent = open ? "Close" : "Menu";
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth > 900 && menu.classList.contains("open")) {
      menu.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
      btn.textContent = "Menu";
    }
  });
})();
