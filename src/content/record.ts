/**
 * The shape of the record every reading was written from: Airise's private
 * company repository. Counts only. Nothing from inside it is published here.
 *
 * `changesPerDay` is the number of commits on each day from 4 July 2026 (the
 * first) to 2 December 2026 (the capture of 003), from `git log` on that
 * repository. The last day is counted up to the capture. Earlier days are
 * whole days, so 6 October reads higher than 002's own snapshot, which was
 * taken mid-day. Words and files count the Markdown documents at the commit
 * closest to each capture, excluding the machines' own settings folders and
 * one private folder.
 */
export const recordStart = '2026-07-04'

export const changesPerDay: number[] = [2, 1, 0, 2, 1, 2, 0, 0, 3, 4, 2, 1, 6, 6, 9, 2, 11, 9, 10, 6, 9, 6, 5, 6, 0, 8, 9, 8, 5, 0, 9, 4, 1, 10, 11, 7, 1, 13, 19, 10, 9, 8, 12, 0, 11, 10, 14, 11, 8, 8, 8, 7, 9, 5, 11, 10, 0, 3, 1, 9, 15, 5, 5, 4, 3, 10, 14, 8, 13, 3, 4, 1, 17, 11, 10, 6, 10, 7, 10, 3, 4, 0, 0, 1, 14, 0, 14, 5, 14, 13, 12, 3, 0, 0, 23, 25, 13, 12, 8, 9, 27, 24, 9, 13, 16, 4, 11, 10, 15, 8, 19, 27, 13, 8, 16, 13, 3, 9, 15, 12, 18, 13, 27, 9, 13, 10, 10, 21, 14, 21, 16, 13, 13, 11, 11, 8, 17, 21, 12, 12, 2, 9, 25, 15, 16, 10, 7, 4, 11, 8, 25, 8]

export interface RecordSnapshot {
  portraitId: string
  date: string
  files: number
  words: number
  changes: number
  days: number
}

export const snapshots: RecordSnapshot[] = [
  { portraitId: '001', date: '2026-07-25', files: 33, words: 50529, changes: 92, days: 22 },
  { portraitId: '002', date: '2026-10-06', files: 71, words: 337919, changes: 622, days: 95 },
  { portraitId: '003', date: '2026-12-02', files: 98, words: 431697, changes: 1403, days: 152 },
]

export const activeDays = 140

/**
 * The record's high point between 002 and 003: its words on 8 November 2026,
 * the day about a quarter of them moved out of the working pages into its
 * history. Counted the same way as the snapshots.
 */
export const peak = { date: '2026-11-08', label: '8 November', words: 516651, between: ['002', '003'] }
