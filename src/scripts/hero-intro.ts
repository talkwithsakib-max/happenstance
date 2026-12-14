// Hero intro: the page content rises in, the prompt types its question, "submits" it with a short
// progress sweep, and the answer card slides out from under the input with its three warm paths.
// Clicking the send button replays the search. Everything runs on the Web Animations API, so it
// shares the document timeline and pauses with the tab.
//
// The page is server-rendered in its finished Figma state. An inline script in Hero.astro sets
// data-intro="pending" before first paint (only when motion is allowed); CSS then hides the
// `.intro-up` / `.intro-hide` pieces until this sequence reveals them.

const EASE_OUT = 'cubic-bezier(0.22, 1, 0.36, 1)';
const EASE_IN_OUT = 'cubic-bezier(0.65, 0, 0.35, 1)';

export function initHeroIntro(hero: HTMLElement) {
  if (hero.dataset.intro !== 'pending') return;

  const $ = <T extends HTMLElement = HTMLElement>(sel: string) => hero.querySelector<T>(sel)!;
  const $$ = (sel: string) => [...hero.querySelectorAll<HTMLElement>(sel)];

  const prompt = $('[data-prompt]');
  const typed = $('[data-typed]');
  const progress = $('.prompt-progress');
  const send = $<HTMLButtonElement>('[data-prompt] button');
  const query = typed.dataset.query ?? typed.textContent ?? '';
  const answer = $('[data-answer]');
  const head = $('.answer-head');
  const rows = $$('.path');
  const count = hero.querySelector<HTMLElement>('[data-count-to]');
  const ups = $$('.intro-up');

  let run = 0;
  const wait = (ms: number) => hero.animate([], { duration: ms }).finished;

  const play = (el: Element, keyframes: Keyframe[], options: KeyframeAnimationOptions) => {
    const anim = el.animate(keyframes, { fill: 'both', easing: EASE_OUT, ...options });
    anim.finished.then(() => anim.cancel(), () => {});
    return anim;
  };

  const show = (el: HTMLElement, keyframes: Keyframe[], options: KeyframeAnimationOptions) => {
    el.classList.add('is-in');
    return play(el, keyframes, options);
  };

  const typingDelay = (char: string, i: number) => {
    const jitter = ((i * 7919) % 37) - 12;
    if (char === ' ') return 58 + (i % 3) * 22;
    if (char === '?') return 140;
    return 36 + jitter;
  };

  const countUp = (el: HTMLElement, to: number, duration: number) => {
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      el.textContent = Math.round(to * (1 - Math.pow(1 - t, 3))).toLocaleString('en-US');
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const hideAnswer = () => {
    [answer, head, ...rows].forEach((el) => el.classList.remove('is-in'));
  };

  const search = async (id: number) => {
    // Type the question.
    typed.style.display = 'inline';
    typed.textContent = '';
    prompt.classList.add('is-typing');
    for (let i = 0; i < query.length; i++) {
      if (id !== run) return;
      typed.textContent += query[i];
      await wait(typingDelay(query[i], i));
    }
    prompt.classList.remove('is-typing');
    await wait(260);
    if (id !== run) return;

    // Submit: the button presses and a sweep runs along the input.
    prompt.classList.add('is-searching');
    play(send, [{ transform: 'scale(1)' }, { transform: 'scale(0.9)' }, { transform: 'scale(1)' }], {
      duration: 260,
      easing: EASE_IN_OUT,
    });
    play(
      progress,
      [
        { opacity: 1, backgroundPosition: '-60% 0' },
        { opacity: 1, backgroundPosition: '160% 0' },
      ],
      { duration: 900, easing: EASE_IN_OUT },
    );
    await wait(820);
    if (id !== run) return;
    prompt.classList.remove('is-searching');

    // The answer card slides out from under the input, then its pieces settle in.
    show(answer, [{ opacity: 0, transform: 'translateY(-28px)' }, { opacity: 1, transform: 'none' }], {
      duration: 640,
    });
    show(head, [{ opacity: 0 }, { opacity: 1 }], { duration: 360, delay: 180 });
    if (count) countUp(count, Number(count.dataset.countTo), 900);
    rows.forEach((row, i) =>
      show(row, [{ opacity: 0, transform: 'translateY(10px) scale(0.985)' }, { opacity: 1, transform: 'none' }], {
        duration: 520,
        delay: 260 + i * 120,
      }),
    );
  };

  const start = async () => {
    const id = ++run;
    ups.forEach((el, i) =>
      play(el, [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], {
        duration: 760,
        delay: 80 + i * 90,
      }),
    );
    hero.dataset.intro = 'playing';
    await wait(80 + ups.length * 90 + 200);
    if (id !== run) return;
    await search(id);
    if (id === run) hero.dataset.intro = 'done';
  };

  send.addEventListener('click', async () => {
    const id = ++run;
    hideAnswer();
    hero.dataset.intro = 'playing';
    await search(id);
    if (id === run) hero.dataset.intro = 'done';
  });

  start();
}
