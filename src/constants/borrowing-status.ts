export const BORROWING_STATUS = {
  BORROWED: 'borrowed',
  RETURNED: 'returned',
} as const;

export type BorrowingStatus = typeof BORROWING_STATUS[keyof typeof BORROWING_STATUS];
