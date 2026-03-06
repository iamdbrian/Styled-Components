// ── TAB NAVIGATION ──
document.getElementById("nav").addEventListener("click", (e) => {
  const btn = e.target.closest(".nav-btn");
  if (!btn) return;
  document
    .querySelectorAll(".nav-btn")
    .forEach((b) => b.classList.remove("active"));
  document
    .querySelectorAll(".section")
    .forEach((s) => s.classList.remove("active"));
  btn.classList.add("active");
  document.getElementById("tab-" + btn.dataset.tab).classList.add("active");
});

// ── QUIZ DATA ──
const questions = [
  {
    q: "Which syntax is used to create a styled component?",
    opts: [
      "styled.div({ color: 'red' })",
      "styled.div`color: red;`",
      "new StyledDiv({ color: 'red' })",
      "<Styled.div style={{ color: 'red' }} />",
    ],
    answer: 1,
    feedback:
      "styled-components uses tagged template literals — backtick syntax — to write real CSS strings attached to components.",
  },
  {
    q: "What prefix should you add to props to prevent them from leaking to the DOM?",
    opts: [
      "_ (underscore)",
      "@ (at sign)",
      "$ (dollar sign)",
      "-- (double dash)",
    ],
    answer: 2,
    feedback:
      "Transient props prefixed with $ are automatically filtered out and never forwarded to the underlying DOM element, preventing React attribute warnings.",
  },
  {
    q: "How do you extend an existing styled component with new styles?",
    opts: [
      "styled.extend(Button)`color: red;`",
      "Button.extend`color: red;`",
      "styled(Button)`color: red;`",
      "Button.override`color: red;`",
    ],
    answer: 2,
    feedback:
      "Wrapping any styled component in styled() inherits all its styles. You only need to declare what changes.",
  },
  {
    q: "What does the 'as' prop do in styled-components?",
    opts: [
      "Renames the component",
      "Swaps the rendered HTML element while keeping the styles",
      "Creates a CSS alias",
      "Passes a prop to the parent component",
    ],
    answer: 1,
    feedback:
      "The polymorphic 'as' prop lets you render the same styled component as a different element (or custom component) without duplicating styles.",
  },
  {
    q: "Where should styled component definitions be placed?",
    opts: [
      "Inside the render() method for each use",
      "Inside useEffect()",
      "At module level, outside any render or component function",
      "Inside useState() initializer",
    ],
    answer: 2,
    feedback:
      "Defining styled components inside render recreates them on every render pass, breaks caching, and is very slow. Always define them at module level.",
  },
  {
    q: "In a CSS animation, why must you use the css helper when interpolating keyframes into a shared style fragment?",
    opts: [
      "css compresses the output",
      "keyframes are lazily injected for code-splitting and need the css tag to work correctly",
      "It's just a style convention, not required",
      "The css helper transpiles the keyframe to inline styles",
    ],
    answer: 1,
    feedback:
      "Keyframes are lazily injected (enabling code-splitting). Without the css helper in a shared fragment, styled-components can't properly serialize the lazy reference and will throw an error.",
  },
  {
    q: "What does && (double ampersand) do in a styled component?",
    opts: [
      "Selects all instances of the component",
      "Creates a CSS variable",
      "Boosts CSS specificity / targets a single instance for conditional overrides",
      "Applies styles to direct children",
    ],
    answer: 2,
    feedback:
      "&& targets a single instance and doubles the specificity, useful for overriding conflicting global styles or conditionally styling one specific component instance without affecting others.",
  },
];

let answers = new Array(questions.length).fill(null);

