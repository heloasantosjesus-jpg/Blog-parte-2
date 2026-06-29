// ==========================================
// INTERAÇÃO DOS BOTÕES DO SHINJI
// ==========================================

// Seleciona o botão de Like do Shinji
const botaoLikeShinji = document.querySelector("#btn-like-shinji");
botaoLikeShinji.addEventListener("click", cliqueLikeShinji);

function cliqueLikeShinji() {
    let texto = botaoLikeShinji.querySelector("span");
    texto.textContent++; // Soma +1 ao contador
}

// Seleciona o botão de Dislike do Shinji
const botaoDislikeShinji = document.querySelector("#btn-dislike-shinji");
botaoDislikeShinji.addEventListener("click", cliqueDislikeShinji);

function cliqueDislikeShinji() {
    let texto = botaoDislikeShinji.querySelector("span");
    texto.textContent++; // Soma +1 ao contador
}

// ==========================================
// INTERAÇÃO DOS BOTÕES DA REI AYANAMI
// ==========================================

// Seleciona o botão de Like da Rei
const botaoLikeRei = document.querySelector("#btn-like-rei");
botaoLikeRei.addEventListener("click", cliqueLikeRei);

function cliqueLikeRei() {
    let texto = botaoLikeRei.querySelector("span");
    texto.textContent++;
}

// Seleciona o botão de Dislike da Rei
const botaoDislikeRei = document.querySelector("#btn-dislike-rei");
botaoDislikeRei.addEventListener("click", cliqueDislikeRei);

function cliqueDislikeRei() {
    let texto = botaoDislikeRei.querySelector("span");
    texto.textContent++;
}

// ==========================================
// INTERAÇÃO DOS BOTÕES DA ASUKA
// ==========================================

// Seleciona o botão de Like da Asuka
const botaoLikeAsuka = document.querySelector("#btn-like-asuka");
botaoLikeAsuka.addEventListener("click", cliqueLikeAsuka);

function cliqueLikeAsuka() {
    let texto = botaoLikeAsuka.querySelector("span");
    texto.textContent++;
}

// Seleciona o botão de Dislike da Asuka
const botaoDislikeAsuka = document.querySelector("#btn-dislike-asuka");
botaoDislikeAsuka.addEventListener("click", cliqueDislikeAsuka);

function cliqueDislikeAsuka() {
    let texto = botaoDislikeAsuka.querySelector("span");
    texto.textContent++;
}