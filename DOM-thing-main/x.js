const divthing = document.createElement("div")
const h1thing = document.createElement("h1")
const parthing = document.createElement("p")
const ul = document.createElement("ul")
const li = document.createElement("li");
const bt = document.createElement("button")
function generateRandomRgbColor() {
  const r = Math.floor(Math.random() * 256); // 0 to 255
  const g = Math.floor(Math.random() * 256); // 0 to 255
  const b = Math.floor(Math.random() * 256); // 0 to 255
  
  return `rgb(${r}, ${g}, ${b})`;
}
divthing.id = "myDiv"
document.body.appendChild(divthing)
h1thing.textContent = "Welcome to DOM homework"
divthing.appendChild(h1thing)
parthing.textContent = "This is your first DOM homework assignment"
divthing.appendChild(parthing)
myDiv.appendChild(ul)
document.body.appendChild(bt);
i = 1
while (i <= 3) {
    const li = document.createElement("li")
    li.textContent = "list item " + i
    ul.appendChild(li);
    i++
}
bt.type = "button"
bt.innerText = "click me trust if jur a nice person"
h1thing.className = "highlight"
h1thing.style.backgroundColor = "blue"
bt.addEventListener("click", function(){
    const li = document.createElement("li")
    li.textContent = "New List Item " + i
    ul.appendChild(li);
    li.style.color =  generateRandomRgbColor()
    i++
})
divthing.addEventListener("click", function(){
    divthing.style.backgroundColor = generateRandomRgbColor()
})
