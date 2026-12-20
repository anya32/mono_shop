const home = new URL('../', document.currentScript.src).pathname;
const items = [
 {id:'ivory-tee', name:'Футболка Base', group:'Топы', sizes:['XS','S','M','L'], price:2490, color:'Молочный', description:'Футболка свободного кроя с круглым вырезом и плотным воротом.'},
 {id:'black-blazer', name:'Жакет Frame', group:'Жакеты', sizes:['S','M','L'], price:10990, color:'Чёрный', description:'Удлинённый жакет с прямой линией плеч и свободной посадкой.'},
 {id:'wide-trousers', name:'Брюки Line', group:'Брюки', sizes:['XS','S','M','L'], price:6490, color:'Графит', description:'Широкие брюки с высокой посадкой и мягкими складками спереди.'},
 {id:'straight-denim', name:'Джинсы Denim 01', group:'Брюки', sizes:['XS','S','M','L'], price:6990, color:'Тёмный индиго', description:'Джинсы из тёмного денима с прямыми штанинами и классической посадкой.'},
 {id:'soft-knit', name:'Джемпер Soft', group:'Топы', sizes:['S','M','L'], price:5990, color:'Тауп', description:'Объёмный джемпер с круглым воротом и рельефной вязкой.'},
 {id:'black-dress', name:'Платье Column', group:'Платья', sizes:['XS','S','M'], price:7990, color:'Чёрный', description:'Длинное платье без рукавов с лаконичным силуэтом.'},
 {id:'shoulder-bag', name:'Сумка Arc', group:'Аксессуары', sizes:['One Size'], price:5490, color:'Чёрный', description:'Компактная сумка на плечо с плотным корпусом и коротким ремнём.'},
];
const money = new Intl.NumberFormat('ru-RU', {style:'currency', currency:'RUB', maximumFractionDigits:0});
const app = document.querySelector('#app');
const slug = document.body.dataset.page;
let cart = [];
try { cart = JSON.parse(localStorage.getItem('mono-basket-v1') || '[]').filter(row => items.some(item => item.id === row.id && item.sizes.includes(row.size)) && Number.isInteger(row.quantity) && row.quantity > 0 && row.quantity <= 99); } catch {}
const count = () => cart.reduce((sum, row) => sum + row.quantity, 0);
function save() {
 try { localStorage.setItem('mono-basket-v1', JSON.stringify(cart)); } catch {}
 document.querySelector('#count').textContent = count();
}
const photo = (item, loading='lazy') => `<img class="photo" src="${home}assets/${item.id}.webp" width="443" height="443" loading="${loading}" decoding="async" alt="${item.name}, ${item.color}">`;
const href = item => home+'products/'+item.id+'.html';
const browse = `<a class="button" href="${home}#catalog">В каталог</a>`;
document.querySelector('header').innerHTML = `<div class="shell nav"><a class="brand" href="${home}" aria-label="MONO, главная">MONO<span>.</span></a><nav aria-label="Основная навигация"><a href="${home}#catalog">Каталог</a><a href="${home}about.html">О MONO</a><a href="${home}delivery.html">Доставка</a></nav><a class="basket" href="${home}cart.html">Корзина <span id="count">${count()}</span></a></div>`;
document.querySelector('footer').innerHTML = `<div class="shell footer"><a class="brand" href="${home}">MONO<span>.</span></a><div><a href="${home}about.html">О MONO</a><a href="${home}delivery.html">Доставка и оплата</a><a href="${home}contacts.html">Контакты</a><a href="${home}survey.html">Опрос и панель</a></div><small>Демонстрационный магазин одежды</small></div>`;
if(slug === 'home'){
 app.innerHTML = `<section class="hero shell"><div class="hero-copy"><p class="kicker">MONO / КОЛЛЕКЦИЯ 01</p><h1>Вещи,<br>которые<br><em>остаются.</em></h1><p>Семь вещей для гардероба, который легко собрать.</p><a class="button light" href="#catalog">Смотреть коллекцию</a></div><div class="hero-photo"><img src="${home}assets/hero.webp" width="443" height="443" fetchpriority="high" alt="Модель в чёрном жакете"></div></section>
 <section class="shell section" id="catalog"><div class="section-head"><h2>Каталог</h2><p id="results" aria-live="polite"></p></div><div class="filters"><label>Категория<select id="category"><option value="">Все категории</option>${[...new Set(items.map(i=>i.group))].map(i=>`<option>${i}</option>`).join('')}</select></label><label>Размер<select id="size"><option value="">Все размеры</option>${['XS','S','M','L','One Size'].map(i=>`<option>${i}</option>`).join('')}</select></label><button class="plain" id="reset" type="button">Сбросить</button></div><div id="grid" class="grid"></div></section>`;
 const category = document.querySelector('#category');
 const size = document.querySelector('#size');
 function filter(){
  const found = items.filter(i => (!category.value||i.group===category.value) && (!size.value||i.sizes.includes(size.value)));
  document.querySelector('#results').textContent = 'Найдено: '+found.length;
  document.querySelector('#grid').innerHTML = found.length ? found.map(i=>`<a class="card" href="${href(i)}">${photo(i)}<div class="card-info"><h3>${i.name}</h3><span>${money.format(i.price)}</span></div><p>${i.color}</p></a>`).join('') : '<p>По этим фильтрам ничего не найдено.</p>';
 }
 category.addEventListener('change',filter);
 size.addEventListener('change',filter);
 document.querySelector('#reset').addEventListener('click',()=>{category.value='';size.value='';filter();});
 filter();
} else if(slug === 'cart'){
 function renderCart(){
  const total = cart.reduce((sum,row)=>sum+items.find(i=>i.id===row.id).price*row.quantity,0);
  app.innerHTML = `<section class="shell section"><a class="crumb" href="${home}#catalog">Каталог</a><h1 class="page-title">Корзина</h1>${cart.length?`<div class="cart-layout"><div id="cart-lines">${cart.map((row,index)=>{const i=items.find(item=>item.id===row.id);return `<article class="cart-row"><a href="${href(i)}" aria-label="${i.name}">${photo(i)}</a><div><a class="item-name" href="${href(i)}">${i.name}</a><p>${i.color} · ${row.size}</p><div class="qty"><button data-index="${index}" data-change="-1" aria-label="Уменьшить количество">−</button><span>${row.quantity}</span><button data-index="${index}" data-change="1" aria-label="Увеличить количество" ${row.quantity>=99?'disabled':''}>+</button></div></div><div class="cart-price"><b>${money.format(i.price*row.quantity)}</b><button class="plain" data-index="${index}" data-change="remove">Удалить</button></div></article>`;}).join('')}</div><aside class="order"><h2>Итого</h2><strong>${money.format(total)}</strong><p>Демо-оформление. Оплата и отправка заказа отключены.</p><button class="button" id="checkout">Проверить оформление</button><p id="order-result" role="status"></p></aside></div>`:`<p>В корзине пока пусто.</p>${browse}`}</section>`;
  document.querySelector('#cart-lines')?.addEventListener('click',event=>{
   const b=event.target.closest('button[data-index]');
   if(!b)return;
   const index=Number(b.dataset.index);
   if(b.dataset.change==='remove') cart.splice(index,1);
   else {cart[index].quantity+=Number(b.dataset.change); if(cart[index].quantity===0)cart.splice(index,1);}
   save();renderCart();
   (document.querySelector(`button[data-index="${index}"][data-change="${b.dataset.change}"]`) || document.querySelector('.cart-row button, main .button'))?.focus();
  });
  document.querySelector('#checkout')?.addEventListener('click',()=>{document.querySelector('#order-result').textContent='Состав заказа проверен. Товары остаются в корзине.';});
 }
 renderCart();
} else if(items.some(i=>i.id===slug)){
 const i=items.find(item=>item.id===slug);
 app.innerHTML = `<section class="shell section"><a class="crumb" href="${home}#catalog">Каталог</a><div class="product-layout">${photo(i,'eager')}<div class="product-copy"><p class="kicker">${i.group}</p><h1 class="page-title">${i.name}</h1><p class="price">${money.format(i.price)}</p><p>${i.description}</p><p>Цвет: ${i.color}</p><form id="add"><fieldset><legend>Размер</legend><div class="sizes">${i.sizes.map((size,index)=>`<label><input type="radio" name="size" value="${size}" ${index===0?'required':''}><span>${size}</span></label>`).join('')}</div></fieldset><button class="button" type="submit">В корзину</button><p id="added" role="status"></p></form><a class="under" href="${home}delivery.html">Доставка и оплата</a></div></div></section>`;
 document.querySelector('#add').addEventListener('submit',event=>{
  event.preventDefault();
  const size=new FormData(event.currentTarget).get('size');
  if(!i.sizes.includes(size))return;
  const row=cart.find(r=>r.id===i.id&&r.size===size);
  if(row && row.quantity===99){document.querySelector('#added').textContent='В корзине уже 99 единиц этого размера.';return;}
  if(row) row.quantity++; else cart.push({id:i.id,size,quantity:1});
  save();
  document.querySelector('#added').innerHTML=`Добавлено. <a class="under" href="${home}cart.html">Открыть корзину</a>`;
 });
}
