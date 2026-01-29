const toppingsData=[
{name:'Patty',price:5},
{name:'Cheese',price:1},
{name:'Lettuce',price:0.5},
{name:'Tomato',price:0.5},
{name:'Bacon',price:2}
];

const toppingsDiv=document.getElementById('toppings');
const cart=document.getElementById('cart');
const totalEl=document.getElementById('total');
const bun=document.getElementById('bun');
const error=document.getElementById('error');
const checkout=document.getElementById('checkout');
const msg=document.getElementById('msg');
const historyEl=document.getElementById('history');

let selected=[];
let total=0;

toppingsData.forEach(t=>{
const b=document.createElement('button');
b.textContent=t.name+' ($'+t.price+')';
b.onclick=()=>{
b.classList.toggle('active');
if(selected.includes(t)) selected=selected.filter(x=>x!==t);
else selected.push(t);
update();
};
toppingsDiv.appendChild(b);
});

function update(){
cart.innerHTML='';
total=0;

if(bun.value){
const p=bun.selectedOptions[0].dataset.price;
add('Bun',p);
}

selected.forEach(t=>add(t.name,t.price));

totalEl.textContent=total.toFixed(2);
checkout.disabled=!bun.value||selected.length===0;
}

function add(name,price){
const li=document.createElement('li');
li.textContent=name+' - $'+price;
cart.appendChild(li);
total+=parseFloat(price);
}

bun.onchange=()=>{
error.textContent=bun.value?'':'Select a bun';
update();
};

checkout.onclick=()=>{
msg.textContent='Order placed!';
const h=JSON.parse(sessionStorage.getItem('history')||'[]');
h.push('$'+total.toFixed(2));
sessionStorage.setItem('history',JSON.stringify(h));
renderHistory();
};

document.getElementById('saveFav').onclick=()=>{
localStorage.setItem('fav',JSON.stringify({bun:bun.value,selected}));
msg.textContent='Favorite saved';
};

document.getElementById('repeatFav').onclick=()=>{
const f=JSON.parse(localStorage.getItem('fav'));
if(!f)return;
bun.value=f.bun;
selected=f.selected;
update();
};

function renderHistory(){
historyEl.innerHTML='';
const h=JSON.parse(sessionStorage.getItem('history')||'[]');
h.forEach(x=>{
const li=document.createElement('li');
li.textContent=x;
historyEl.appendChild(li);
});
}

document.getElementById('loginBtn').onclick=()=>{
const name=document.getElementById('username').value;
sessionStorage.setItem('user',name);
document.getElementById('welcome').textContent='Welcome '+name;
};

renderHistory();
update();
