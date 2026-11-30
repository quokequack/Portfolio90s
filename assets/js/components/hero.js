(() => {
  const { components } = window.PortfolioTV90;

  function Hero() {
    return /* HTML */ `
      <section id="topo" class="dark" style="position: relative; padding: clamp(64px, 8vw, 110px) 0 clamp(72px, 8vw, 110px); overflow: hidden">
        <!-- cursor pixel flutuante -->
        <svg class="float" aria-hidden="true" viewBox="0 0 12 19" shape-rendering="crispEdges" style="position: absolute; left: 46%; top: 60px; width: 44px; height: 70px; z-index: 2"><polygon points="0,0 0,16 4,12 7,18 9,17 6,11 11,11" fill="#FFF6FA" stroke="#39FF5A" stroke-width="1.2"></polygon></svg>
        <svg aria-hidden="true" class="float" viewBox="0 0 24 24" style="position: absolute; left: 6%; top: 50px; width: 34px; height: 34px"><path d="M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z" fill="#39FF5A"></path></svg>
        <svg aria-hidden="true" class="float" viewBox="0 0 24 24" style="position: absolute; right: 5%; top: 120px; width: 26px; height: 26px; animation-delay: -2s"><path d="M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z" fill="#FF5FA2"></path></svg>
        <svg aria-hidden="true" class="float" viewBox="0 0 24 24" style="position: absolute; right: 42%; bottom: 60px; width: 30px; height: 30px; animation-delay: -3.5s"><path d="M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z" fill="#39FF5A"></path></svg>
        <!-- CD -->
        <div aria-hidden="true" class="spin-cd" style="position: absolute; left: -90px; bottom: 30px; width: 220px; height: 220px; border-radius: 999px; border: 2.5px solid #120A0E; background: conic-gradient(#E9D3E4, #F7B9DA, #CFEAF7, #E9D3E4, #F3C6F0, #D7F5E6, #E9D3E4); display: flex; align-items: center; justify-content: center">
          <div style="width: 70px; height: 70px; border-radius: 999px; background: #D9B8CF; border: 2px solid #120A0E; display: flex; align-items: center; justify-content: center"><div style="width: 26px; height: 26px; border-radius: 999px; background: #FFE6F0; border: 2px solid #120A0E"></div></div>
        </div>

        <div class="wrap">
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 440px), 1fr)); gap: clamp(56px, 7vw, 96px); align-items: center">

            <div style="position: relative; z-index: 3">
              <p style="margin: 0 0 28px; display: flex; flex-wrap: wrap; gap: 12px">
                <span class="osd" style="background: #2E43D8; color: #FFFFFF">▶ PLAY · CH01</span>
                <span class="osd" style="background: #39FF5A">● AO VIVO DE MACEIÓ, AL</span>
              </p>
              <h1 class="vt glitch" style="margin: 0; font-size: clamp(80px, 11vw, 160px); line-height: 0.8; letter-spacing: 0.01em">
                <span style="display: block">MARIA LUÍSA</span>
                <span style="display: block; color: var(--pink); -webkit-text-stroke: 1.5px #120A0E">ALAQUOKE</span>
              </h1>
              <p style="margin: 32px 0 0; max-width: 520px; font-size: clamp(18px, 2vw, 21px); line-height: 1.55">Desenvolvedora de software construindo sistemas web com <mark style="background: var(--pink); color: #120A0E; padding: 0 6px; font-weight: 700">Laravel + Vue.js</mark>. Técnica em Desenvolvimento de Sistemas pelo IFAL e estudante de Sistemas de Informação.</p>
              <div style="margin-top: 36px; display: flex; flex-wrap: wrap; gap: 14px">
                <a class="remote" href="#projetos" style="background: var(--pink); color: #120A0E; text-decoration: none">▶ ver projetos</a>
                <a class="remote" href="#contato" style="background: #EADFE5; color: #120A0E; text-decoration: none">☎ contato</a>
              </div>
              <p class="vt" style="margin: 40px 0 0; font-size: 24px; color: #39FF5A">SP <span style="margin-left: 14px"><span id="timecode">00:00:00</span></span> <span class="blink" style="margin-left: 14px; color: #FF5FA2">● REC</span></p>
            </div>

            <!-- TV -->
            ${components.Television()}

          </div>
        </div>
      </section>
    `;
  }

  Object.assign(components, { Hero });
})();
