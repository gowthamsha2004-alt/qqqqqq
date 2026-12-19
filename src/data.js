// Study images for Chemistry, in order (Image 1 to Image 16).
// width/height let the browser reserve space, so scrolling never jumps.
export const CHEMISTRY_PAGES = [
  {
    "src": "/images/chemistry/01.png",
    "w": 450,
    "h": 625
  },
  {
    "src": "/images/chemistry/02.png",
    "w": 467,
    "h": 636
  },
  {
    "src": "/images/chemistry/03.png",
    "w": 451,
    "h": 628
  },
  {
    "src": "/images/chemistry/04.png",
    "w": 452,
    "h": 625
  },
  {
    "src": "/images/chemistry/05.png",
    "w": 447,
    "h": 617
  },
  {
    "src": "/images/chemistry/06.png",
    "w": 441,
    "h": 620
  },
  {
    "src": "/images/chemistry/07.png",
    "w": 452,
    "h": 627
  },
  {
    "src": "/images/chemistry/08.png",
    "w": 447,
    "h": 618
  },
  {
    "src": "/images/chemistry/09.png",
    "w": 457,
    "h": 620
  },
  {
    "src": "/images/chemistry/10.png",
    "w": 461,
    "h": 616
  },
  {
    "src": "/images/chemistry/11.png",
    "w": 456,
    "h": 615
  },
  {
    "src": "/images/chemistry/12.png",
    "w": 448,
    "h": 623
  },
  {
    "src": "/images/chemistry/13.png",
    "w": 447,
    "h": 627
  },
  {
    "src": "/images/chemistry/14.png",
    "w": 450,
    "h": 617
  },
  {
    "src": "/images/chemistry/15.png",
    "w": 450,
    "h": 623
  },
  {
    "src": "/images/chemistry/16.png",
    "w": 450,
    "h": 621
  }
];

export const SUBJECTS = {
  chemistry: {
    title: "Chemistry",
    color: "#0b8564",
    cover: "/images/covers/chemistry.jpg",
    pages: CHEMISTRY_PAGES,
  },
  physics: {
    title: "Physics",
    color: "#3b5bdb",
    cover: "/images/covers/physics.jpg",
    pages: null, // not available yet
  },
  maths: {
    title: "Maths",
    color: "#d9480f",
    cover: "/images/covers/maths.jpg",
    pages: null, // not available yet
  },
};

// What the home page shows, in order.
export const HOME_SUBJECTS = ["chemistry", "physics", "maths"];

// Only people who know this code can register.
export const REGISTRATION_CODE = "123123000";

// How long to press and hold the word "Master" in the footer (milliseconds).
export const HOLD_MS = 3000;
