const input = document.getElementById("input");
const button = document.getElementById("button");
button.addEventListener("click",function(){
  const li = document.createElement("li");
  li.textContent = input.value;
  document.getElementById("list").appendChild(li);
  input.value = "";
});
const deleteButton = document.getElementById("delete");
deleteButton.addEventListener("click",function(){
  document.getElementById("list").innerHTML = "";
  
})

