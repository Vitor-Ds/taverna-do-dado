/* =========================================================
   TAVERNA DO DADO — script.js
   APIs utilizadas: Canvas API e Drag and Drop API
   ========================================================= */

/* ---------------------------------------------------------
   1) ROLADOR DE DADOS — Canvas API
   Desenha um d20 estilizado e anima o resultado da rolagem.
--------------------------------------------------------- */
const canvas = document.getElementById("diceCanvas");

if (canvas) {
  const ctx = canvas.getContext("2d");
  const size = canvas.width;
  const center = size / 2;
  const radius = center - 6;

  let rotation = 0;
  let rolling = false;

  function drawDie(value, angle) {
    ctx.clearRect(0, 0, size, size);

    ctx.save();
    ctx.translate(center, center);
    ctx.rotate(angle);

    // Corpo do dado
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#333333";
    ctx.stroke();

    // Facetas (linhas irradiando do centro, como um poliedro estilizado)
    const facetas = 10;
    ctx.strokeStyle = "#333333";
    ctx.lineWidth = 1;
    for (let i = 0; i < facetas; i++) {
      const a = (Math.PI * 2 * i) / facetas;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(radius * Math.cos(a), radius * Math.sin(a));
      ctx.stroke();
    }

    ctx.restore();

    // Número do resultado (não rotaciona, para ficar sempre legível)
    ctx.fillStyle = "#000000";
    ctx.font = "bold 46px Georgia, serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(String(value), center, center);
  }

  drawDie(20, rotation);

  function rollDice() {
    if (rolling) return;
    rolling = true;

    const totalFrames = 24;
    let frame = 0;

    const spin = setInterval(() => {
      frame++;
      rotation += 0.9;
      const tempValue = Math.floor(Math.random() * 20) + 1;
      drawDie(tempValue, rotation);

      if (frame >= totalFrames) {
        clearInterval(spin);
        const finalValue = Math.floor(Math.random() * 20) + 1;
        drawDie(finalValue, rotation);
        rolling = false;
      }
    }, 45);
  }

  canvas.addEventListener("click", rollDice);
  canvas.setAttribute("tabindex", "0");
  canvas.setAttribute("role", "button");
  canvas.setAttribute("aria-label", "Rolar dado de vinte lados");
  canvas.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      rollDice();
    }
  });

  const rollButton = document.getElementById("rollButton");
  if (rollButton) rollButton.addEventListener("click", rollDice);
}

/* ---------------------------------------------------------
   2) MONTAGEM DO GRUPO — Drag and Drop API
   Arraste uma classe até um dos slots do grupo de aventureiros.
--------------------------------------------------------- */
const classItems = document.querySelectorAll(".classe-arrastavel");
const slots = document.querySelectorAll(".slot-grupo");

classItems.forEach((item) => {
  item.addEventListener("dragstart", (e) => {
    e.dataTransfer.setData("text/plain", item.textContent.trim());
    e.dataTransfer.effectAllowed = "copy";
  });
});

slots.forEach((slot) => {
  slot.addEventListener("dragover", (e) => {
    e.preventDefault(); // necessário para permitir o drop
    e.dataTransfer.dropEffect = "copy";
  });

  slot.addEventListener("drop", (e) => {
    e.preventDefault();
    const classeNome = e.dataTransfer.getData("text/plain");
    slot.textContent = classeNome;
  });
});

const clearPartyButton = document.getElementById("limparGrupo");
if (clearPartyButton) {
  clearPartyButton.addEventListener("click", () => {
    slots.forEach((slot, i) => {
      slot.textContent = "Membro " + (i + 1) + " — arraste uma classe aqui";
    });
  });
}
