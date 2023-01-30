const synth = typeof window !== "undefined" && window.speechSynthesis;

const stub = () => {};

const speakHelper = text => {
  try {
    if (!synth) return;
    const speakers = synth.getVoices().filter(v => v.lang === "hi-IN");
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = speakers[0];
    speechSynthesis.speak(utterance);
  } catch (ex) {
    console.log("Error ", ex);
  }
};

const fnToExport = synth ? speakHelper : stub;

export default fnToExport;