function buildQuiz() {
  const container = document.getElementById("quiz-container");
  container.innerHTML = "";
  questions.forEach((q, i) => {
    const div = document.createElement("div");
    div.className = "quiz-q";
    div.innerHTML = `
        <div class="question">Q${i + 1}. ${q.q}</div>
        <div class="quiz-options">
          ${q.opts.map((o, j) => `<button class="quiz-opt" data-q="${i}" data-a="${j}">${o}</button>`).join("")}
        </div>
        <div class="quiz-feedback" id="fb-${i}">💬 ${q.feedback}</div>
      `;
    container.appendChild(div);
  });
  container.addEventListener("click", (e) => {
    const btn = e.target.closest(".quiz-opt");
    if (!btn) return;
    const qi = +btn.dataset.q;
    if (answers[qi] !== null) return; // already answered
    const ai = +btn.dataset.a;
    answers[qi] = ai;
    const opts = document.querySelectorAll(`[data-q="${qi}"]`);
    opts.forEach((o) => {
      const oi = +o.dataset.a;
      if (oi === questions[qi].answer) o.classList.add("correct");
      else if (oi === ai) o.classList.add("wrong");
    });
    document.getElementById(`fb-${qi}`).classList.add("show");
    if (answers.every((a) => a !== null)) showScore();
  });
}

function showScore() {
  const score = answers.filter((a, i) => a === questions[i].answer).length;
  const total = questions.length;
  document.getElementById("score-display").textContent = `${score}/${total}`;
  const msgs = [
    "Keep studying — review the tabs above!",
    "Good start! A few more reviews and you'll nail it.",
    "Solid! Review any wrong answers above.",
    "Great job! You know your styled-components 💅",
  ];
  const idx = score <= 3 ? 0 : score <= 5 ? 1 : score === 6 ? 2 : 3;
  document.getElementById("score-msg").textContent = msgs[idx];
  document.getElementById("quiz-score").classList.add("show");
}

function resetQuiz() {
  answers = new Array(questions.length).fill(null);
  document.getElementById("quiz-score").classList.remove("show");
  buildQuiz();
}

buildQuiz();

// ── CHEATSHEET DATA ──
const cheats = [
  {
    name: "styled.element`css`",
    desc: "Create a styled component from an HTML element",
    code: "const Title = styled.h1`\n  font-size: 2em;\n  color: pink;\n`;",
  },
  {
    name: "styled(Component)`css`",
    desc: "Style any component that accepts className",
    code: "const StyledLink = styled(Link)`\n  color: red;\n`;",
  },
  {
    name: "Props interpolation",
    desc: "Dynamically change CSS based on props",
    code: 'background: ${p => p.$primary\n  ? "pink" : "white"};',
  },
  {
    name: "$transient props",
    desc: "Prefix with $ to prevent DOM forwarding",
    code: "<Button $primary />\n// $primary stays in JS only",
  },
  {
    name: "styled(Base)`overrides`",
    desc: "Extend a styled component with more styles",
    code: "const FancyBtn = styled(Btn)`\n  font-style: italic;\n`;",
  },
  {
    name: "as prop",
    desc: "Swap the rendered element dynamically",
    code: '<Button as="a" href="#">\n  I am an anchor\n</Button>',
  },
  {
    name: ".attrs(fn)",
    desc: "Attach default HTML attrs or dynamic props",
    code: 'styled.input.attrs(p => ({\n  type: "text",\n  $size: p.$size || "1em"\n}))`...`',
  },
  {
    name: "& selector",
    desc: "Refers to all instances — for hover, siblings",
    code: "&:hover { color: red; }\n& + & { margin-left: 8px; }",
  },
  {
    name: "&& selector",
    desc: "Single instance / specificity boost",
    code: "&& { color: blue; }\n// beats div.MyComponent { color: red }",
  },
  {
    name: "keyframes helper",
    desc: "Create uniquely-named, scoped CSS animations",
    code: "const spin = keyframes`\n  to { transform: rotate(360deg); }\n`;\nanimation: ${spin} 1s linear;",
  },
  {
    name: "css helper",
    desc: "Required when interpolating keyframes in fragments",
    code: "import { css } from 'styled-components';\nconst shared = css`\n  animation: ${spin} 1s;\n`;",
  },
  {
    name: "Module-level only",
    desc: "NEVER define inside render — causes perf issues",
    code: "// ✅ outside component\nconst Box = styled.div`...`;\n\n// ❌ inside render\n// const Box = styled.div`...`;",
  },
];

const cheatEl = document.getElementById("cheatsheet");
cheats.forEach((c) => {
  cheatEl.innerHTML += `
      <div class="cheat-item">
        <div class="cheat-name">${c.name}</div>
        <div class="cheat-desc">${c.desc}</div>
        <div class="cheat-code">${c.code.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</div>
      </div>`;
});
