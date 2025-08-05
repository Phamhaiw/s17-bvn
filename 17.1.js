let h1 = document.getElementById("h1");
let hide = document.getElementById("hide");
let show = document.getElementById("show");
hide.onclick = function () {
  h1.style.display = 'none';
};
show.onclick = function () {
  h1.style.display = 'block';
};