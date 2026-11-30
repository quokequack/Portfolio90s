(() => {
  const { components } = window.PortfolioTV90;

  function About() {
    return /* HTML */ `
      <section id="sobre" style="padding: clamp(96px, 11vw, 150px) 0; background: #F3C6F0; position: relative; overflow: hidden">
        <div class="wrap">
          <p class="reveal" style="margin: 0 0 20px"><span class="osd">CH01 · SOBRE MIM</span></p>
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 440px), 1fr)); gap: 48px; align-items: start">

            <div class="window tune">
              ${components.WindowTitleBar('sobre_mim.txt')}
              <div style="padding: clamp(24px, 3vw, 36px); display: flex; flex-direction: column; gap: 18px; font-size: 18px; line-height: 1.65">
                <h2 class="vt rgb" style="margin: 0 0 4px; font-size: clamp(44px, 5vw, 64px); line-height: 0.95">MALUZINHA</h2>
                <p style="margin: 0">Sou desenvolvedora de software na <strong>G4F</strong>, onde trabalho com Laravel e Vue.js, prestando serviço ao Tribunal de Justiça de Alagoas.</p>
                <p style="margin: 0">Graças ao diploma técnico, consegui emprego cedo na área e estou atualmente (quase) concluindo o bacharelado em Sistemas de Informação.</p>
                <p style="margin: 0">Fora da tela: sou meio apaixonada por One Piece, O Senhor dos Anéis e Cup Noodles.</p>
                <p class="vt" style="margin: 0; font-size: 22px; color: #B0124F">dev/null</p>
              </div>
            </div>

            <div style="display: flex; flex-direction: column; gap: 32px">
              <!-- CD + tracklist -->
              <div class="window tune">
                ${components.WindowTitleBar('stack.cd — tocando agora')}
                <div style="padding: clamp(24px, 3vw, 32px); display: flex; flex-wrap: wrap; gap: 28px; align-items: center">
                  <div aria-hidden="true" class="spin-cd" style="width: 170px; height: 170px; flex-shrink: 0; border-radius: 999px; border: 2.5px solid #120A0E; background: conic-gradient(#E9D3E4, #F7B9DA, #CFEAF7, #E9D3E4, #F3C6F0, #D7F5E6, #E9D3E4); display: flex; align-items: center; justify-content: center">
                    <div style="width: 56px; height: 56px; border-radius: 999px; background: #D9B8CF; border: 2px solid #120A0E; display: flex; align-items: center; justify-content: center"><div style="width: 20px; height: 20px; border-radius: 999px; background: #FFF6FA; border: 2px solid #120A0E"></div></div>
                  </div>
                  <ol class="vt" style="margin: 0; padding: 0; list-style: none; font-size: 22px; line-height: 1.35; flex: 1 1 200px; min-width: 0">
                    <li>01 · Laravel <span style="float: right">PHP</span></li>
                    <li>02 · Vue.js + Vuetify <span style="float: right">JS</span></li>
                    <li>03 · JavaScript / TypeScript</li>
                    <li>04 · MySQL · SQLite</li>
                    <li>05 · Python · Pandas</li>
                    <li>06 · Bootstrap</li>
                    <li>07 · Git · GitLab</li>
                    <li style="color: #B0124F">08 · Notion (faixa bônus)</li>
                  </ol>
                </div>
                <div style="padding: 0 clamp(24px, 3vw, 32px) 24px; display: flex; gap: 10px; align-items: center">
                  <span class="vt" style="font-size: 20px">◀◀</span>
                  <span class="vt" style="font-size: 20px; color: #B0124F">▶</span>
                  <span class="vt" style="font-size: 20px">▶▶</span>
                  <div aria-hidden="true" style="flex: 1; height: 12px; border: 2px solid #120A0E; background: #FFE6F0"><div class="grow-x" style="height: 100%; width: 64%; background: var(--pink)"></div></div>
                  <span class="vt" style="font-size: 20px">02:47</span>
                </div>
              </div>
              <div class="reveal" style="position: relative; align-self: center; width: min(100%, 380px)">
                <img src="./assets/images/radio.png" alt="" class="png bob" style="width: 100%; --r: -4deg">
                <span class="vt wobble" style="position: absolute; right: 0; top: 8%; font-size: 22px; padding: 4px 12px; background: #39FF5A; border: 2.5px solid #120A0E; max-width: 92%; line-height: 1.1">♪ tocando agora: Cigaro — System of a Down</span>
              </div>
            </div>

          </div>
        </div>
      </section>
    `;
  }

  Object.assign(components, { About });
})();
