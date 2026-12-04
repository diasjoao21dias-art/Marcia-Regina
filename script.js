(() => {
 document.documentElement.classList.add("js");
 const c=window.PORTAL_CONFIG||{}, menu=document.querySelector(".menu-toggle"), nav=document.querySelector(".nav");
 menu?.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",open?"Fechar menu":"Abrir menu")});
 nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu?.setAttribute("aria-expanded","false")}));
 const number=String(c.whatsapp||"").replace(/\D/g,""), hint=document.querySelector("[data-contact-hint]");
 document.querySelectorAll("[data-whatsapp]").forEach(a=>{if(number.length>=12){a.href=`https://wa.me/${number}?text=${encodeURIComponent("Olá! Gostaria de entrar em contato.")}`}else{a.href="#contato";a.addEventListener("click",e=>{e.preventDefault();if(hint){hint.textContent="WhatsApp ainda não configurado. Preencha o número autorizado no config.js antes de publicar.";hint.scrollIntoView({behavior:"smooth",block:"center"})}})}});
 document.querySelectorAll("[data-instagram]").forEach(a=>a.href=c.instagram||a.href);
 document.querySelectorAll("[data-youtube]").forEach(a=>a.href=c.youtube||a.href);
 const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
 const bar=document.querySelector(".scroll-progress"), update=()=>{const max=document.documentElement.scrollHeight-innerHeight;if(bar)bar.style.width=`${max>0?scrollY/max*100:0}%`};
 addEventListener("scroll",update,{passive:true});update();
 const els=document.querySelectorAll(".reveal");
 if("IntersectionObserver"in window){const ob=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");ob.unobserve(e.target)}}),{threshold:.12});els.forEach(el=>ob.observe(el))}else els.forEach(el=>el.classList.add("visible"));
})();
