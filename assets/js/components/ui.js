(() => {
  const { components, data, utils } = window.PortfolioTV90;

  const { escapeHtml, pad } = utils;

  function ColorBars({ animate = false } = {}) {
    return /* HTML */ `
      <div class="bars${animate ? ' bar-grow' : ''}">${data.colors.map((color) => `<span style="background: ${escapeHtml(color)}"></span>`).join('')}</div>
    `;
  }
  function WindowTitleBar(title) {
    return /* HTML */ `
      <div class="titlebar">
        <span class="vt" style="font-size: 22px">${escapeHtml(title)}</span>
        <span style="display: flex; gap: 6px" aria-hidden="true"><span class="winbtn">_</span><span class="winbtn">□</span><span class="winbtn">x</span></span>
      </div>
    `;
  }
  function Cassette(project) {
    return /* HTML */ `
      <!-- fita VHS -->
      <div class="cassette" aria-hidden="true" style="margin-top: -40px; background: #2B2229; border: 2.5px solid #120A0E; border-radius: 12px; padding: 14px; box-shadow: 0 6px 0 #120A0E">
        <div style="background: #FFF6FA; border: 2px solid #120A0E; border-radius: 4px; overflow: hidden">
          <div style="height: 12px; background: ${escapeHtml(project.color)}; border-bottom: 2px solid #120A0E"></div>
          <div style="display: flex; justify-content: space-between; align-items: center; padding: 6px 12px; gap: 10px">
            <span class="marker" style="font-size: 26px; line-height: 1.1">${escapeHtml(project.name)}</span>
            <span class="vt" style="font-size: 18px">SP · 120</span>
          </div>
        </div>
        <div style="margin: 12px auto 0; width: 78%; height: 58px; background: #120A0E; border: 2px solid #4A3A45; border-radius: 10px; display: flex; align-items: center; justify-content: space-around; padding: 0 16px">
          <svg class="reel" width="40" height="40" viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="#EADFE5" stroke="#4A3A45" stroke-width="2"></circle><circle cx="20" cy="20" r="6" fill="#2B2229"></circle><path d="M20 3v10M20 27v10M3 20h10M27 20h10" stroke="#2B2229" stroke-width="3"></path></svg>
          <span style="flex: 1; height: 16px; margin: 0 8px; background: #3A2B34; border-radius: 4px"></span>
          <svg class="reel" width="40" height="40" viewBox="0 0 40 40"><circle cx="20" cy="20" r="12" fill="#EADFE5" stroke="#4A3A45" stroke-width="2"></circle><circle cx="20" cy="20" r="5" fill="#2B2229"></circle><path d="M20 8v7M20 25v7M8 20h7M25 20h7" stroke="#2B2229" stroke-width="3"></path></svg>
        </div>
      </div>
    `;
  }
  function ProjectCard(project, index) {
    return /* HTML */ `
      <a class="sleeve reveal" data-kind="${escapeHtml(project.kind)}" href="${escapeHtml(project.url)}" target="_blank" rel="noopener noreferrer" style="padding: 22px; gap: 18px; margin-top: 16px">
        ${Cassette(project)}
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 12px">
          <span class="vt" style="font-size: 22px">FITA <span class="num">${pad(index + 1)}</span> · ${escapeHtml(project.category)}</span>
          <span class="vt" style="font-size: 22px; color: #B0124F">▶ GitHub</span>
        </div>
        <p style="margin: 0; font-size: 16px; line-height: 1.6; color: #3A1F2C; flex-grow: 1">${escapeHtml(project.description)}</p>
        <div style="display: flex; flex-wrap: wrap; gap: 8px">

          ${project.tags.map((tag) => `<span class="vt" style="font-size: 18px; padding: 2px 10px; border: 2px solid #120A0E; background: #FFE6F0">${escapeHtml(tag)}</span>`).join('\n')}

        </div>
      </a>
    `;
  }
  function EducationCard(course) {
    return /* HTML */ `
      <article class="tune" style="background: #EADFE5; border: 3px solid #120A0E; border-radius: 28px; padding: 18px; box-shadow: 8px 8px 0 #120A0E">
        <div style="background: #2E43D8; color: #FFFFFF; border: 3px solid #120A0E; border-radius: 22px / 26px; padding: 24px 28px; min-height: 300px; display: flex; flex-direction: column; gap: 10px; position: relative; overflow: hidden">
          <div style="display: flex; justify-content: space-between" class="vt"><span style="font-size: 30px">${escapeHtml(course.playback)}</span><span style="font-size: 30px">${escapeHtml(course.channel)}</span></div>
          <h3 class="vt" style="margin: 18px 0 0; font-size: clamp(36px, 4vw, 48px); line-height: 0.95; font-weight: 400">${escapeHtml(course.title)}</h3>
          <p class="vt" style="margin: 0; font-size: 24px">${escapeHtml(course.institution)}</p>
          <p style="margin: 6px 0 0; font-size: 15px; line-height: 1.55">${escapeHtml(course.description)}</p>
          <p class="vt" style="margin: auto 0 0; font-size: 24px">${escapeHtml(course.period)}${course.ongoing ? ' <span class="blink">▮</span> EM ANDAMENTO' : ' · CONCLUÍDO ✓'}</p>
          <div aria-hidden="true" style="position: absolute; inset: 0; pointer-events: none; background: repeating-linear-gradient(0deg, rgba(18,10,14,0.16) 0 2px, transparent 2px 4px)"></div>
        </div>
        <div aria-hidden="true" style="display: flex; justify-content: space-between; align-items: center; padding: 12px 8px 0"><span class="px" style="font-size: 10px">QUOKE VCR</span><span style="width: 110px; height: 14px; border: 2px solid #120A0E; border-radius: 3px; background: #2B2229"></span></div>
      </article>
    `;
  }
  function SocialKey(link) {
    return /* HTML */ `
      <a class="key" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer"><span class="vt" style="font-size: 30px; line-height: 1">${escapeHtml(link.key)}</span><span style="font-weight: 700; font-size: 16px">${escapeHtml(link.label)}</span><span class="vt" style="font-size: 16px">${escapeHtml(link.handle)}</span></a>
    `;
  }

  function ExperienceRow(experience, last = false) {
    return /* HTML */ `
      <article class="guide-row"${last ? ' style="border-bottom: 0"' : ''}>
        <div>
          <p class="vt" style="margin: 0; font-size: 26px">${escapeHtml(experience.period)}</p>
          ${experience.active ? `<p class="vt" style="margin: 8px 0 0; font-size: 20px; display: inline-flex; align-items: center; gap: 8px; padding: 2px 10px; background: #E0183A; color: #FFFFFF; border: 2px solid #120A0E"><span class="blink" style="width: 8px; height: 8px; border-radius: 999px; background: #FFFFFF; display: inline-block"></span>NO AR</p>` : `<p class="vt" style="margin: 8px 0 0; font-size: 20px; display: inline-block; padding: 2px 10px; background: #F3C6F0; border: 2px solid #120A0E">REPRISE</p>`}
        </div>
        <div>
          <h3 style="margin: 0; font-size: 24px; font-weight: 700">${escapeHtml(experience.title)}</h3>
          <p style="margin: 6px 0 0; font-size: 17px; color: #4A2A38">${escapeHtml(experience.organization)}</p>
        </div>
        <div>
          <p style="margin: 0; font-size: 16px; line-height: 1.6">${escapeHtml(experience.description)}</p>
          ${experience.skills.length ? `<div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px">${experience.skills.map((skill) => `<span class="chip">${escapeHtml(skill)}</span>`).join('')}</div>` : ''}
        </div>
      </article>
    `;
  }

  Object.assign(components, {
    ColorBars,
    WindowTitleBar,
    Cassette,
    ProjectCard,
    EducationCard,
    SocialKey,
    ExperienceRow,
  });
})();
