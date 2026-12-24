
let qr = null;

function generateQR() {
  const content = document.getElementById("content").value.trim();
  const size = Number(document.getElementById("size").value);
  const output = document.getElementById("qrcode");
  const status = document.getElementById("status");

  if (!content) {
    status.textContent = "ERREUR : CONTENU VIDE";
    return;
  }

  if (content.length > 2000) {
    status.textContent = "ERREUR : TEXTE TROP LONG";
    return;
  }

  output.innerHTML = "";

  qr = new QRCode(output, {
    text: content,
    width: size,
    height: size,
    colorDark: "#000000",
    colorLight: "#ffffff",
    correctLevel: QRCode.CorrectLevel.H
  });

  status.textContent = "QR CODE GÉNÉRÉ AVEC SUCCÈS";
}

function downloadQR() {
  const img = document.querySelector("#qrcode img");

  if (!img) {
    document.getElementById("status").textContent =
      "GÉNÈRE UN QR CODE AVANT";
    return;
  }

  const link = document.createElement("a");
  link.href = img.src;
  link.download = "LUNAR-QR.png";
  link.click();
}
