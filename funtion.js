const countTable = document.getElementById('countTable');
const deBtn = document.getElementById('deBtn');
const reBtn = document.getElementById('reBtn');
const inBtn = document.getElementById('inBtn');

let count = 0;

inBtn.onclick = () => {
    count++
    countTable.textContent = count;
}

deBtn.onclick = () => {
    count--
    countTable.textContent = count;
}

reBtn.onclick = () => {
   count = 0;
   countTable.textContent = count;
   
}
