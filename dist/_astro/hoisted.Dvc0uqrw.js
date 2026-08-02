import{g as d}from"./hoisted.D31ifUU8.js";import{f as p,a as m}from"./utils.B3UKxhWA.js";const x=d(),n=Math.round((x.confidenceScore||0)*100),s=document.getElementById("lockedView"),l=document.getElementById("unlockedView"),i=document.getElementById("lockedConfidencePct"),a=document.getElementById("lockedConfidenceFill");n<80?(s&&s.classList.remove("hidden"),i&&(i.textContent=`${n}%`),a&&(a.style.width=`${n}%`)):l&&l.classList.remove("hidden");const t=document.getElementById("recGrid");async function u(){if(!t)return;t.innerHTML=`
      <div class="col-span-full py-16 text-center flex flex-col items-center justify-center gap-3">
        <div class="w-10 h-10 border-4 border-netflixRed border-t-transparent rounded-full animate-spin"></div>
        <p class="text-xs text-gray-400 font-semibold tracking-wider uppercase">Fetching & Ranking Fresh TMDb Recommendations...</p>
      </div>
    `;const c=d(),r=await p(c,16);r.length===0?t.innerHTML=`
        <div class="col-span-full text-center py-16 glass-panel rounded-3xl p-8">
          <p class="text-lg text-gray-400">Swipe a few more movies to help calibrate your personalized recommendation grid!</p>
          <a href="/swipe" class="inline-block mt-4 px-6 py-2.5 bg-netflixRed text-white font-bold rounded-full shadow-glow">
            Start Swiping Now
          </a>
        </div>
      `:t.innerHTML=r.map(o=>{const e=o.movie;return`
          <div class="group glass-panel rounded-2xl overflow-hidden shadow-2xl border border-white/10 hover:border-netflixRed/50 transition-all duration-300 transform hover:-translate-y-2 flex flex-col justify-between">
            <div class="relative w-full h-80 overflow-hidden">
              <img
                src="${e.posterUrl}"
                alt="${e.title}"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=800&auto=format&fit=crop';"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent"></div>
              
              <!-- Match % Badge -->
              <div class="absolute top-3 left-3 bg-emerald-500/90 text-white font-extrabold text-xs px-3 py-1 rounded-full backdrop-blur-md shadow-lg border border-emerald-400/30 flex items-center gap-1">
                <span>🔥 ${o.matchPercentage}% MATCH</span>
              </div>

              <!-- Rating Badge -->
              <div class="absolute top-3 right-3 glass-pill text-amber-400 font-bold text-xs px-2.5 py-1 rounded-full">
                ★ ${e.imdbRating}
              </div>
            </div>

            <!-- Content Body -->
            <div class="p-5 flex-1 flex flex-col justify-between gap-3 bg-surface/90">
              <div>
                <div class="flex items-center justify-between text-xs text-gray-400 font-medium mb-1">
                  <span>${e.year} • ${m(e.runtime)}</span>
                  <span class="text-netflixRed font-semibold text-[11px]">${e.director}</span>
                </div>
                <h3 class="text-lg font-bold text-white leading-snug group-hover:text-netflixRed transition-colors">
                  ${e.title}
                </h3>
                <p class="text-xs text-emerald-400/90 font-medium italic mt-1">
                  💡 ${o.reason}
                </p>
              </div>

              <!-- Genres -->
              <div class="flex items-center gap-1.5 flex-wrap">
                ${e.genres.map(f=>`<span class="px-2 py-0.5 bg-white/5 text-gray-300 text-[10px] rounded border border-white/5">${f}</span>`).join("")}
              </div>

              <!-- Action Bar -->
              <div class="pt-2 border-t border-white/5 flex items-center justify-between gap-2">
                <a
                  href="https://www.youtube.com/results?search_query=${encodeURIComponent(e.title+" "+e.year+" trailer")}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex-1 inline-flex items-center justify-center gap-1.5 py-2 bg-white/10 hover:bg-netflixRed text-white text-xs font-bold rounded-xl transition-colors"
                >
                  <svg class="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                  Trailer
                </a>

                <a
                  href="https://www.google.com/search?q=where+to+watch+${encodeURIComponent(e.title)}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="px-3 py-2 bg-surface hover:bg-white/10 text-gray-300 hover:text-white text-xs font-semibold rounded-xl border border-white/10 transition-colors"
                  title="Where to watch"
                >
                  Watch
                </a>
              </div>
            </div>
          </div>
        `}).join("")}u();
