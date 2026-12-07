import { scrollIntoViewWithin } from './general';

let container: HTMLDivElement;

beforeEach(() => {
  // a scrollable list below the fold of a scrollable page, like the clues
  // rendered underneath a large grid
  container = document.createElement('div');
  container.innerHTML = `
    <div style="height: 2000px"></div>
    <div class="boundary">
      <ul class="scroller" style="height: 100px; overflow-y: auto; margin: 0; padding: 0">
        ${Array.from({ length: 20 }, (_, i) => `<li style="height: 30px">Item ${i}</li>`).join('')}
      </ul>
    </div>
    <div style="height: 2000px"></div>
  `;
  document.body.appendChild(container);
  window.scrollTo(0, 0);
});

afterEach(() => {
  container.remove();
  window.scrollTo(0, 0);
});

function getElements() {
  const boundary = container.querySelector<HTMLElement>('.boundary')!;
  const scroller = container.querySelector<HTMLElement>('.scroller')!;
  const items = container.querySelectorAll<HTMLElement>('li');

  return { boundary, scroller, items };
}

test('it scrolls the container but not the page', () => {
  const { boundary, scroller, items } = getElements();

  scrollIntoViewWithin(items[15], boundary);

  expect(window.scrollY).toBe(0);
  // item 15 spans 450-480px, so its bottom aligns with the 100px viewport
  expect(scroller.scrollTop).toBe(380);
});

test('it scrolls up to an element above the visible area', () => {
  const { boundary, scroller, items } = getElements();
  scroller.scrollTop = 400;

  scrollIntoViewWithin(items[2], boundary);

  expect(window.scrollY).toBe(0);
  expect(scroller.scrollTop).toBe(60);
});

test("it doesn't scroll when the element is already visible", () => {
  const { boundary, scroller, items } = getElements();
  scroller.scrollTop = 50;

  scrollIntoViewWithin(items[3], boundary);

  expect(scroller.scrollTop).toBe(50);
});

test("it doesn't scroll containers outside the boundary", () => {
  const { scroller, items } = getElements();

  scrollIntoViewWithin(items[15], items[15]);

  expect(scroller.scrollTop).toBe(0);
  expect(window.scrollY).toBe(0);
});
