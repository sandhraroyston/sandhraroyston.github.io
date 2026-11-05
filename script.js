// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Sticky nav border on scroll
const nav = document.querySelector(".nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 10);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Mobile menu
const toggle = document.querySelector(".nav__toggle");
const links = document.getElementById("nav-links");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

// Reveal on scroll
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Typing terminal
// Each line: [className, text]. "p" = prompt, "c" = command, "m" = muted output, "" = plain output.
const script = [
  [["p", "$ "], ["c", "kubectl get engineer sandhra -o wide"]],
  [["m", "NAME      ROLE              EXPERIENCE   LOCATION"]],
  [["", "sandhra   Cloud & DevOps    3+ years     Dubai, UAE"]],
  [["", ""]],
  [["p", "$ "], ["c", "terraform output stack"]],
  [["", 'cloud     = ["AWS", "GCP"]']],
  [["", 'platform  = ["Kubernetes", "Helm", "ArgoCD"]']],
  [["", 'iac       = ["Terraform", "Ansible"]']],
  [["", 'observe   = ["Prometheus", "Grafana"]']],
  [["", ""]],
  [["p", "$ "], ["c", "aws sts get-caller-identity --cert"]],
  [["m", "✔ AWS Certified Solutions Architect – Associate"]],
  [["", ""]],
  [["p", "$ "], ["c", "echo $STATUS"]],
  [["p", "Available immediately 🚀"]],
];

const codeEl = document.getElementById("terminal-code");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const escapeHtml = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const renderSeg = ([cls, text]) =>
  cls ? `<span class="${cls}">${escapeHtml(text)}</span>` : escapeHtml(text);

if (reduceMotion) {
  codeEl.innerHTML = script.map((line) => line.map(renderSeg).join("")).join("\n");
} else {
  let html = "";
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  (async () => {
    await sleep(400);
    for (const line of script) {
      for (const [cls, text] of line) {
        // Type out commands character by character; print everything else instantly.
        if (cls === "c") {
          for (let i = 1; i <= text.length; i++) {
            codeEl.innerHTML = html + renderSeg([cls, text.slice(0, i)]);
            await sleep(28 + Math.random() * 40);
          }
          await sleep(250);
        }
        html += renderSeg([cls, text]);
        codeEl.innerHTML = html;
      }
      html += "\n";
      codeEl.innerHTML = html;
      await sleep(line[0][0] === "p" ? 120 : 60);
    }
  })();
}
