//Select elemnts
const createBtn= document.getElementById('createBtn');
const cardContainer=document.getElementById('cardContainer');
const input=document.getElementById("cardText");

//adding event listener to button
createBtn.addEventListener('click', ()=>{
  const text=input.value.trim();
  if (text==="") {
    alert("Please enter some text");
    return;
  }
  //crete card element
  const card=document.createElement('div');
  card.classList.add('card');
  //set text inside card 
  card.textContent=text;

  //create delete button

  const deleteBtn=document.createElement('button');
  deleteBtn.textContent="Delete";
  deleteBtn.classList.add('deleteBtn');

  deleteBtn.addEventListener('click', ()=>{
    card.remove();
  });
  card.appendChild(deleteBtn);
  cardContainer.appendChild(card);
  //clear input field
  input.value="";
});