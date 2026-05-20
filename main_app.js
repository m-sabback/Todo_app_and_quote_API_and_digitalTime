import { getRandomQuote } from "./api.js";
import {
  getDayFunc,
  getHourFunc,
  getMinuteFunc,
  getSecondFunc,
} from "./date_and_time.js";
import { addTaskfunc } from "./todo_app.js";

let timeElm = document.querySelector(".time");
let quoteTitle = document.querySelector(".quote_title");
let quoteAuthor = document.querySelector(".quote_author");
let addTaskBtn = document.querySelector(".add_task_btn");
let userInput = document.querySelector("#user_input");
let delTaskBtn = document.querySelector(".del_task_btn");
let checkTaskBtn = document.querySelector(".check_task_elm");
//let errorMseg = document.createElement("p");
//let addTaskBtn = document.querySelector(".todo_ul");

async function getQuote() {
  let quote = await getRandomQuote();
  return quote;
}

async function setQuote() {
  let quote = await getQuote();
  quoteTitle.textContent = quote.quote;
  quoteAuthor.textContent = quote.author;
  setTimeout(setQuote, 60000);
}

function setTime() {
  timeElm.innerHTML = `${getDayFunc()}. ${getHourFunc()} : ${getMinuteFunc()} : ${getSecondFunc()}`;
  setTimeout(setTime, 1000);
}

setTimeout(setQuote, 60000);
setTimeout(setTime, 1000);

addTaskBtn.addEventListener("click", () => {
  let errorMseg;
  let text = userInput.value;

  if (text !== "" || undefined) {
    addTaskfunc(text);
    userInput.value = "";
  } else {
    errorMseg = "this is an empty task";
    alert(errorMseg);
  }
});
userInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    addTaskBtn.click();
    userInput.value = "";
  }
});
console.log("this is delTaskBtn: ", delTaskBtn);
