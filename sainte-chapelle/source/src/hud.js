const shapes={
  sound:'<path d="M3 10v4m4-8v12m5-15v18m5-14v10m4-7v4"/>',
  mute:'<path d="M3 10v4m4-8v12m5-15v18m5-14v10m4-7v4M3 3l18 18"/>',
  photo:'<path d="M3 7h4l2-3h6l2 3h4a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13" r="4.25"/>',
  hide:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  expand:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',
  help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.7 2.7 0 1 1 4 2.25Q12 12 12 14m0 3h.01"/>',
  close:'<path d="m5 5 14 14M19 5 5 19"/>',
  left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',
  pin:'<path d="M19.5 9.5C19.5 16 12 22 12 22S4.5 16 4.5 9.5a7.5 7.5 0 1 1 15 0Z"/><circle cx="12" cy="9.5" r="2.6"/>',
  mouse:'<rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 6v4"/>',
  dawn:'<path d="M2 16h20M5 20h14M6 16a6 6 0 0 1 12 0M12 7V3M3 8l2 2m16-2-2 2"/>',
  noon:'<circle cx="12" cy="12" r="5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',
  evening:'<path d="M2 15h20M4 18h16M8 21h8M6 15a6 6 0 0 1 12 0M12 6V2M3 7l2 2m16-2-2 2"/>',
  night:'<path d="M20.6 15A9 9 0 0 1 9 3.4 9 9 0 1 0 20.6 15Z"/><path d="M17 3v6m-3-3h6"/>',
  grid:'<rect x="2" y="3" width="20" height="18" rx="1"/><path d="M8.6 3v18m6.8-18v18M2 9h20M2 15h20"/>',
  save:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="7.1" fill="currentColor" stroke="none"/>'
}
export const icon=name=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.48" stroke-linecap="round" stroke-linejoin="round">${shapes[name]}</svg>`
const tool=(id,label,shape)=>`<button type="button" id="${id}" title="${label}" aria-label="${label}">${icon(shape)}</button>`
const emblem=`<svg aria-hidden="true" class="emblem" viewBox="-27 -27 54 54" fill="none" stroke="currentColor" stroke-width=".95">
<circle r="24"/><circle r="21.5"/><circle r="4.1"/>${Array.from({length:12},(_,i)=>`<path transform="rotate(${i*30})" d="M0 -4 C-2 -8 -9 -14 0 -21.5 C9 -14 2 -8 0 -4Z M0 -10Q-3 -14 0 -18Q3 -14 0 -10Z M0 -24V-26"/>`).join('')}</svg>`
export const times=[6,12,18,22]
export const periods=['晨曦','正午','黄金落日','月夜烛火']
export function hud(){
  document.body.insertAdjacentHTML('beforeend',`
  <main id="overlay">
    <header>
      <div class="identity">${emblem}<div><h1>Sainte-Chapelle</h1><small>巴黎圣礼拜堂 <i></i> 上层礼拜堂</small></div></div>
      <nav aria-label="漫游工具">
        ${tool('music','开启管风琴 (M)','mute')}
        ${tool('photo','摄影模式 (P)','photo')}
        ${tool('hide','隐藏界面 (H)','hide')}
        ${tool('full','切换全屏 (F)','expand')}
        ${tool('help','操作指南 (?)','help')}
      </nav>
    </header>
    <div id="bottom">
      <div class="guide"><span class="keys"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd></span>移动<i></i>${icon('mouse')}拖动环视</div>
      <section class="solar" aria-label="太阳时间轴">
        <div class="time"><i></i><output id="display" for="hour">10:52</output><i></i></div>
        <div class="scrub"><div class="line"><b></b></div>
          <input type="range" min="360" max="1320" value="652" id="hour" aria-label="太阳时间">
        </div>
        <div class="presets">
        ${times.map((hour,i)=>`<button data-hour="${hour}" style="left:${(hour-6)/16*100}%">${icon(['dawn','noon','evening','night'][i])}<span>${periods[i]}</span></button>`).join('')}
        </div>
      </section>
      <div class="visits">${tool('prev','上一个视角','left')}<span>${icon('pin')}<output id="view">中殿</output></span>${tool('next','下一个视角','right')}</div>
    </div>
    <div id="framing"></div>
    <div id="photoTools">
      ${tool('exit','退出摄影 (P)','close')}
      <label>视角 <input type="range" min="26" max="94" value="72" id="fov" aria-label="垂直视角"><output id="degrees">72°</output></label>
      ${tool('save','保存无界面图片 (Enter)','save')}
      ${tool('grid','三分构图线 (G)','grid')}
    </div>
    <div id="joystick" aria-label="拖动摇杆移动"><span></span></div>
  </main>
  <dialog aria-labelledby="guideTitle">
    ${tool('close','关闭操作指南','close')}
    <h2 id="guideTitle">漫游指南</h2>
    <dl>
      <dt>移动</dt><dd>W A S D 或方向键，按住 Shift 加速。触屏使用左侧摇杆。</dd>
      <dt>环视</dt><dd>拖动画面，滚轮变焦。按 R 回到中殿，数字 1–5 切换视角。</dd>
      <dt>日照</dt><dd>拖动时间轴或点选四个时段。按 M 开关管风琴。</dd>
      <dt>摄影</dt><dd>P 进入或退出，G 切换构图线，Q / E 降低或升高机位，Enter 保存无界面 PNG。</dd>
      <dt>沉浸</dt><dd>F 全屏，H 隐藏或恢复界面。隐藏后也可轻点画面恢复。</dd>
    </dl>
    <details><summary>关于彩窗与音乐</summary>
      <p>长窗故事画面取自实拍，经裁切重排。管风琴音乐由浏览器实时合成。</p>
      <p>摄影 Miguel Hermoso Cuesta · Diego Delso, delso.photo · CC BY-SA</p>
      <a id="credits" href="./glass/credits.txt" target="_blank" rel="noopener">查看原片与授权说明</a>
    </details>
  </dialog>
  <div id="notice" role="status"></div>`)
  if(window.embeddedCredits)document.querySelector('#credits').href=URL.createObjectURL(new Blob([window.embeddedCredits],{type:'text/plain;charset=utf-8'}))
}
