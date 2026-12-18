export const DEFAULT_HTML_TAGS = ['b', 'strong', 'i', 'em', 'sub', 'sup'];
export const DEFAULT_CELL_MATCHER = /[A-Z]/;
export const DEFAULT_CELL_SIZE = 31;

export function isValidChar(char: string, matcher: RegExp) {
  if (char.length !== 1) {
    return false;
  }

  return char.match(matcher);
}

export function isInViewport(rect: DOMRect) {
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth) &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight)
  );
}

function isVerticallyScrollable(element: HTMLElement) {
  const { overflowY } = window.getComputedStyle(element);

  return (
    (overflowY === 'auto' || overflowY === 'scroll') &&
    element.scrollHeight > element.clientHeight
  );
}

/**
 * Scroll the fewest pixels needed to show `element`, like
 * `element.scrollIntoView({ block: 'nearest' })`, but only scrolling its
 * ancestors up to and including `boundary`. Unlike `scrollIntoView`, the page
 * (and any other scroll container outside the boundary) never moves, e.g. when
 * the clues are below a large grid, selecting a cell shouldn't jump the page
 * down to its clue.
 */
export function scrollIntoViewWithin(
  element: HTMLElement,
  boundary: HTMLElement,
) {
  for (
    let ancestor = element.parentElement;
    ancestor !== null && boundary.contains(ancestor);
    ancestor = ancestor.parentElement
  ) {
    if (isVerticallyScrollable(ancestor)) {
      const rect = element.getBoundingClientRect();
      const ancestorRect = ancestor.getBoundingClientRect();
      const visibleTop = ancestorRect.top + ancestor.clientTop;
      const visibleBottom = visibleTop + ancestor.clientHeight;

      if (rect.top < visibleTop || rect.height > ancestor.clientHeight) {
        ancestor.scrollTop -= visibleTop - rect.top;
      } else if (rect.bottom > visibleBottom) {
        ancestor.scrollTop += rect.bottom - visibleBottom;
      }
    }
  }
}
