import type { TestCase } from '#dilatorily/advent-of-code/scripts/start/types';

export const testCases: TestCase[] = [
  {
    input: `#...#
.....
.....
.....
#...#`,
    part1Output: 1,
    part2Output: 1,
  },
  {
    input: `.#..#
.....
.....
.#..#
.....`,
    part1Output: 1,
  },
  {
    input: `.....
.....
.##..
.##..
.....`,
    part1Output: 1,
  },
  {
    input: `#.###
.##.#
##.##
.#.#.
.##.#`,
    part1Output: 1,
  },
  {
    input: `#..#
.##.
.##.
#..#`,
    part1Output: 2,
  },
  {
    input: `#...#
.....
..#.#
.....
#.#.#`,
    part1Output: 2,
  },
  {
    input: `#...#..
.......
..#...#
.......
#...#..
.......
..#...#`,
    part1Output: 2,
  },
  {
    input: `.##..
.##.#
.....
#.##.
..##.`,
    part1Output: 2,
  },
  {
    input: `#.#.#
.....
#.#.#
.....
#.#.#`,
    part1Output: 5,
  },
  {
    input: `#####
#####
#####
#####
#####`,
    part1Output: 30,
  },
  {
    input: `.#...
....#
.....
#....
...#.`,
    part2Output: 1,
  },
  {
    input: `..#..
.....
#...#
.....
..#..`,
    part2Output: 1,
  },
  {
    input: `...#.
#....
.....
....#
.#...`,
    part2Output: 1,
  },
  {
    input: `....#..
.......
#......
.......
......#
.......
..#....`,
    part2Output: 1,
  },
  {
    input: `#..#..#
.......
.......
#..#..#
.......
.......
#..#..#`,
    part2Output: 6,
  },
  {
    input: `..#....
....#..
.#....#
...#...
#....#.
..#....
....#..`,
    part2Output: 6,
  },
  {
    input: `#.###
.##.#
##.##
.#.#.
.##.#`,
    part2Output: 5,
  },
  {
    input: `#######
#######
#######
#######
#######
#######
#######`,
    part2Output: 196,
  },
];
