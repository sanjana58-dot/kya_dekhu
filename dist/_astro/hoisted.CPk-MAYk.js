import{g as $,s as y}from"./hoisted.BOOtaAv_.js";import{a as v,u as L,c as M,b as x}from"./utils.Ce1WQaiv.js";let t=$();(!t.candidatePool||t.candidatePool.length===0)&&(t.candidatePool=v(t.seenMovies,t.preferences,30),y(t));const d=document.getElementById("cardDeck"),u=document.getElementById("emptyDeckState"),b=document.getElementById("confidenceValue"),m=document.getElementById("confidenceFill"),k=document.getElementById("unlockBanner");function w(){t.confidenceScore=M(t.seenMovies.size,t.likedMovies,t.dislikedMovies,t.preferences),y(t);const e=Math.round(t.confidenceScore*100);b&&(b.textContent=`${e}%`),m&&(m.style.width=`${e}%`),e>=80&&k&&k.classList.remove("hidden")}function h(){if(!d)return;if(t.candidatePool.length===0){d.style.display="none",u&&u.classList.remove("hidden");return}u&&u.classList.add("hidden"),d.style.display="block";const e=t.candidatePool.slice(0,3);d.innerHTML="",e.forEach((n,o)=>{const i=document.createElement("div");i.className=`swipe-card absolute inset-0 w-full h-full rounded-3xl overflow-hidden shadow-2xl border border-white/10 select-none bg-surface transition-all duration-300 ${o===0?"z-30 cursor-grab active:cursor-grabbing":o===1?"z-20 card-stack-back-1 pointer-events-none":"z-10 card-stack-back-2 pointer-events-none"}`,i.setAttribute("data-movie-id",n.id),i.setAttribute("data-index",o.toString()),i.innerHTML=`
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
              ${n.genres.map(s=>`<span class="px-2.5 py-0.5 bg-white/10 text-gray-200 text-[11px] font-medium rounded-md border border-white/5">${s}</span>`).join("")}
            </div>

            <p class="text-xs text-gray-300 line-clamp-3 leading-relaxed mt-1 font-normal opacity-90">
              ${n.plot}
            </p>
          </div>
        </div>
      `,d.appendChild(i)}),B()}function l(e){if(t.candidatePool.length===0)return;const n=t.candidatePool[0],o=d?.querySelector('[data-index="0"]');if(o){let i=0,s=0;e==="like"?i=600:e==="dislike"?i=-600:e==="skip"&&(s=-600),o.style.transition="transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 0.3s ease",o.style.transform=`translate(${i}px, ${s}px) rotate(${i*.05}deg)`,o.style.opacity="0"}setTimeout(()=>{if(t.seenMovies.add(n.id),e==="like"?t.likedMovies.add(n.id):e==="dislike"&&t.dislikedMovies.add(n.id),t.preferences=L(t.preferences,n,e),t.candidatePool.shift(),t.candidatePool.length<5){const i=v(t.seenMovies,t.preferences,30);t.candidatePool=[...t.candidatePool,...i]}w(),y(t),h()},280)}function B(){const e=d?.querySelector('[data-index="0"]');if(!e)return;let n=!1,o=0,i=0;const s=e.querySelector(".badge-like"),c=e.querySelector(".badge-nope"),p=e.querySelector(".badge-skip"),E=r=>{n=!0,o=r.clientX,i=r.clientY,e.style.transition="none",e.setPointerCapture(r.pointerId)},S=r=>{if(!n)return;const f=r.clientX-o,g=r.clientY-i,a=x(f,g);e.style.transform=`translate(${f}px, ${g}px) rotate(${a.rotation}deg)`,s&&(s.style.opacity=a.action==="like"?a.opacityBadge.toString():"0"),c&&(c.style.opacity=a.action==="dislike"?a.opacityBadge.toString():"0"),p&&(p.style.opacity=a.action==="skip"?a.opacityBadge.toString():"0")},P=r=>{if(!n)return;n=!1;const f=r.clientX-o,g=r.clientY-i,a=x(f,g);a.action?l(a.action):(e.style.transition="transform 0.3s ease-out",e.style.transform="translate(0px, 0px) rotate(0deg)",s&&(s.style.opacity="0"),c&&(c.style.opacity="0"),p&&(p.style.opacity="0"))};e.addEventListener("pointerdown",E),e.addEventListener("pointermove",S),e.addEventListener("pointerup",P)}window.addEventListener("keydown",e=>{e.key==="ArrowLeft"?l("dislike"):e.key==="ArrowRight"?l("like"):e.key==="ArrowUp"&&l("skip")});window.addEventListener("triggerSwipeAction",e=>{e.detail&&e.detail.action&&l(e.detail.action)});w();h();document.getElementById("btnDislike")?.addEventListener("click",()=>{window.dispatchEvent(new CustomEvent("triggerSwipeAction",{detail:{action:"dislike"}}))});document.getElementById("btnSkip")?.addEventListener("click",()=>{window.dispatchEvent(new CustomEvent("triggerSwipeAction",{detail:{action:"skip"}}))});document.getElementById("btnLike")?.addEventListener("click",()=>{window.dispatchEvent(new CustomEvent("triggerSwipeAction",{detail:{action:"like"}}))});
