const answers=[
"Probably. But only on Tuesdays, and only if nobody makes it awkward.",
"The answer is hiding behind the nearest perfectly ordinary object.",
"Ask again, but this time imagine the question wearing a tiny hat.",
"Absolutely not. The committee of confused pigeons has spoken.",
"Yes, in a way that will make sense approximately three dreams from now.",
"That depends. Is there a suspiciously confident frog involved?",
"Somewhere, a calculator just sighed. I think that's your answer.",
"The universe has put this question in its pocket for later.",
"Maybe! The evidence is a crayon drawing and one very convincing potato.",
"An excellent question. Unfortunately, the answer has gone on vacation.",
"Try turning the idea upside down. It might be right-side up there.",
"42. Not because it explains anything. It just looked ready.",
"The tiny door is unlocked. Whether you should open it is another question.",
"Yes, but the plot twist arrives before the explanation.",
"No one knows. Not even the person who invented knowing.",
"Three invisible raccoons voted yes. One abstained.",
"Your question has been accepted by the Department of Peculiar Possibilities.",
"Wait. Listen. Somewhere, a very small bell just rang.",
"That is classified information. The password is probably waffles.",
"Nothing happens. Then everything happens. Then someone asks what happened."
];
const examples=["Would a jellyfish enjoy a trampoline?","Can a shadow get lost?","What is the moon thinking about?","Could a sandwich have a secret identity?","Why do socks disappear?"];
const question=document.querySelector("#question"),result=document.querySelector("#result"),copy=document.querySelector("#copy"),count=document.querySelector("#count");
let last="";
function choose(list,previous){let pool=list.filter(x=>x!==previous);return pool[Math.floor(Math.random()*pool.length)]}
function generate(){const q=question.value.trim();if(!q){question.focus();question.placeholder="Psst... give the machine a question first.";return}const answer=choose(answers,last);last=answer;result.className="answer";result.textContent=answer;copy.disabled=false;result.parentElement.animate?.([{opacity:.25,transform:"translateY(5px)"},{opacity:1,transform:"translateY(0)"}],{duration:260,easing:"ease-out"});}
document.querySelector("#generate").addEventListener("click",generate);
document.querySelector("#surprise").addEventListener("click",()=>{question.value=choose(examples,question.value);count.textContent=question.value.length+" / 500";generate()});
question.addEventListener("input",()=>count.textContent=question.value.length+" / 500");
question.addEventListener("keydown",e=>{if(e.key==="Enter"&&(e.ctrlKey||e.metaKey))generate()});
copy.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(result.textContent);copy.textContent="Copied!";setTimeout(()=>copy.textContent="Copy answer",1200)}catch{copy.textContent="Select the answer to copy";}});
if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}
