function showMessage() {
  document.getElementById('message').classList.remove('hidden');
}

const text = "Aku tahu aku salah. Aku membentak, dan itu menyakitkan. Aku nggak akan ulangi lagi.";
let i = 0;
function typeMessage() {
  if (i < text.length) {
    document.getElementById("typedMessage").innerHTML += text.charAt(i);
    i++;
    setTimeout(typeMessage, 50);
  }
}
typeMessage();

const today = new Date();
document.getElementById("date").innerText = "Disampaikan pada: " + today.toLocaleDateString("id-ID");
