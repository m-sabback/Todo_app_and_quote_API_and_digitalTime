export function getDayFunc() {
  let dayAsANumber = new Date().getDay();
  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  return days[dayAsANumber];
}

export function getHourFunc() {
  let getHour = new Date().getHours();
  return getHour;
}

export function getMinuteFunc() {
  let getMinute = new Date().getMinutes();
  return getMinute;
}

export function getSecondFunc() {
  let getSecond = new Date().getSeconds();
  return getSecond;
}

/*export const d = {
  day: getDayFunc(),
  hour: getHourFunc(),
  minute: getMinuteFunc(),
  secound: getSecondFunc(),
};*/
