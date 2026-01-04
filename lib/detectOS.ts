export function detectOS(): string {
  const userAgent = navigator.userAgent || navigator.vendor;

  if (/windows phone/i.test(userAgent)) {
    return "Windows Phone";
  }
  if (/android/i.test(userAgent)) {
    return "Android";
  }
  if (/iPad|iPhone|iPod/.test(userAgent)) {
    return "iOS";
  }
  if (/Mac/i.test(userAgent)) {
    return "MacOS";
  }
  if (/Win/i.test(userAgent)) {
    return "Windows";
  }
  if (/Linux/i.test(userAgent)) {
    return "Linux";
  }
  return "Unknown";
}
