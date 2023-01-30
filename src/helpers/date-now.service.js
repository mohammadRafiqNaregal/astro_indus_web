let serverClientTimeDiff = 0;

export class DateUtils {
  static setTimeDiff(serverTime) {
    if (!serverTime) return;
    const timeDiff = serverTime - Date.now();
    const isTimeDifferent = Math.abs(timeDiff) > 1000;
    if (isTimeDifferent) {
      serverClientTimeDiff = timeDiff;
    }
  }
  static now = () => Date.now() + serverClientTimeDiff;

  static timeGap = () => serverClientTimeDiff;
}
