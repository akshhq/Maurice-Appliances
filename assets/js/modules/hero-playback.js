export function getHeroPlaybackState({
  reducedMotion = false,
  userPaused = false,
  visible = true,
} = {}) {
  const isPaused = Boolean(reducedMotion || userPaused);

  return {
    canAutoplay: Boolean(visible && !isPaused),
    isPaused,
    label: isPaused ? "Play carousel" : "Pause carousel",
  };
}
