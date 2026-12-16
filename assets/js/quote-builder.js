const WHATSAPP = "5548999301549";

export function initQuoteBuilder() {
// Construtor de orçamento
  var quickQuote = document.getElementById("quickQuote");
  var quickModel = document.getElementById("quickModel");
  var modelInput = document.getElementById("modelInput");
  var detailsInput = document.getElementById("detailsInput");
  var summaryModel = document.getElementById("summaryModel");
  var summaryProblem = document.getElementById("summaryProblem");
  var summaryAttendance = document.getElementById("summaryAttendance");
  var priceState = document.getElementById("priceState");
  var whatsQuote = document.getElementById("whatsQuote");
  var copyMessage = document.getElementById("copyMessage");
  var copyFeedback = document.getElementById("copyFeedback");
  var currentMessage = "";

  function checkedValue(name){
    var checked = document.querySelector('input[name="' + name + '"]:checked');
    return checked ? checked.value : "";
  }
  function normalize(text){
    return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  }
  function isGalaxyA10Screen(model, problem){
    var normalized = normalize(model);
    return (normalized === "galaxy a10" || normalized === "samsung galaxy a10" || normalized === "a10") &&
      problem.indexOf("Tela quebrada") === 0;
  }
  function buildMessage(model, problem, attendance, details){
    var lines = [
      "Olá, Esytech CELL! Quero um orçamento.",
      "Aparelho: " + model,
      "Problema: " + problem,
      "Atendimento: " + attendance
    ];
    if (details) lines.push("Detalhes: " + details);
    if (isGalaxyA10Screen(model, problem)) {
      lines.push("Vi no site: troca de tela do Galaxy A10 por R$ 259 no Pix ou 3x de R$ 93 no cartão.");
    }
    lines.push("Podem confirmar o preço e o prazo? Vou anexar uma foto do dano, se ajudar.");
    return lines.join("\n");
  }
  function updateQuote(){
    var model = modelInput.value.trim();
    var problem = checkedValue("problem");
    var attendance = checkedValue("attendance");
    var details = detailsInput.value.trim();

    summaryModel.textContent = model || "Ainda não informado";
    summaryProblem.textContent = problem || "Escolha no passo 2";
    summaryAttendance.textContent = attendance || "Coleta e entrega em Tijucas";

    if (model && problem) {
      currentMessage = buildMessage(model, problem, attendance, details);
      whatsQuote.href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(currentMessage);
      whatsQuote.removeAttribute("aria-disabled");
      if (isGalaxyA10Screen(model, problem)) {
        priceState.innerHTML = "<span>Preço publicado</span><strong>R$ 259 no Pix</strong><p>Ou 3x de R$ 93 no cartão. Tela premium instalada e testada, com 90 dias de garantia.</p>";
      } else {
        priceState.innerHTML = "<span>Preço confirmado no WhatsApp</span><strong>Sem chute, sem surpresa</strong><p>Envie o pedido e uma foto do dano. Respondemos preço e prazo antes de você decidir.</p>";
      }
    } else {
      currentMessage = "";
      whatsQuote.href = "https://wa.me/" + WHATSAPP;
      whatsQuote.setAttribute("aria-disabled", "true");
      priceState.innerHTML = "<span>Próximo passo</span><strong>Preencha modelo e problema</strong><p>Assim a mensagem já chega com tudo o que precisamos para responder preço e prazo.</p>";
    }
  }

  if (quickQuote && quickModel && modelInput) {
    quickQuote.addEventListener("submit", function(event){
      event.preventDefault();
      modelInput.value = quickModel.value.trim();
      updateQuote();
      document.getElementById("orcamento").scrollIntoView({behavior:"smooth"});
      window.setTimeout(function(){
        var firstProblem = document.querySelector('input[name="problem"]');
        if (firstProblem) firstProblem.focus({preventScroll:true});
      }, 650);
    });
    quickModel.addEventListener("input", function(){
      modelInput.value = quickModel.value;
      updateQuote();
    });
  }
  if (modelInput) {
    modelInput.addEventListener("input", function(){
      if (quickModel) quickModel.value = modelInput.value;
      updateQuote();
    });
  }
  document.querySelectorAll('input[name="problem"], input[name="attendance"]').forEach(function(input){
    input.addEventListener("change", updateQuote);
  });
  if (detailsInput) detailsInput.addEventListener("input", updateQuote);

  document.querySelectorAll("[data-model]").forEach(function(button){
    button.addEventListener("click", function(){
      modelInput.value = button.getAttribute("data-model");
      if (quickModel) quickModel.value = modelInput.value;
      updateQuote();
    });
  });

  function goToQuote(){
    document.getElementById("orcamento").scrollIntoView({behavior:"smooth"});
    window.setTimeout(function(){
      if (!modelInput.value.trim()) modelInput.focus({preventScroll:true});
    }, 650);
  }
  document.querySelectorAll("[data-problem]").forEach(function(button){
    button.addEventListener("click", function(){
      var value = button.getAttribute("data-problem");
      document.querySelectorAll('input[name="problem"]').forEach(function(input){
        input.checked = input.value === value;
      });
      updateQuote();
      goToQuote();
    });
  });
  document.querySelectorAll("[data-attendance]").forEach(function(button){
    button.addEventListener("click", function(){
      var value = button.getAttribute("data-attendance");
      document.querySelectorAll('input[name="attendance"]').forEach(function(input){
        input.checked = input.value === value;
      });
      updateQuote();
      goToQuote();
    });
  });

  var quoteBuilder = document.getElementById("quoteBuilder");
  if (quoteBuilder) {
    quoteBuilder.addEventListener("submit", function(event){
      event.preventDefault();
      updateQuote();
      if (currentMessage) {
        window.open(whatsQuote.href, "_blank", "noopener");
      } else if (!modelInput.value.trim()) {
        modelInput.focus();
      } else {
        var firstProblem = document.querySelector('input[name="problem"]');
        if (firstProblem) firstProblem.focus();
      }
    });
  }
  if (whatsQuote) {
    whatsQuote.addEventListener("click", function(event){
      if (!currentMessage) {
        event.preventDefault();
        copyFeedback.textContent = "Preencha modelo e problema para enviar o pedido pronto.";
        if (!modelInput.value.trim()) modelInput.focus();
      }
    });
  }

  if (copyMessage) {
    copyMessage.addEventListener("click", function(){
      if (!currentMessage) {
        copyFeedback.textContent = "Preencha modelo e problema para copiar a mensagem pronta.";
        return;
      }
      function done(){
        copyFeedback.textContent = "Mensagem copiada. É só colar no WhatsApp.";
      }
      function fallback(){
        var area = document.createElement("textarea");
        area.value = currentMessage;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        try { document.execCommand("copy"); done(); }
        catch (error) { copyFeedback.textContent = "Não consegui copiar aqui. Use o botão do WhatsApp."; }
        document.body.removeChild(area);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(currentMessage).then(done).catch(fallback);
      } else {
        fallback();
      }
    });
  }
  updateQuote();
}
