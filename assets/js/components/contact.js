(() => {
  const { components, data } = window.PortfolioTV90;

  function Contact() {
    return /* HTML */ `
      <section id="contato" class="dark" style="padding: clamp(96px, 11vw, 150px) 0 56px; position: relative; overflow: hidden">
        <svg class="float" aria-hidden="true" viewBox="0 0 12 19" shape-rendering="crispEdges" style="position: absolute; right: 8%; top: 80px; width: 40px; height: 64px"><polygon points="0,0 0,16 4,12 7,18 9,17 6,11 11,11" fill="#FFF6FA" stroke="#39FF5A" stroke-width="1.2"></polygon></svg>
        <div class="wrap">
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); gap: 64px; align-items: center">

            <div class="reveal">
              <p style="margin: 0 0 20px"><span class="osd">CH05 · CONTATO</span></p>
              <h2 class="vt glitch" style="margin: 0; font-size: clamp(72px, 10vw, 148px); line-height: 0.82">ME LIGA?</h2>
              <p style="margin: 28px 0 32px; font-size: 18px; line-height: 1.6; max-width: 460px">Oportunidades, projetos ou uma indicação de filme — é só discar. A linha fica aberta 24 horas.</p>
              <a class="remote" href="mailto:alaquoke@gmail.com" style="background: var(--pink); color: #120A0E; text-decoration: none; font-size: 26px; min-height: 56px">✉ alaquoke@gmail.com</a>
              <div style="position: relative; margin-top: 40px; width: min(100%, 320px)">
                <img src="./assets/images/telefone.png" alt="" class="png bob" style="width: 100%; --r: -6deg">
                <span class="vt blink" style="position: absolute; left: 4%; top: 6%; font-size: 26px; color: #39FF5A">trim trim!</span>
              </div>
            </div>

            <!-- celular flip -->
            <div class="tune" style="justify-self: center; width: 100%; max-width: 420px">
              <div style="background: #F49AC1; border: 3px solid #120A0E; border-radius: 44px 44px 18px 18px; padding: 22px 26px 26px; box-shadow: 10px 10px 0 #39FF5A; color: #120A0E">
                <div aria-hidden="true" style="width: 70px; height: 8px; margin: 0 auto 16px; border-radius: 8px; background: #120A0E; opacity: 0.7"></div>
                <div style="background: #FFE6F0; border: 3px solid #120A0E; border-radius: 14px; padding: 18px 20px; position: relative; overflow: hidden">
                  <div class="vt" style="display: flex; justify-content: space-between; font-size: 18px"><span>▂▄▆ QUOKE</span><span><span id="clock">--:--</span></span></div>
                  <p class="vt" style="margin: 14px 0 0; font-size: 34px; line-height: 1">DISCAR PARA…<span class="blink">_</span></p>
                  <p class="vt" style="margin: 6px 0 0; font-size: 20px; color: #4A2A38">escolha uma tecla</p>
                  <div aria-hidden="true" style="position: absolute; inset: 0; pointer-events: none; background: repeating-linear-gradient(0deg, rgba(18,10,14,0.06) 0 2px, transparent 2px 4px)"></div>
                </div>
                <div aria-hidden="true" style="height: 22px; margin: 16px -26px; background: #E585B2; border-top: 3px solid #120A0E; border-bottom: 3px solid #120A0E"></div>
                <nav aria-label="Redes sociais" style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px">
                  ${data.socialLinks.map(components.SocialKey).join('\n')}
                </nav>
              </div>
            </div>

          </div>

          ${components.Footer()}
        </div>
      </section>
    `;
  }

  Object.assign(components, { Contact });
})();
