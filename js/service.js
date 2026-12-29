// Booking pop-up for the service pages. Same flow as the homepage: sched.html loads the
// ServiceTitan scheduler that matches the button. Without JavaScript the link goes to
// book.html, which opens the same scheduler as a full page. Paths are relative so the GitHub review copy works too.
(function(){
  var base = new URL("../", document.currentScript.src);
  var modal, frame, opener;
  function close(){
    if(!modal || modal.hidden) return;
    modal.hidden = true;
    frame.src = "about:blank";
    document.documentElement.style.overflow = "";
    if(opener) opener.focus();
  }
  function open(key){
    if(!modal){
      modal = document.createElement("div");
      modal.className = "book-modal";
      frame = document.createElement("iframe");
      frame.title = "Book with Culligan of Chico";
      frame.allow = "geolocation";
      modal.appendChild(frame);
      document.body.appendChild(modal);
    }
    frame.src = new URL("sched.html?s=" + encodeURIComponent(key), base).href;
    modal.hidden = false;
    document.documentElement.style.overflow = "hidden";
  }
  document.addEventListener("click", function(e){
    var a = e.target.closest("[data-book]");
    if(!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    opener = a;
    open(a.getAttribute("data-book"));
  });
  window.addEventListener("message", function(e){ if(frame && e.source === frame.contentWindow && e.data === "sched-close") close(); });
  window.addEventListener("keydown", function(e){ if(e.key === "Escape") close(); });
})();
