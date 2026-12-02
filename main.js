let icons = document.querySelectorAll(".score img");
let category = document.querySelectorAll(".score img + span");
let resultScore = document.querySelectorAll(".result-score");
let finalScore = document.querySelector(".final");
let scoresArray = [];

let LanguageSelector = document.getElementById("lang");
let lang;

let mainHead = document.getElementById("main-head");
let great = document.querySelector(".great");
let resultText = document.querySelector("#result-text");
let sum = document.getElementById("sum");

let page = document.body;

window.onload = (e) => {
  lang = LanguageSelector.value;
  fetchPage(lang);
  setPageDir(lang);
};

LanguageSelector.addEventListener("change", (e) => {
  // console.log(e.target.value);
  lang = e.target.value;
  // console.log(lang);
  fetchPage(lang);
  setPageDir(lang);
});

const fetchPage = (lang) => {
  fetch(`languages/${lang}.json`)
    .then((response) => {
      let data = response.json();
      return data;
    })
    .then((data) => {
      console.log(data);
      mainHead.innerHTML = data.head;
      great.innerHTML = data.great;
      resultText.innerHTML = data.text;
      sum.innerHTML = data.sum;

      data.result.forEach((e, i) => {
        icons[i].src = e.icon;
        category[i].innerHTML = e.category;
        resultScore[i].innerHTML = e.score;
        scoresArray.push(e.score);
      });

      // calculating the langauge
      let average = scoresArray.reduce((x, y) => x + y) / scoresArray.length;
      finalScore.innerHTML = average.toFixed();
    });
};

const setPageDir = (lang) => {
  lang === "ar"
    ? page.setAttribute("dir", "rtl")
    : page.setAttribute("dir", "ltr");
};

// fetch("data.json")
//   .then((response) => {
//     let data = response.json();
//     return data;
//   })
//   .then((data) => {
//     data.forEach((e, i) => {
//       icons[i].src = e.icon;
//       category[i].innerHTML = e.category;
//       resultScore[i].innerHTML = e.score;
//       scoresArray.push(e.score);
//     });

//     let average = scoresArray.reduce((x, y) => x + y) / scoresArray.length;
//     finalScore.innerHTML = average.toFixed();
//   });

// done el7
