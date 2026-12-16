import moment from "moment-timezone";

const TIMEZONE = "Europe/London";

// The intake stays open until the end of the day, UK time, 4 weeks after the
// course start date. A course without a valid start date is treated as open.
export function isIntakeOpen(startDate?: string | null): boolean {
  if (!startDate) return true;
  const start = moment.tz(startDate, moment.ISO_8601, TIMEZONE);
  if (!start.isValid()) return true;
  const closesAt = start.add(4, "weeks").endOf("day");
  return moment().isSameOrBefore(closesAt);
}
