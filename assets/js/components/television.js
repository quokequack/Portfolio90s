(() => {
  const { components } = window.PortfolioTV90;

  function Television() {
    return /* HTML */ `
      <div style="position: relative; justify-self: center; width: 100%; max-width: 620px">
        <div aria-hidden="true" class="spin-slow" style="position: absolute; left: 8%; top: 6%; width: 84%; aspect-ratio: 1 / 1; border-radius: 999px; border: 3px dashed #39FF5A; opacity: 0.8"></div>
        <div aria-hidden="true" style="position: absolute; left: 18%; top: 16%; width: 64%; aspect-ratio: 1 / 1; border-radius: 999px; background: #FF5FA2; opacity: 0.22"></div>
        <div class="bob" style="position: relative; aspect-ratio: 1 / 1">
          <!-- tela -->
          <div role="img" aria-label="Televisão ligando com chuvisco e mostrando a foto de Maria Luísa" style="position: absolute; left: 17.4%; top: 33%; width: 50.2%; height: 42.6%; border-radius: 14% / 18%; overflow: hidden; background: #0E0A12">

            <!-- foto -->
            <div class="tv-photo" style="position: absolute; inset: 0; background: #FFB8D6; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; text-align: center; padding: 12px">
              <div style="position: absolute; inset: 8%; border: 2px dashed #120A0E; border-radius: 12px; opacity: 0.4"></div>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#120A0E" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></svg>
              <p class="vt" style="margin: 0; font-size: clamp(18px, 2.4vw, 26px)">[SUA FOTO AQUI]</p>
              <p class="vt" style="margin: 0; font-size: clamp(14px, 1.6vw, 18px); color: #4A2A38">imagem horizontal · 6:5</p>
            </div>

            <!-- chuvisco -->
            <div class="tv-noise" aria-hidden="true" style="position: absolute; inset: 0; overflow: hidden; background: #6E6670">
              <div class="tv-noise-inner" style="position: absolute; inset: -50%">
                <svg width="100%" height="100%" aria-hidden="true" style="display: block">
                  <filter id="tv90-chuvisco"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch"></feTurbulence><feColorMatrix type="saturate" values="0"></feColorMatrix><feComponentTransfer><feFuncR type="linear" slope="1.6" intercept="-0.3"></feFuncR><feFuncG type="linear" slope="1.6" intercept="-0.3"></feFuncG><feFuncB type="linear" slope="1.6" intercept="-0.3"></feFuncB></feComponentTransfer></filter>
                  <rect width="100%" height="100%" filter="url(#tv90-chuvisco)"></rect>
                </svg>
              </div>
            </div>

            <!-- OSD -->
            <p class="vt tv-ch" style="position: absolute; left: 6%; top: 5%; margin: 0; font-size: clamp(20px, 3vw, 30px); color: #39FF5A; text-shadow: 2px 2px 0 #120A0E">CH 02</p>
            <p class="vt tv-play" style="position: absolute; left: 6%; top: 5%; margin: 0; font-size: clamp(18px, 2.6vw, 26px); color: #FFFFFF; text-shadow: 2px 2px 0 #120A0E">PLAY ▶</p>
            <p class="vt tv-play" style="position: absolute; right: 6%; top: 5%; margin: 0; font-size: clamp(18px, 2.6vw, 26px); color: #FFFFFF; text-shadow: 2px 2px 0 #120A0E">SP</p>
            <p class="vt tv-play" style="position: absolute; left: 6%; bottom: 5%; margin: 0; font-size: clamp(14px, 2vw, 20px); color: #FFFFFF; text-shadow: 2px 2px 0 #120A0E">MARIA_LUISA.VHS</p>

            <!-- ligar/desligar -->
            <div class="tv-power" aria-hidden="true" style="position: absolute; inset: 0; background: #FFF6FA"></div>

            <!-- linhas de varredura + barra rolando + curvatura -->
            <div aria-hidden="true" style="position: absolute; inset: 0; pointer-events: none; background: repeating-linear-gradient(0deg, rgba(18,10,14,0.22) 0 2px, transparent 2px 4px)"></div>
            <div aria-hidden="true" class="roll" style="position: absolute; left: 0; right: 0; top: 0; height: 22%; pointer-events: none; background: rgba(255,246,250,0.08)"></div>
            <div aria-hidden="true" style="position: absolute; inset: 0; pointer-events: none; box-shadow: inset 0 0 40px rgba(14,10,18,0.75); border-radius: inherit"></div>
          </div>
          <img src="./assets/images/televisao.png" alt="" class="png" style="position: absolute; inset: 0; width: 100%; height: 100%">
        </div>
        <p class="vt" style="position: absolute; right: 2%; bottom: 6%; margin: 0; font-size: 22px; padding: 4px 12px; background: #39FF5A; color: #120A0E; border: 2.5px solid #120A0E; transform: rotate(-4deg)">CANAL 01 ✶</p>
      </div>
    `;
  }

  Object.assign(components, { Television });
})();
