/* Global UI controller: navigation, cart storage, product cards and reusable footer/header. */
const CART='jf_gallery_cart_v2';
const $=(s,c=document)=>c.querySelector(s); const $$=(s,c=document)=>[...c.querySelectorAll(s)];
function getCart(){try{return JSON.parse(localStorage.getItem(CART))||[]}catch(e){return[]}}
function saveCart(c){localStorage.setItem(CART,JSON.stringify(c)); updateCartCount(); renderMiniCart()}
function addCart(id,size='A4',qty=1){const c=getCart(); const found=c.find(i=>i.id===id&&i.size===size); found?found.qty+=qty:c.push({id,size,qty}); saveCart(c); openCart()}
function total(){return getCart().reduce((s,i)=>s+unit(product(i.id),i.size)*i.qty,0)}
function header(){return `<a class="skip" href="#main">Skip to content</a><div class="topbar"><span>Free shipping across Australia over $300</span><a href="shop.html?filter=Limited Editions">View limited editions ↗</a></div><header class="header"><a class="brand" href="index.html"><span>J. Fletcher Art</span><small>Fine Art Photography</small></a><nav class="nav"><a href="shop.html">Shop</a><a href="shop.html?filter=Limited Editions">Limited Editions</a><a href="about.html">The Artist</a><a href="journal.html">Journal</a><a href="contact.html">Contact</a></nav><div class="actions"><button data-search aria-label="Search">⌕</button><a href="account.html" aria-label="Account">♙</a><button data-cart-open aria-label="Cart">Bag <b data-count>0</b></button><button class="hamb" data-menu>Menu</button></div></header><div class="mobile" hidden><a href="shop.html">Shop all prints</a><a href="shop.html?filter=Nature">Nature</a><a href="shop.html?filter=Portraits">Portraits</a><a href="shop.html?filter=Urban">Urban</a><a href="shop.html?filter=Limited Editions">Limited Editions</a><a href="about.html">The Artist</a><a href="contact.html">Contact</a></div><aside class="drawer" data-drawer aria-hidden="true"><button class="drawer-close" data-cart-close>×</button><p class="eyebrow">Your selection</p><h2>Shopping bag</h2><div data-mini-cart></div></aside><div class="shade" data-shade hidden></div>`}
function footer(){return `<footer class="footer"><div class="newsletter"><div><p class="eyebrow light">Collector notes</p><h2>New work, quietly shared.</h2></div><form><input type="email" placeholder="Email address" aria-label="Email address"><button>→</button></form></div><div class="footgrid"><div><a class="brand footbrand" href="index.html"><span>J. Fletcher Art</span><small>Fine Art Photography</small></a><p>Open and signed limited-edition photographic prints for considered interiors.</p></div><div><h3>Shop</h3><a href="shop.html">All prints</a><a href="shop.html?filter=Portraits">Portraits</a><a href="shop.html?filter=Nature">Nature</a><a href="shop.html?filter=Bundles">Print sets</a></div><div><h3>Information</h3><a href="about.html">About the artist</a><a href="journal.html">Print guide</a><a href="contact.html">Contact</a><a href="style-guide.html">Style guide</a></div><div><h3>Secure payments</h3><div class="cards"><span class="visa">VISA</span><span class="mc">●●</span><span class="amex">AMEX</span><span class="paypal">PayPal</span><span class="apple">Pay</span><span class="gpay">G Pay</span></div></div></div><div class="copyright">© 2026 J. Fletcher Art. Secure checkout · AUD pricing · Australia</div></footer>`}
function card(p){return `<article class="product-card"><a href="product.html?id=${p.id}" class="pc-img"><img src="${img(p.img,720,900)}" alt="${p.alt}" loading="lazy"><em>${p.edition}</em></a><div class="pc-row"><div><small>${p.cat}</small><h3><a href="product.html?id=${p.id}">${p.title}</a></h3></div><p>From ${money(unit(p,'A5'))}</p></div><div class="pc-actions"><span>A5 · A4 · A3</span><button onclick="addCart('${p.id}','A4')">Quick add A4 · ${money(unit(p,'A4'))}</button></div></article>`}
function renderMiniCart(){const mount=$('[data-mini-cart]'); if(!mount)return; const c=getCart(); if(!c.length){mount.innerHTML='<p>Your bag is empty.</p><a class="btn dark" href="shop.html">Browse prints</a>';return} mount.innerHTML=c.map(i=>{const p=product(i.id);return `<div class="mini"><img src="${img(p.img,160,200)}" alt=""><div><b>${p.title}</b><small>${i.size} · ${i.qty}</small></div><strong>${money(unit(p,i.size)*i.qty)}</strong></div>`}).join('')+`<div class="mini-total"><span>Total</span><b>${money(total())}</b></div><a class="btn dark wide" href="checkout.html">Checkout</a><a class="btn outline wide" href="cart.html">View bag</a>`}
function updateCartCount(){$$('[data-count]').forEach(e=>e.textContent=getCart().reduce((s,i)=>s+i.qty,0))}
function openCart(){$('[data-drawer]')?.classList.add('open'); $('[data-shade]').hidden=false} function closeCart(){$('[data-drawer]')?.classList.remove('open'); $('[data-shade]').hidden=true}
document.addEventListener('DOMContentLoaded',()=>{$('#site-header')?.insertAdjacentHTML('afterbegin',header()); $('#site-footer')?.insertAdjacentHTML('afterbegin',footer()); updateCartCount(); renderMiniCart(); initCollectionImageMotion(); $('[data-cart-open]')?.addEventListener('click',openCart); $('[data-cart-close]')?.addEventListener('click',closeCart); $('[data-shade]')?.addEventListener('click',closeCart); $('[data-menu]')?.addEventListener('click',()=>{const m=$('.mobile');m.hidden=!m.hidden});});


/* Explore collection cards gently rotate supporting images.
   This only runs on the homepage mosaic and respects reduced-motion users. */
function initCollectionImageMotion(){
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const pools = {
    'Nature': [
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb',
      'https://images.unsplash.com/photo-1493246507139-91e8fad9978e',
      'https://images.unsplash.com/photo-1519681393784-d120267933ba'
    ],
    'Portraits': [
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330',
      'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1'
    ],
    'Urban': [
      'https://images.unsplash.com/photo-1511818966892-d7d671e672a2',
      'https://images.unsplash.com/photo-1494526585095-c41746248156',
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72'
    ],
    'Objects': [
      'https://images.unsplash.com/photo-1452587925148-ce544e77e70d',
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32',
      'https://images.unsplash.com/photo-1495707902641-75cac588d2e9'
    ],
    'Digital': [
      'https://images.unsplash.com/photo-1549490349-8643362247b5',
      'https://images.unsplash.com/photo-1550859492-d5da9d8e45f3',
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee'
    ]
  };
  $$('.mosaic .tile').forEach((tile, tileIndex)=>{
    const title = tile.querySelector('h3')?.textContent.trim();
    const list = pools[title];
    const image = tile.querySelector('img');
    if(!list || !image) return;
    let step = 0;
    setInterval(()=>{
      step = (step + 1) % list.length;
      image.classList.add('is-fading');
      setTimeout(()=>{
        image.src = img(list[step], tile.classList.contains('wide') ? 1200 : 900, tile.classList.contains('small') ? 650 : 900);
        image.classList.remove('is-fading');
        image.classList.add('is-swapped');
        setTimeout(()=>image.classList.remove('is-swapped'), 650);
      }, 420);
    }, 5200 + tileIndex * 650);
  });
}
