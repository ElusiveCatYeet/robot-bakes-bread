// One Image: A Friendly Robot Trying to Bake Bread
// Entry image: image.png (square 1024x1024, PNG)
//
// Revision note: the image itself was reviewed and kept unchanged —
// the composition already lands the joke (small robot, huge leaning
// loaf, glowing proud face). This round strengthened the words
// around it: caption, alt text, and the story the details tell.

export const title = "Proud of the Lean";
export const image = "image.png";
export const caption = "It leans. He knows it leans. He is showing you anyway.";
export const description =
  "A tiny, earnest kitchen robot dusted in flour — chef hat askew, " +
  "handprint on its belly, flour footprints behind it — hoists a " +
  "hilariously lopsided sourdough loaf nearly twice its height, " +
  "glowing face squeezed shut with pride. Not a failed bake: a trophy lift.";
export const altText =
  "A tiny flour-dusted kitchen robot in a chef hat, glowing blue eyes " +
  "squeezed shut with pride, hoisting an oversized lopsided sourdough " +
  "loaf above its head on a sunlit wooden kitchen counter.";
export const compositionNotes = [
  "One joke, read in a second: small baker, enormous leaning loaf, total pride.",
  "The flour mess (hat, belly handprint, footprints, counter) proves he did the work.",
  "Warm window light keeps the imperfect loaf loved, not mocked — friendly, per the brief.",
  "Second-look details: handprint, footprints, flour bowl, bench scraper, stand mixer.",
] as const;

export const alternativesRejected = [
  "Perfect symmetrical loaf — prettier, forgettable; the lean is the personality.",
  "Struggling/sheepish robot — meaner joke; pride keeps it friendly, per the brief.",
  "Tidy studio backdrop — erases the flour evidence that turns a pose into a finished job.",
  "Titles 'First Loaf' / 'Bread Winner' — name only half the image; 'Proud of the Lean' names flaw and feeling.",
] as const;
export const thumbnailNote =
  "At thumbnail size the cyan face and diagonal loaf read first; " +
  "flour handprint and footprints reward opening it full-size.";

console.log(`${title}: ${image}`);
console.log(caption);
