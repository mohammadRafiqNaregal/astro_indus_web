/**
 * Send custom event to garfield
 * @param {String} eventName
 * @param {String} value
 */
export const sendCustomEvent = (eventName, value) => {
  // console.log(`%c${eventName} %c${value}`, "color: rgb(243, 198, 105)", "color: rgb(111, 197, 110)");
  window.ga &&
    window.ga("send", {
      eventType: "custom",
      eventName,
      value,
    });
};
