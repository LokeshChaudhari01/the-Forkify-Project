// created to declare functon which will be used repeatedly
import { TIMEOUT_SEC } from "./config";

const timeout = function (s) {
  return new Promise(function (_, reject) {
    setTimeout(function () {
      reject(new Error(`Request took too long! Timeout after ${s} second`));
    }, s * 1000);
  });
};

export const getJSON = async function (url) {
  try {
    let res = await Promise.race([fetch(url), timeout(TIMEOUT_SEC)]); // setting timeout
    let data = await res.json();
    if (!res.ok) throw new Error(`${data.message} : ${data.status}`);
    return data;
  } catch (err) {
    alert(err);
    throw err; // promise gets rejected , gets propgated to model.js
  }
};
