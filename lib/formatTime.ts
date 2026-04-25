export function formatTimeAgoIntl(dateString: string): string {
  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

  const now = new Date();
  const date = new Date(dateString);

  const diffInSeconds = Math.floor((date.getTime() - now.getTime()) / 1000);

  const divisions: {
    amount: number;
    unit: Intl.RelativeTimeFormatUnit;
  }[] = [
    { amount: 60, unit: "second" },
    { amount: 60, unit: "minute" },
    { amount: 24, unit: "hour" },
    { amount: 7, unit: "day" },
    { amount: 4.34524, unit: "week" },
    { amount: 12, unit: "month" },
    { amount: Infinity, unit: "year" },
  ];

  let duration = diffInSeconds;

  for (let i = 0; i < divisions.length; i++) {
    if (Math.abs(duration) < divisions[i].amount) {
      return rtf.format(Math.round(duration), divisions[i].unit);
    }
    duration /= divisions[i].amount;
  }

  return "";
}
