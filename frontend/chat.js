import { topics } from "./chat-topics.js";

const form = document.querySelector("#chat-form");
const input = document.querySelector("#message");
const log = document.querySelector("#messages");
const choices = document.querySelector("#choices");
const restart = document.querySelector("#restart");
const urgentSymptoms = /\b(worst headache|sudden (?:severe |extreme )?headache|(?:trouble|difficulty) (?:breathing|speaking)|(?:can't|cannot) breathe|slurred speech|(?:swollen|swelling of (?:my |the )?)(?: ?throat| ?tongue| ?lips)|loss of vision|fruity breath)\b/i;
const replies = ["Yes", "No", "Not sure"];

let topic;
let step;
let answers;
let phase;

function message(text, speaker = "bot", links = []) {
  const bubble = document.createElement("div");
  bubble.className = "chat-bubble " + speaker;
  const label = document.createElement("strong");
  label.textContent = speaker === "bot" ? "Doctor Ji" : "You";
  const content = document.createElement("p");
  content.textContent = text;
  bubble.append(label, content);
  for (const [name, url] of links) {
    const link = document.createElement("a");
    link.href = url;
    link.textContent = name + " ↗";
    bubble.append(link);
  }
  log.append(bubble);
  log.scrollTop = log.scrollHeight;
}

function offer(labels, onReply = submit) {
  choices.replaceChildren(...labels.map((label) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "chat-choice";
    button.textContent = label;
    button.addEventListener("click", () => {
      input.focus();
      onReply(label);
    });
    return button;
  }));
}

function begin() {
  topic = null;
  step = 0;
  answers = [];
  phase = "intake";
  log.replaceChildren();
  input.value = "";
  input.placeholder = "Describe your symptoms…";
  message("Hi, I’m Doctor Ji. What symptoms are you experiencing?");
  offer(topics.map((item) => item.example));
}

function closeChat(text, links = []) {
  phase = "complete";
  message(text, "bot", links);
  offer(["Start another check"], begin);
}

function emergency() {
  phase = "urgent";
  message("These symptoms may need emergency assessment. If they’re happening now, call your local emergency number now.");
  offer([]);
}

function ask() {
  if (step === topic.questions.length) {
    if (answers.every((answer) => answer === "yes")) {
      closeChat("Condition to read about: " + topic.condition + ". " + topic.explanation, [
        ["NHS information and treatment overview", topic.guide],
        ["Browse the medication catalog for reference", "./"],
      ]);
    } else {
      closeChat("Your answers don’t point to a clear match in this questionnaire. A clinician can assess symptoms that persist, get worse, or concern you.", topic.general ? [topic.general] : []);
    }
    return;
  }
  message(topic.questions[step]);
  offer(replies);
}

function selectTopic(selected) {
  topic = selected;
  input.placeholder = "Type Yes, No, or Not sure…";
  if (topic.warning) {
    phase = "warning";
    message(topic.warning);
    offer(replies);
  } else {
    phase = "questions";
    ask();
  }
}

function submit(raw) {
  const text = raw.trim();
  if (!text) return;
  message(text, "user");
  if (phase === "urgent" || urgentSymptoms.test(text)) {
    emergency();
    return;
  }
  if (phase === "complete") {
    message("Choose Start another check to describe a new concern. Ask a clinician or pharmacist for advice about treatment.");
    return;
  }
  if (phase === "intake" || phase === "choose") {
    const exact = topics.find((item) => item.example.toLowerCase() === text.toLowerCase());
    const matches = exact ? [exact] : topics.filter((item) => item.match.test(text));
    if (matches.length === 1) {
      selectTopic(matches[0]);
    } else if (matches.length > 1) {
      phase = "choose";
      message("You mentioned more than one symptom group. Which would you like to discuss first?");
      offer(matches.map((item) => item.example));
    } else {
      message("Could you describe where you feel it and what you’ve noticed? You can also choose one of the topics below.");
      offer(topics.map((item) => item.example));
    }
    return;
  }
  const answer = text.toLowerCase().replace(/[.!?]+$/, "");
  if (phase === "warning" && answer !== "no") {
    if (answer === "yes") emergency();
    else {
      closeChat("If any of those warning signs are happening now, call your local emergency number. If you’re unsure whether a warning sign applies, seek urgent medical advice now.");
    }
    return;
  }
  if (phase === "warning") {
    phase = "questions";
  } else if (replies.some((reply) => reply.toLowerCase() === answer)) {
    answers.push(answer);
    step += 1;
  } else {
    message("Please answer the current question with Yes, No, or Not sure.");
    return;
  }
  ask();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value;
  input.value = "";
  submit(text);
});
restart.addEventListener("click", () => {
  begin();
  input.focus();
});

begin();
