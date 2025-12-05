export interface News {
  id: number;
  name: string;
  author: string;
  deskripsi: string;
  gambar: string;
}

export const arrayNews: News[] = [
  {
    id: 1,
    name: "Before the coffe gets cold",
    author: "Kawaguchi",
    deskripsi:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    gambar: "../img/Trinity_college_library_HD.jpeg",
  },
  {
    id: 2,
    name: "Tornado 8.09 Power!",
    author: "Arthur",
    deskripsi:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    gambar: "../img/Trinity_college_library_HD.jpeg",
  },
  {
    id: 3,
    name: "Elden ring nightreign DLC",
    author: "Hayazaki",
    deskripsi:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    gambar: "../img/Trinity_college_library_HD.jpeg",
  },
];
