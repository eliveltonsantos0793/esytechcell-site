export function initComparison() {
// Antes/depois arrastável
  var compare = document.getElementById("compare");
  var compareRange = document.getElementById("compareRange");
  if (compare && compareRange) {
    var updateCompare = function(){
      compare.style.setProperty("--split", compareRange.value + "%");
    };
    compareRange.addEventListener("input", updateCompare);
    var draggingCompare = false;
    function setCompareFromPointer(event){
      var rect = compare.getBoundingClientRect();
      var percent = ((event.clientX - rect.left) / rect.width) * 100;
      compareRange.value = String(Math.max(8, Math.min(92, Math.round(percent))));
      updateCompare();
    }
    compare.addEventListener("pointerdown", function(event){
      draggingCompare = true;
      compare.setPointerCapture(event.pointerId);
      setCompareFromPointer(event);
    });
    compare.addEventListener("pointermove", function(event){
      if (draggingCompare) setCompareFromPointer(event);
    });
    compare.addEventListener("pointerup", function(){ draggingCompare = false; });
    compare.addEventListener("pointercancel", function(){ draggingCompare = false; });
    updateCompare();
  }
}
