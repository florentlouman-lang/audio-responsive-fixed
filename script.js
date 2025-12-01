
let wavesurfer = WaveSurfer.create({
  container: "#waveform",
  waveColor: "#4f8ef7",
  progressColor: "#1d4ed8",
  responsive: true,
  height: 140,
  barWidth: 2,
  cursorWidth: 1,
});

let player = null;
let audioBuffer = null;
let speed = 1;
let pitch = 0;
let isReady = false;

const fileInput = document.getElementById("fileInput");
const fileButton = document.getElementById("fileButton");
const fileName = document.getElementById("fileName");

const playBtn = document.getElementById("playBtn");
const pauseBtn = document.getElementById("pauseBtn");
const stopBtn = document.getElementById("stopBtn");

const speedSlider = document.getElementById("speedSlider");
const pitchSlider = document.getElementById("pitchSlider");
const speedLabel = document.getElementById("speedLabel");
const pitchLabel = document.getElementById("pitchLabel");

fileButton.onclick = () => fileInput.click();
fileInput.onchange = e => loadFile(e.target.files[0]);

async function loadFile(file){
  fileName.textContent = file.name;

  const arrayBuffer = await file.arrayBuffer();
  const ctx = Tone.getContext().rawContext;
  audioBuffer = await ctx.decodeAudioData(arrayBuffer);

  wavesurfer.loadBlob(file);

  if(player) player.dispose();
  player = new Tone.GrainPlayer({
    url: audioBuffer,
    grainSize: 0.08,
    overlap: 0.04,
    playbackRate: speed,
    detune: pitch * 100
  }).toDestination();

  playBtn.disabled = pauseBtn.disabled = stopBtn.disabled = false;
  isReady = true;
}

playBtn.onclick = async () => {
  if(!isReady) return;
  await Tone.start();
  player.playbackRate = speed;
  player.detune = pitch * 100;
  player.start();
};

pauseBtn.onclick = ()=> player.stop();
stopBtn.onclick = ()=> player.stop();

speedSlider.oninput = ()=>{
  speed = parseFloat(speedSlider.value);
  speedLabel.textContent = speed.toFixed(2) + "×";
  if(player) player.playbackRate = speed;
};

pitchSlider.oninput = ()=>{
  pitch = parseInt(pitchSlider.value);
  pitchLabel.textContent = pitch;
  if(player) player.detune = pitch * 100;
};

window.addEventListener("resize", ()=> wavesurfer.drawer.updateSize() );
