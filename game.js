/* Shared script for game1-8 */

// "How to play" popup
function howTo() {
  var x = document.getElementById("play");
  x.style.display = "block";
  x.style.zIndex = "5";
}
function hidehowto() {
  document.getElementById("play").style.display = "none";
}

// Touch support: dragging a finger across the play area triggers the same
// mouseover handlers the games use with a mouse, and shows the tool image
// (net, trap, anchor, ...) under the finger since touchscreens have no cursor.
(function () {
  var box = document.getElementById("playbox");
  if (!box) return;

  var last = null;
  var ghost = document.createElement("img");
  ghost.className = "touch-tool";
  ghost.alt = "";
  document.body.appendChild(ghost);

  function toolImage(el) {
    for (; el && el.nodeType === 1; el = el.parentElement) {
      var m = getComputedStyle(el).cursor.match(/url\(\s*["']?([^"')]+)["']?\s*\)/);
      if (m) return m[1];
    }
    return null;
  }

  function moveGhost(t) {
    var src = toolImage(document.elementFromPoint(t.clientX, t.clientY) || box);
    if (!src) { ghost.style.display = "none"; return; }
    if (ghost.getAttribute("src") !== src) ghost.src = src;
    ghost.style.display = "block";
    ghost.style.left = t.clientX + "px";
    ghost.style.top = t.clientY + "px";
  }

  function hoverAt(t) {
    var el = document.elementFromPoint(t.clientX, t.clientY);
    if (!el || el === last || !box.contains(el)) return;
    el.dispatchEvent(new MouseEvent("mouseover", { bubbles: true, cancelable: true, relatedTarget: last }));
    last = el;
  }

  box.addEventListener("touchstart", function (e) {
    var t = e.touches[0];
    last = null;
    moveGhost(t);
    hoverAt(t);
  }, { passive: true });

  box.addEventListener("touchmove", function (e) {
    e.preventDefault(); // keep the page from scrolling while dragging
    var t = e.touches[0];
    moveGhost(t);
    hoverAt(t);
  }, { passive: false });

  function end() {
    last = null;
    setTimeout(function () { ghost.style.display = "none"; }, 400);
  }
  box.addEventListener("touchend", end);
  box.addEventListener("touchcancel", end);
})();
