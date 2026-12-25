/* 잔잔한 타로 배경음악 — 외부 음원 없이 Web Audio로 직접 생성해요.
   자동재생 정책 때문에 사용자가 버튼을 눌렀을 때만 시작해요. */
(function () {
  var btn = document.getElementById('musicBtn');
  if (!btn) return;
  var label = btn.querySelector('.music-label');
  var icon = btn.querySelector('.music-icon');

  var ctx = null, master = null, verb = null;
  var playing = false, timers = [], chordIdx = 0, bellStep = 0;

  /* Am9 → Fmaj7 → Cmaj7 → Em7, 신비롭고 잔잔한 진행 */
  var CHORDS = [
    [110.00, 164.81, 261.63, 493.88],
    [87.31, 174.61, 220.00, 329.63],
    [130.81, 196.00, 246.94, 329.63],
    [98.00, 164.81, 246.94, 293.66]
  ];
  /* 종소리처럼 울리는 오음계 아르페지오 */
  var BELLS = [440.00, 523.25, 587.33, 659.25, 783.99, 880.00, 659.25, 587.33];

  function makeReverb() {
    var conv = ctx.createConvolver();
    var len = Math.floor(ctx.sampleRate * 2.8);
    var buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (var ch = 0; ch < 2; ch++) {
      var d = buf.getChannelData(ch);
      for (var i = 0; i < len; i++) {
        d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
      }
    }
    conv.buffer = buf;
    return conv;
  }

  function setup() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0;
    var filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 1400;
    verb = makeReverb();
    var verbGain = ctx.createGain();
    verbGain.gain.value = 0.55;
    master.connect(filter);
    filter.connect(ctx.destination);
    master.connect(verb);
    verb.connect(verbGain);
    verbGain.connect(filter);
    return true;
  }

  function pad(freq, start, dur) {
    [0, 4].forEach(function (detune) {
      var osc = ctx.createOscillator();
      osc.type = detune ? 'triangle' : 'sine';
      osc.frequency.value = freq;
      osc.detune.value = detune;
      var g = ctx.createGain();
      var peak = detune ? 0.012 : 0.03;
      g.gain.setValueAtTime(0, start);
      g.gain.linearRampToValueAtTime(peak, start + 2.6);
      g.gain.setValueAtTime(peak, start + dur - 2.6);
      g.gain.linearRampToValueAtTime(0, start + dur);
      osc.connect(g); g.connect(master);
      osc.start(start); osc.stop(start + dur + 0.1);
    });
  }

  function bell(freq, start) {
    [[1, 0.045], [2, 0.014], [3, 0.005]].forEach(function (part) {
      var osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq * part[0];
      var g = ctx.createGain();
      g.gain.setValueAtTime(0, start);
      g.gain.linearRampToValueAtTime(part[1], start + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, start + 3.2);
      osc.connect(g); g.connect(master);
      osc.start(start); osc.stop(start + 3.4);
    });
  }

  function scheduleChord() {
    if (!playing) return;
    var now = ctx.currentTime + 0.1;
    CHORDS[chordIdx % CHORDS.length].forEach(function (f) { pad(f, now, 8); });
    chordIdx++;
    timers.push(setTimeout(scheduleChord, 6000));
  }

  function scheduleBell() {
    if (!playing) return;
    bell(BELLS[bellStep % BELLS.length], ctx.currentTime + 0.05);
    bellStep++;
    timers.push(setTimeout(scheduleBell, 1800 + (bellStep % 3) * 700));
  }

  function setUi() {
    btn.setAttribute('aria-pressed', playing ? 'true' : 'false');
    btn.classList.toggle('on', playing);
    icon.textContent = playing ? '❚❚' : '♪';
    label.textContent = playing ? '음악 끄기' : '잔잔한 음악 켜기';
  }

  function start() {
    if (!ctx && !setup()) { label.textContent = '음악을 쓸 수 없어요'; return; }
    playing = true;
    ctx.resume();
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setTargetAtTime(0.9, ctx.currentTime, 1.2);
    scheduleChord();
    timers.push(setTimeout(scheduleBell, 900));
    setUi();
  }

  function stop() {
    playing = false;
    timers.forEach(clearTimeout);
    timers = [];
    if (ctx && master) {
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0, ctx.currentTime, 0.35);
      setTimeout(function () { if (!playing && ctx) ctx.suspend(); }, 1200);
    }
    setUi();
  }

  btn.addEventListener('click', function () { playing ? stop() : start(); });

  /* 다른 탭으로 가면 잠시 멈추고, 돌아오면 이어서 들려줘요 */
  document.addEventListener('visibilitychange', function () {
    if (!ctx || !playing) return;
    if (document.hidden) ctx.suspend(); else ctx.resume();
  });
})();
