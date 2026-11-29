// Video prompts arrive from /api/ai/video-prompt already split into clips
// ({ number, name, time, length, prompt, voiceover, lineLabel }).

export function allPromptsText(scenes, negativePrompt, reference) {
  const refs = [
    reference?.character && `CHARACTER IMAGE (make this first, attach it to every clip):\n${reference.character}`,
    reference?.scene && `SCENE IMAGE (the main location, empty):\n${reference.scene}`,
  ].filter(Boolean);
  const clips = scenes
    .map((s) => {
      const head = `CLIP ${s.number}${s.name ? `: ${s.name}` : ''}${s.time ? ` (${s.time} in the video, generate at ${s.length}s)` : ''}`;
      const line = s.voiceover ? `\n\n${(s.lineLabel || 'Voiceover').toUpperCase()}:\n${s.voiceover}` : '';
      const overlays = (s.overlays || [])
        .map((o, i) => `\n\nB-ROLL ${s.number}.${i + 1}: place at ${o.at} (generate at ${o.length}s, use ${o.seconds}s):\n${o.prompt}`)
        .join('');
      return `${head}\n${s.prompt}${line}${overlays}`;
    });
  return [...refs, ...clips].join('\n\n---\n\n') + (negativePrompt ? `\n\n---\n\nNEGATIVE PROMPT:\n${negativePrompt}` : '');
}
