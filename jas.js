let inpt = document.querySelector("input");
let btn = document.querySelector("button");
let ul = document.querySelector("ul");

btn.addEventListener("click", function () {
  let item = document.createElement("li");
  item.innerText = inpt.value;
  ul.appendChild(item);
  inpt.value = "";

  let Dletebtn = document.createElement("button");
  Dletebtn.innerText = "Delete";
  Dletebtn.classList.add("delete");

  item.appendChild(Dletebtn);
});

ul.addEventListener("click", function (event) {
  if (event.target.classList.contains("delete")) {
    event.target.parentElement.remove();
  }
});
