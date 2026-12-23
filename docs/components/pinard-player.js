// @ts-nocheck
// Pinard maneuver: three stages with a short animation, shown in the breech RAPID card.
const studies = {
    pinard: { title: 'Pinard', frames: [12, 46, 70], starts: [0, 18, 22, 26, 30, 50, 56, 60, 64], cuts: [18, 56], last: 72, scope: 'Single-leg view · Maternal pelvis omitted',
        phases: [
            ['Contact', 'Two fingertips behind the extended knee.', 'The toes are beside the forehead. Two gloved fingertips meet the popliteal fossa.'],
            ['Flexion', 'The knee bends as the foot moves out and down.', 'The knee is flexed and the foot is moving below the knee, away from the chest.'],
            ['Release', 'The foot clears the buttocks, with support at the ankle.', 'The lower leg hangs below the buttocks with gloved fingers supporting the ankle.']
        ]
    }
};
export function mountPinard(root) {
    const id = 'pinard';
    const { title, frames, starts, cuts, last, scope, phases } = studies[id];
    const fps = 12;
    const stageAt = n => n < cuts[0] ? 0 : n < cuts[1] ? 1 : 2;
    const drawing = () => starts.findLastIndex(start => start <= n);
    root.classList.add('br-study', 'pn-study');
    root.innerHTML = `
  <div class="pn-modes" role="group" aria-label="${title} view">
   <button type="button" data-mode="art">Atlas</button>
   <button type="button" data-mode="motion">▶ Animation</button>
   <button type="button" data-mode="compare">All three</button>
  </div>
  <div class="pn-cue" aria-live="polite"></div>
  <div class="pn-stage">
   <div class="pn-print"><img class="br-source" alt=""><span class="pn-focus" aria-hidden="true"></span></div>
   <video muted playsinline hidden preload="metadata" aria-label="${title} illustrated sequence"></video>
   <button type="button" class="pn-zoom" aria-label="Enlarge current view">⤢</button>
  </div>
  <div class="pn-seek" hidden>
   <button type="button" class="pn-play">▶ Play</button>
   <input type="range" min="0" max="${last}" step="1" value="0" aria-label="Animation frame">
   <label><select aria-label="Playback speed"><option value="1">1×</option><option value="0.5">½×</option><option value="0.25">¼×</option></select></label>
  </div>
  <div class="pn-steps" role="group" aria-label="Maneuver stages"></div>
  <div class="pn-jog" hidden>
   <button type="button" aria-label="Previous drawing">‹ Previous</button>
   <output>1 / ${starts.length}</output>
   <button type="button" aria-label="Next drawing">Next ›</button>
  </div>
  <div class="pn-credit"></div>`;
    const $ = s => root.querySelector(s);
    const video = $('video'), image = $('.br-source'), art = $('.pn-print'), mark = $('.pn-focus'), cue = $('.pn-cue'), play = $('.pn-play'), bar = $('input'), speed = $('select');
    const modes = Array.from(root.querySelectorAll('[data-mode]'));
    let mode = 'art', index = 0, n = 0, hasPosition = false;
    image.src = 'images/breech-delivery/pinard-stages.png';
    video.poster = 'images/breech-delivery/pinard-poster.webp';
    video.src = 'images/breech-delivery/pinard-motion.mp4';
    video.muted = true;
    const steps = phases.map(([name], k) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = (k + 1) + '  ' + name;
        b.onclick = () => { stop(); index = k; if (mode === 'motion')
            seek(frames[k]);
        else
            setMode('art'); };
        $('.pn-steps').append(b);
        return b;
    });
    function stop() { video.pause(); play.textContent = n === last ? '↻ Replay' : '▶ Play'; }
    function paint() {
        const all = mode === 'compare', motion = mode === 'motion';
        const caption = all ? phases.map(p => p[0]).join('  →  ') : phases[index][1];
        if (cue.textContent !== caption)
            cue.textContent = caption;
        steps.forEach((b, k) => b.setAttribute('aria-pressed', String(!all && index === k)));
        if (!motion) {
            image.alt = all ? phases.map(p => p[2]).join(' ') : phases[index][2];
            const left = [0, 591, 1182][index], width = all ? 1774 : index === 2 ? 592 : 591;
            const [x, y, r] = [[357, 397, 57], [951, 450, 72], [1581, 671, 67]][index];
            art.style.aspectRatio = width + ' / 887';
            image.style.width = 1774 * 100 / width + '%';
            image.style.left = all ? '0' : -100 * left / width + '%';
            mark.hidden = all;
            Object.assign(mark.style, { left: (x - r - left) * 100 / width + '%', top: (y - r) * 100 / 887 + '%', width: 200 * r / width + '%', height: 200 * r / 887 + '%' });
        }
        bar.value = String(n);
        $('output').textContent = (drawing() + 1) + ' / ' + starts.length;
        $('.pn-jog button:first-child').disabled = drawing() === 0;
        $('.pn-jog button:last-child').disabled = drawing() === starts.length - 1;
    }
    function position(frame) {
        n = Math.min(last, Math.max(0, Math.round(frame)));
        index = stageAt(n);
        hasPosition = true;
        paint();
    }
    function seek(frame) {
        stop();
        position(frame);
        // Seek a fraction into the frame to avoid rounding backward at an exact boundary.
        video.currentTime = (n + .08) / fps;
        play.textContent = n === last ? '↻ Replay' : '▶ Play';
    }
    function setMode(next) {
        const was = mode;
        if (was !== next) {
            root.classList.remove("pn-big");
            zoom.textContent = "⤢";
            zoom.setAttribute("aria-label", "Enlarge current view");
            $(".pn-stage").scrollTo?.(0, 0);
        }
        stop();
        mode = next;
        root.dataset.pinardView = mode;
        const motion = mode === 'motion';
        modes.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
        video.hidden = $('.pn-jog').hidden = $('.pn-seek').hidden = !motion;
        art.hidden = motion;
        $('.pn-credit').textContent = (motion ? 'Animated atlas illustration' : 'AI atlas illustration') + ' · ' + scope;
        if (motion && was !== mode) {
            if (!hasPosition || index !== (stageAt(n)))
                seek(frames[index]);
            else
                paint();
        }
        else
            paint();
    }
    modes.forEach(b => b.onclick = () => {
        const start = b.dataset.mode === 'motion' && mode !== 'motion' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        setMode(b.dataset.mode);
        if (start && n < starts.at(-1))
            play.click();
    });
    play.onclick = async () => {
        if (!video.paused) {
            stop();
            return;
        }
        if (n === last || video.ended)
            seek(0);
        try {
            await video.play();
        }
        catch {
            if (mode === 'motion' && video.error)
                cue.textContent = 'Motion unavailable. Select Atlas to review the positions.';
        }
    };
    video.onplay = () => { if (document.hidden || mode !== "motion" || !root.isConnected) {
        stop();
        return;
    } play.textContent = 'Ⅱ Pause'; };
    video.onpause = () => { play.textContent = n === last ? '↻ Replay' : '▶ Play'; };
    video.onended = () => { position(last); stop(); };
    video.ontimeupdate = () => { if (mode === 'motion' && !video.seeking)
        position(Math.floor(video.currentTime * fps + .001)); };
    speed.onchange = () => { video.playbackRate = Number(speed.value); };
    bar.oninput = () => seek(Number(bar.value));
    $('.pn-jog button:first-child').onclick = () => seek(starts[Math.max(0, drawing() - 1)]);
    $('.pn-jog button:last-child').onclick = () => seek(starts[Math.min(starts.length - 1, drawing() + 1)]);
    const zoom = $('.pn-zoom');
    zoom.onclick = () => {
        stop();
        const big = root.classList.toggle('pn-big');
        zoom.textContent = big ? 'Fit' : '⤢';
        zoom.setAttribute('aria-label', big ? 'Fit current view' : 'Enlarge current view');
        const stage = $('.pn-stage');
        stage.scrollLeft = (stage.scrollWidth - stage.clientWidth) / 2;
    };
    const leave = () => stop();
    window.addEventListener('pagehide', leave);
    const visibility = () => { if (document.hidden)
        stop(); };
    document.addEventListener('visibilitychange', visibility);
    setMode('art');
    return { stop, destroy() { stop(); window.removeEventListener('pagehide', leave); document.removeEventListener('visibilitychange', visibility); root.classList.remove('pn-study', 'pn-big'); delete root.dataset.pinardView; } };
}
