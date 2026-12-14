/* about.js — AT WHAT COST? / About page
  Opens and closes each Q&A answer when its question is clicked, and
  keeps the button's aria-expanded value in step so a screen reader
  announces "expanded" or "collapsed". */


/* Wait until the HTML is parsed: the buttons do not exist yet when the
  script first runs. */
document.addEventListener("DOMContentLoaded", () => {
   /* All four question buttons. */
   const buttons = document.querySelectorAll(".qa-toggle");
   /* One handler per button. */
   buttons.forEach((button) => {
       button.addEventListener("click", () => {
           /* Two steps up: button > h3 > the wrapper div that holdboth the question and its answer. */
           const wrapper = button.parentNode.parentNode;
           /* Search inside that wrapper only, so the four answers with similar wording are never confused. */
           const answer = wrapper.querySelector(".qa-answer");
           /* toggle adds .open if missing and removes it if present returning true when it was added. The returned value goes straight into aria-expanded, so the spoken state always matches the screen*/
           if (answer.classList.toggle("open")) {
               button.setAttribute("aria-expanded", "true");
           } else {
               button.setAttribute("aria-expanded", "false");
           }
       });
   });
});

function revealLinkedQuestion() {
    const target = document.getElementById(location.hash.slice(1));
    const question = target?.querySelector(".qa-toggle");
    if (question?.getAttribute("aria-expanded") === "false") question.click();
}
window.addEventListener("hashchange", revealLinkedQuestion);
document.addEventListener("DOMContentLoaded", revealLinkedQuestion);
