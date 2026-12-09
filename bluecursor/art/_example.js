/* FORMAT EXAMPLE. A sprite = { w, h, frames: { <animation>: [frame, frame, ...] }, fps: { <animation>: n } }.
   A frame = array of h strings, each exactly w characters, using palette keys from palette.js ('.' = transparent).
   Characters face RIGHT. The bottom row of the frame is the ground line (feet touch it). */
(function (root) {
  var S = root.BC_SPRITES = root.BC_SPRITES || {};
  S.coin = {
    w: 8, h: 8,
    fps: { spin: 8 },
    frames: {
      spin: [
        ['..kkkk..', '.kyyyyk.', 'kyYyyyOk', 'kyYyyyOk', 'kyyyyyOk', 'kyyyyOOk', '.kOOOOk.', '..kkkk..'],
        ['...kk...', '..kyyk..', '..kYyk..', '..kYyk..', '..kyOk..', '..kyOk..', '..kOOk..', '...kk...']
      ]
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
