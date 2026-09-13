// Part of the APK.audio project — http://APK.audio — made by Anthony Kuzub
// MIT Licence. Free, for everyone, for ever. Full text in LICENSE at the root.
/* The shared mutable state of the drum, and the only place it lives.
 *
 * Every file under js/ is a classic script, so a top-level `let` here lands in
 * the global lexical environment and every other module reads it by bare name.
 * That is the whole mechanism; there is no module system and none is needed.
 *
 * OWNS: the drum's rotation and velocity, the drag gesture, the rendered slice
 * text and colours, and the three display toggles. SLICE_COUNT is the drum's
 * geometry and is read, never written.
 *
 * MUST NOT mirror any of it onto `window`. Fourteen `window.x = x` lines used
 * to sit at the bottom of this file; because they copy a value rather than
 * alias a binding, every one of them froze at its initial value the moment the
 * page loaded and never tracked the variable again. Nothing read them, which is
 * the only reason it never showed. A function that inline `onclick=` has to
 * reach IS exported on `window` -- see controls.js -- but state never is.
 */

// How many panels the drum has. This was `const count = 48` in updateTransform()
// and `const totalSlices = 48` in applyNames(), with a <title> and a built-in
// list generator that both said 100 -- so the wheel silently showed the first 48
// entries of a hundred-item list and nothing said why.
const SLICE_COUNT = 48;

let rotation = 0, velocity = 0, isDragging = false;
let lastY = 0, lastTime = 0;
let sliceItems = [], sliceColors = [], lastIndex = -1;
let isMuted = true, isFlat = false, gameMode = false, lightSequence = 0;

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
const colors = ['#C71C22', '#E25822', '#E9B100', '#008C45', '#009ECA', '#004B98', '#663399', '#D1225B'];
