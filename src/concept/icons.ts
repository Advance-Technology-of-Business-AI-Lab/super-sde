const paths: Record<string, string> = {
  backend: "M3 3H21V9H3ZM3 15H21V21H3ZM6 6H7M6 18H7M12 9V15M15 6H18M15 18H18",
  cloud:
    "M7 17H5A4 4 0 0 1 5 9A7 7 0 0 1 18 8A4.5 4.5 0 0 1 19 17H17M12 22V12M8 16L12 12L16 16",
  infrastructure:
    "M6 6H18V18H6ZM9 9H15V15H9ZM9 2V6M15 2V6M9 18V22M15 18V22M2 9H6M2 15H6M18 9H22M18 15H22",
  maas: "M3 9H9V15H3ZM16 2H22V8H16ZM16 16H22V22H16ZM9 12H12V5H16M12 12V19H16",

  cube: "M3 7L12 2L21 7V17L12 22L3 17ZM3 7L12 12L21 7M12 12V22M7 9L12 6L17 9V15L12 18L7 15ZM7 9L12 12L17 9",
  systems:
    "M3 6L12 2L21 6L12 10ZM3 12L12 16L21 12M3 18L12 22L21 18M3 6V8M21 6V8",
  ai: "M3 3H8V8H3ZM16 3H21V8H16ZM9.5 16H14.5V21H9.5ZM5.5 8V12H18.5V8M12 12V16",
  ownership: "M20 8A8.5 8.5 0 1 0 20 16M20 3V8H15M12 7V12L15 14",
  framing: "M4 8V4H8M16 4H20V8M20 16V20H16M8 20H4V16M8 12H16M12 8V16",
  link: "M10 7L12 5A5 5 0 0 1 19 12L16 15M14 17L12 19A5 5 0 0 1 5 12L8 9M8 16L16 8",
  arrow: "M5 12H19M13 6L19 12L13 18",
  up: "M6 14L12 8L18 14",
  book: "M12 6Q8 3 3 5V20Q8 18 12 21Q16 18 21 20V5Q16 3 12 6ZM12 6V21",
  check: "M5 12L10 17L20 7",
  github:
    "M9 19C5 20 5 17 3 17M15 22V18C15 17 15 16 14 15C19 15 22 13 22 8C22 6 21 5 21 5C21 3 21 2 21 2C19 2 17 3 17 3C14 2 10 2 7 3C7 3 5 2 3 2C3 2 3 3 3 5C3 5 2 6 2 8C2 13 5 15 10 15C9 16 9 17 9 18V22",
};
export function icon(name: string, cls = "") {
  return `<svg class="ui-icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name] || paths.cube}"/></svg>`;
}
export function positionFromCode(value: string | null) {
  if (!value || !/^[01]{4}$/.test(value)) return 15;
  return [...value].reduce((n, bit, i) => n | (Number(bit) << i), 0);
}
