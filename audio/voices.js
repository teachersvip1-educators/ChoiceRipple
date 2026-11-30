/* Recorded read-aloud voices.
   tools/record-voice.js fills in the list below after it records a voice. While the list is
   empty, ChoiceLab reads aloud with the voices on each device, as before.
   To stop offering a recorded voice, remove its entry (or set ready to false). */
window.CRAudio = {
  voices: [],
  clips: {},
  addClips: function (id, map) { this.clips[id] = map; }
};
