/**
 * Parses a ChordPro-like string into an array of parsed lines.
 * Each line is an array of segments. A segment has { text, chord }.
 * Example: "I'll leave my [C]door open"
 * Parsed to: [ { text: "I'll leave my " }, { chord: "C", text: "door open" } ]
 */
export function parseChords(rawText) {
  if (!rawText) return [];
  const lines = rawText.split('\n');
  
  return lines.map(line => {
    // If line has no chords, just return it as a single segment
    if (!line.includes('[')) {
      return [{ chord: null, text: line }];
    }

    const segments = [];
    const regex = /\[(.*?)\]/g;
    let match;
    let lastIndex = 0;

    while ((match = regex.exec(line)) !== null) {
      // Text before the chord
      if (match.index > lastIndex) {
        segments.push({
          chord: null,
          text: line.substring(lastIndex, match.index)
        });
      }
      
      // The chord and the text after it (until the next chord or end of line)
      const chord = match[1];
      const nextMatchIndex = regex.lastIndex; // where the next match starts looking
      const nextOpenBracket = line.indexOf('[', nextMatchIndex);
      
      let textAfterChord = '';
      if (nextOpenBracket !== -1) {
        textAfterChord = line.substring(nextMatchIndex, nextOpenBracket);
      } else {
        textAfterChord = line.substring(nextMatchIndex);
      }
      
      segments.push({
        chord,
        text: textAfterChord
      });
      
      // We manually advance regex if we consumed text, but regex.lastIndex is already at the end of the `]`
      lastIndex = nextOpenBracket !== -1 ? nextOpenBracket : line.length;
    }

    return segments;
  });
}
