// Video links point at YouTube or HackerTube; official docs and articles live in lib/docs.ts.
// LeetCode links also appear on DSA problems, where the sheet itself links there.

export const youtubeWatch = (vid: string) => `https://www.youtube.com/watch?v=${vid}`;

export const youtubeSearch = (query: string) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;

export const hackertubeWatch = (vid: string) => `https://hackertube.org/watch/${vid}`;

export const hackertubeSearch = (query: string) =>
  `https://hackertube.org/search/${encodeURIComponent(query)}`;

export const thumbnail = (vid: string) => `https://i.ytimg.com/vi/${vid}/mqdefault.jpg`;

export const leetcode = (slug: string) => `https://leetcode.com/problems/${slug}/`;
