export const matrixSize = 15;

export const expressions = ['continuity', 'coherence', 'emergence', 'reconfiguration'] as const;
export type Expression = typeof expressions[number];

type Formation = readonly (readonly number[])[];

const dot = (row: number, column: number) => row * matrixSize + column;
const columnPair = (row: number, column: number) => [dot(row, column), dot(row + 1, column)];
const rowPair = (row: number, column: number) => [dot(row, column), dot(row, column + 1)];

function range(first: number, last: number) {
  const direction = first <= last ? 1 : -1;
  return Array.from({ length: Math.abs(last - first) + 1 }, (_, index) => first + index * direction);
}

const continuity = [
  ...range(1, 10).map(column => columnPair(11, column)),
  ...range(10, 9).map(row => rowPair(row, 9)),
  ...range(10, 2).map(column => columnPair(7, column)),
  ...range(6, 4).map(row => rowPair(row, 2)),
  ...range(2, 12).map(column => columnPair(2, column)),
];

const coherence = range(2, 12).map(column => [2, 6, 10].flatMap(row => columnPair(row, column)));

const emergence = [
  ...range(7, 2).map(column => [...columnPair(2, column), ...columnPair(2, 14 - column)]),
  ...range(4, 10).map(row => [...rowPair(row, 2), ...rowPair(row, 11)]),
  ...range(2, 7).map(column => [...columnPair(11, column), ...columnPair(11, 14 - column)]),
];

function stepAt(column: number, turn: number, startRow: number, endRow: number) {
  return [
    ...(column <= turn + 1 ? columnPair(startRow, column) : []),
    ...(column >= turn ? columnPair(endRow, column) : []),
  ];
}

const reconfiguration = [[6, 9], [9, 6], [7, 10], [5, 7]].map(([upperTurn, lowerTurn]) =>
  range(1, 14).map(column => [
    ...stepAt(column, upperTurn, 3, 5),
    ...stepAt(column, lowerTurn, 11, 9),
  ]),
);

export const formations: Record<Expression, readonly Formation[]> = {
  continuity: [continuity],
  coherence: [coherence],
  emergence: [emergence],
  reconfiguration,
};

export const initialExpression = expressions[0];
export const initialDots = new Set(continuity.flat());
