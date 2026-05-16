const mensagens = [
  "1. Amo seu sorriso ❤️",
  "2. Amo como você me faz me sentir bem 🥰",
  "3. Amo conversar com você 💬",
  "4. Amo seus abraços 🤗",
  "5. Amo seu jeito espontâneo 😂",
  "6. Amo quando você cuida de mim 💖",
  "7. Amo passar tempo com você 🌸",
  "8. Amo seu olhar ✨",
  "9. Amo nossos momentos juntos 📸",
  "10. Amo você por inteiro ❤️"
];

const botao = document.getElementById("botao");
const mensagem = document.getElementById("mensagem");

let indice = 0;

botao.addEventListener("click", () => {

  mensagem.innerText = mensagens[indice];

  indice++;

  if(indice >= mensagens.length){
    indice = 0;
  }

});