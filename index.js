const wishes = [
  "May god blese you with more than you deserve🎁",
  "May 2027 bring you lots of smiles 😊",
  "Wishing you success in everything ✨",
  "May all your dreams come true 🌟",
  "Stay happy, stay sweet 💛"
];

const btn= document.querySelector("button");
const list= document.createElement("ul");
list.style.cssText = "color: white; font-size:1.2rem; list-style:none; padding:0; text-align:center;";
btn.after(list);

btn.addEventListener("click",()=>{
    list.innerHTML = wishes.map(w=> `<li>${w}</li>`).join("");
});