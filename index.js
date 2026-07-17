import { chromium } from "playwright";

const browser = await chromium.launch({ headless: false });
const page = await browser.newPage();

page.on("console", (msg) => console.log("[page console]", msg.text()));

// await page.route("**/*.mp4", async (route) => {
//   console.log("Video URL:", route.request().url());
//   const reponse = await fetch(route.request().url());
//   const video = await reponse.arrayBuffer();
//   // analyze frames
//
//   await route.fulfill();
// });
await page.goto("https://jsfiddle.net/ya89swn6/");

// doing both with DOM instead of .route
const frame = await page.frame({ url: /neocaptcha\.com/ });
const videoHandle = await frame.waitForSelector(".neocaptcha-video", {
  state: "attached",
});
console.log("Video DOM element found", await videoHandle.getAttribute("src"));
await videoHandle.evaluate((video) => {
  // analyze frames
  console.log("Inside evaluate: tagName =", video.tagName);
  console.log("videoWidth =", video.videoWidth);
  console.log("videoHeight =", video.videoHeight);
  console.log("readyState =", video.readyState);

  video.pause();
  console.log("paused =", video.paused);
});
await videoHandle.scrollIntoViewIfNeeded();
await videoHandle.click({ position: { x: 10, y: 10 } });
