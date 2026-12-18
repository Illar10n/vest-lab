export function getAverageProgress(progress) {
  if (!progress) return 0;
  const values = Object.values(progress).filter((v) => typeof v === 'number');
  if (values.length === 0) return 0;
  const sum = values.reduce((acc, v) => acc + v, 0);
  return Math.round(sum / values.length);
}