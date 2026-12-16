export function initFaq() {
// FAQ
  document.querySelectorAll(".faq-item").forEach(function(item){
    var button = item.querySelector(".faq-question");
    if (!button) return;
    button.addEventListener("click", function(){
      var willOpen = !item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach(function(other){
        other.classList.remove("open");
        other.querySelector(".faq-question").setAttribute("aria-expanded", "false");
      });
      if (willOpen) {
        item.classList.add("open");
        button.setAttribute("aria-expanded", "true");
      }
    });
  });
}
