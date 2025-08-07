import http from 'k6/http';
import { sleep } from 'k6';
import * as reporter from "./bundle.js";


// ...existing code...

export let options = {
  stages: [
    { duration: '10s', target: 1000 }, // ramp up to 1000 users in 1 minute
    { duration: '10s', target: 500 }, // stay at 1000 users for 5 minutes
    { duration: '10s', target: 0 },    // ramp down to 0
  ],
};

export default function () {
  http.get('https://live.lawpreptutorial.com/events/');
  sleep(1); // wait for 1 second before next request
}

// ...existing code...
export function handleSummary(data) {
  return {
    "summary.html": reporter.htmlReport(data),
  };
}
// ...existing code...







// export function handleSummary(data) {
//   return {
//     "D:/Automation project Report/Choco/summary.html": reporter(data),
//   };
// }


// export function handleSummary(data) {
//   return {
//     "summary.html": reporter(data),
//   };
// }

// export function handlesummary(data) { 
// return {
//   "summary.html" : htmlReort(data),
// };

//  }