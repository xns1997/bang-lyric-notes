export function secondsToMM_SS(seconds: number): string {
  // 确保输入为非负整数
  const totalSeconds = Math.max(0, Math.floor(Number(seconds) || 0));

  // 计算分钟和剩余秒数
  const minutes = Math.floor(totalSeconds / 60);
  const remainingSeconds = totalSeconds % 60;

  // 补零处理，确保都是两位数
  const paddedMinutes = String(minutes).padStart(2, "0");
  const paddedSeconds = String(remainingSeconds).padStart(2, "0");

  return `${paddedMinutes}:${paddedSeconds}`;
}
