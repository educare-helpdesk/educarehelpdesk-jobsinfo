import { BiseNoteSubject } from './biseNotesTypes';
import { BISE_NOTES_9TH_SCIENCE } from './biseNotes9thScience';
import { BISE_NOTES_9TH_COMPULSORY } from './biseNotes9thCompulsory';
import { BISE_NOTES_10TH_SCIENCE } from './biseNotes10thScience';
import { BISE_NOTES_10TH_COMPULSORY } from './biseNotes10thCompulsory';

export * from './biseNotesTypes';

export const ALL_BISE_NOTE_SUBJECTS: BiseNoteSubject[] = [
  ...BISE_NOTES_9TH_SCIENCE,
  ...BISE_NOTES_9TH_COMPULSORY,
  ...BISE_NOTES_10TH_SCIENCE,
  ...BISE_NOTES_10TH_COMPULSORY,
];

export const BISE_NOTES_9TH: BiseNoteSubject[] = ALL_BISE_NOTE_SUBJECTS.filter(
  (s) => s.classLevel === '9th'
);

export const BISE_NOTES_10TH: BiseNoteSubject[] = ALL_BISE_NOTE_SUBJECTS.filter(
  (s) => s.classLevel === '10th'
);
