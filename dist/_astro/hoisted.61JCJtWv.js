import{g as $,f as I,a as D,s as x}from"./hoisted.D31ifUU8.js";import{b as C,r as A,g as w,u as T,c as X,d as m}from"./utils.B3UKxhWA.js";let t=$(),c=1;function E(e){const o=t.seenMovies||new Set,n=new Set,a=[];return e.forEach(i=>{!o.has(i.id)&&!n.has(i.id)&&(n.add(i.id),a.push(i))}),a}async function S(){const e=document.getElementById("deckLoadingState");try{if(c===1)await C(),c=3;else{const n=await I(c),a=await D(c);c+=1;const i=[...n,...a];i.length>0&&A(i)}const o=w(t.seenMovies,t.preferences,30);t.candidatePool=E([...t.candidatePool||[],...o]),x(t),e&&e.classList.add("hidden"),b()}catch(o){console.warn("TMDb async batch error:",o),e&&e.classList.add("hidden"),b()}}S();const r=document.getElementById("cardDeck"),y=document.getElementById("emptyDeckState"),h=document.getElementById("confidenceValue"),v=document.getElementById("confidenceFill"),k=document.getElementById("unlockBanner");function L(){t.confidenceScore=X(t.seenMovies.size,t.likedMovies,t.dislikedMovies,t.preferences),x(t);const e=Math.round(t.confidenceScore*100);h&&(h.textContent=`${e}%`),v&&(v.style.width=`${e}%`),e>=80&&k&&k.classList.remove("hidden")}function b(){if(!r)return;const e=document.getElementById("deckLoadingState");if(t.candidatePool.length===0){if(e&&!e.classList.contains("hidden"))return;r.style.display="none",y&&y.classList.remove("hidden");return}e&&e.classList.add("hidden"),y&&y.classList.add("hidden"),r.style.display="block";const o=t.candidatePool.slice(0,3);r.innerHTML="",o.forEach((n,a)=>{const i=document.createElement("div");i.className=`swipe-card absolute inset-0 w-full h-full rounded-3xl overflow-hidden shadow-2xl border border-white/10 select-none bg-surface transition-all duration-300 ${a===0?"z-30 cursor-grab active:cursor-grabbing":a===1?"z-20 card-stack-back-1 pointer-events-none":"z-10 card-stack-back-2 pointer-events-none"}`,i.setAttribute("data-movie-id",n.id),i.setAttribute("data-index",a.toString()),i.innerHTML=`
        <div class="relative w-full h-full">
          <img
            src="${n.posterUrl}"
            alt="${n.title}"
            class="w-full h-full object-cover object-center"
            onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=800&auto=format&fit=crop';"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent"></div>
          <div class="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent"></div>

          <div class="badge-like absolute top-8 left-8 border-4 border-emerald-500 text-emerald-400 font-extrabold text-2xl px-4 py-1.5 rounded-2xl tracking-widest transform -rotate-12 opacity-0 transition-opacity pointer-events-none shadow-glow">
            LIKE
          </div>

          <div class="badge-nope absolute top-8 right-8 border-4 border-netflixRed text-netflixRed font-extrabold text-2xl px-4 py-1.5 rounded-2xl tracking-widest transform rotate-12 opacity-0 transition-opacity pointer-events-none shadow-glow">
            NOPE
          </div>

          <div class="badge-skip absolute top-20 left-1/2 -translate-x-1/2 border-4 border-sky-400 text-sky-300 font-extrabold text-xl px-4 py-1 rounded-2xl tracking-widest opacity-0 transition-opacity pointer-events-none shadow-glow">
            SKIP
          </div>

          <div class="absolute bottom-0 left-0 right-0 p-6 flex flex-col justify-end gap-3 pointer-events-none">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="glass-pill px-2.5 py-1 rounded-full text-xs font-bold text-amber-400 flex items-center gap-1">
                ★ ${n.imdbRating}
              </span>
              <span class="glass-pill px-2.5 py-1 rounded-full text-xs font-semibold text-gray-300">
                ${n.year}
              </span>
              <span class="glass-pill px-2.5 py-1 rounded-full text-xs font-semibold text-gray-300">
                ${Math.floor(n.runtime/60)}h ${n.runtime%60}m
              </span>
            </div>

            <div>
              <h2 class="text-3xl font-extrabold text-white tracking-tight leading-none drop-shadow-md">
                ${n.title}
              </h2>
              <p class="text-xs font-medium text-gray-400 mt-1">
                Directed by <span class="text-gray-200">${n.director}</span>
              </p>
            </div>

            <div class="flex items-center gap-1.5 flex-wrap">
              ${n.genres.map(l=>`<span class="px-2.5 py-0.5 bg-white/10 text-gray-200 text-[11px] font-medium rounded-md border border-white/5">${l}</span>`).join("")}
            </div>

            <p class="text-xs text-gray-300 line-clamp-3 leading-relaxed mt-1 font-normal opacity-90">
              ${n.plot}
            </p>
          </div>
        </div>
      `,r.appendChild(i)}),Y()}function p(e){if(t.candidatePool.length===0)return;const o=t.candidatePool[0],n=r?.querySelector('[data-index="0"]');if(n){let a=0,i=0;e==="like"?a=600:e==="dislike"?a=-600:e==="skip"&&(i=-600),n.style.transition="transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 0.3s ease",n.style.transform=`translate(${a}px, ${i}px) rotate(${a*.05}deg)`,n.style.opacity="0"}setTimeout(()=>{if(t.seenMovies.add(o.id),e==="like"?t.likedMovies.add(o.id):e==="dislike"&&t.dislikedMovies.add(o.id),t.preferences=T(t.preferences,o,e),t.candidatePool.shift(),t.candidatePool.length<5){const a=w(t.seenMovies,t.preferences,30);t.candidatePool=E([...t.candidatePool,...a]),S()}L(),x(t),b()},280)}function Y(){const e=r?.querySelector('[data-index="0"]');if(!e)return;let o=!1,n=0,a=0;const i=e.querySelector(".badge-like"),l=e.querySelector(".badge-nope"),f=e.querySelector(".badge-skip"),M=d=>{o=!0,n=d.clientX,a=d.clientY,e.style.transition="none",e.setPointerCapture(d.pointerId)},P=d=>{if(!o)return;const g=d.clientX-n,u=d.clientY-a,s=m(g,u);e.style.transform=`translate(${g}px, ${u}px) rotate(${s.rotation}deg)`,i&&(i.style.opacity=s.action==="like"?s.opacityBadge.toString():"0"),l&&(l.style.opacity=s.action==="dislike"?s.opacityBadge.toString():"0"),f&&(f.style.opacity=s.action==="skip"?s.opacityBadge.toString():"0")},B=d=>{if(!o)return;o=!1;const g=d.clientX-n,u=d.clientY-a,s=m(g,u);s.action?p(s.action):(e.style.transition="transform 0.3s ease-out",e.style.transform="translate(0px, 0px) rotate(0deg)",i&&(i.style.opacity="0"),l&&(l.style.opacity="0"),f&&(f.style.opacity="0"))};e.addEventListener("pointerdown",M),e.addEventListener("pointermove",P),e.addEventListener("pointerup",B)}window.addEventListener("keydown",e=>{e.key==="ArrowLeft"?p("dislike"):e.key==="ArrowRight"?p("like"):e.key==="ArrowUp"&&p("skip")});window.addEventListener("triggerSwipeAction",e=>{e.detail&&e.detail.action&&p(e.detail.action)});L();b();document.getElementById("btnDislike")?.addEventListener("click",()=>{window.dispatchEvent(new CustomEvent("triggerSwipeAction",{detail:{action:"dislike"}}))});document.getElementById("btnSkip")?.addEventListener("click",()=>{window.dispatchEvent(new CustomEvent("triggerSwipeAction",{detail:{action:"skip"}}))});document.getElementById("btnLike")?.addEventListener("click",()=>{window.dispatchEvent(new CustomEvent("triggerSwipeAction",{detail:{action:"like"}}))});
