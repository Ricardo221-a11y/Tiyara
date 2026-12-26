import "./style.css";
import { pages, herName, myName, whatsapp } from "./words";

const app = document.querySelector<HTMLElement>("#app")!;
const lights = document.querySelector<HTMLElement>("#lights")!;
lights.innerHTML = "<i></i>".repeat(pages.length + 1);

// one bulb lights up for every page she reads
const light = (n: number) =>
  lights.querySelectorAll("i").forEach((b, i) => b.classList.toggle("on", i <= n));

function show(html: string, n: number) {
  light(n);
  app.innerHTML = `<section>${html}</section>`;
  window.scrollTo(0, 0);
}

function page(i: number) {
  const p = pages[i];
  const photos = (p.photos ?? [])
    .map((x) => `<figure><img src="/media/${x.file}" alt="${x.note}"><figcaption>${x.note}</figcaption></figure>`)
    .join("");
  const video = p.video
    ? `<figure><video src="/media/us.mp4" poster="/media/poster.jpg" controls playsinline preload="metadata"></video><figcaption>press play</figcaption></figure>`
    : "";
  show(
    `<h1>${p.title}</h1>${p.text.map((t) => `<p>${t}</p>`).join("")}${photos}${video}
     <button class="main" id="next">${p.button}</button>
     ${i > 0 ? `<button class="back" id="back">Go back</button>` : ""}`,
    i
  );
  document.querySelector<HTMLButtonElement>("#next")!.onclick = () =>
    i + 1 < pages.length ? page(i + 1) : ask();
  const back = document.querySelector<HTMLButtonElement>("#back");
  if (back) back.onclick = () => page(i - 1);
}

function ask() {
  const pleas = ["Not yet", "Are you sure?", "Ndapota", "Think about it small", ""];
  let taps = 0;
  show(
    `<h1>Can we start afresh, ${herName}?</h1>
     <figure><img src="/media/car.jpg" alt="us"></figure>
     <button class="main" id="yes">Yes, let's start afresh</button>
     <button class="no" id="no">${pleas[0]}</button>
     <p id="wait" aria-live="polite"></p>`,
    pages.length - 1
  );
  const no = document.querySelector<HTMLButtonElement>("#no")!;
  no.onclick = () => {
    taps++;
    no.style.opacity = String(1 - taps * 0.25); // fades a bit more each tap
    if (pleas[taps]) no.textContent = pleas[taps];
    if (taps === 4) {
      no.disabled = true;
      setTimeout(() => {
        no.style.visibility = "hidden";
        document.querySelector("#wait")!.textContent =
          "It's okay if you need time. I'm not going anywhere, we can talk when you're ready.";
      }, 1200);
    }
  };
  document.querySelector<HTMLButtonElement>("#yes")!.onclick = yes;
}

function yes() {
  const msg = encodeURIComponent("I saw it. Let's start afresh ❤️");
  show(
    `<h1>Thank you, my love</h1>
     <p>Thank you for giving us another chance to be happy again. I won't take it lightly.</p>
     <p>Ndinokuda.<br>${myName}</p>
     <figure><img src="/media/trees.jpg" alt="us together"></figure>
     ${whatsapp ? `<a class="main" href="https://wa.me/${whatsapp}?text=${msg}">Tell me on WhatsApp</a>` : ""}`,
    pages.length
  );
}

page(0);
