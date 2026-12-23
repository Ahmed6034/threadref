/* ThreadRef record layer 58 - why coupling length and joint strength are left blank on the API 8-round
   families. This layer changes no row. It is committed to the repository as the written record of a decision
   and is deliberately NOT added to DATA_FILES, so the app does not fetch it.

   The two fields are blank on every API row: API 8-Round STC 149, API 8-Round LTC 170, API NU (NUE) 89,
   API EUE 71, API Buttress 2. The Joypipe casing threading data sheet prints both quantities in its
   "CASING DIMENSIONS & PROPERTIES - 8 ROUND THREADS" table (PDF pages 5, 7, 9, 11, 13), so a fill was
   attempted and stopped for two reasons, both confirmed by main on 24 December 2024.

   1. Joint strength: the two independent documents do not agree row for row. Read by eye on 4-1/2 in,
      Joypipe page 5 against Baker Tech Facts page 5-17 (PDF page 110):
        H-40 77 both; K-55 112 both; 10.50 K-55 146 both; 11.60 K-55 170 short / 180 long both;
        L-80 212 against 211; N-80 223 against 222; P-110 279 against 278; 13.50 L-80 257 against 256;
        13.50 N-80 270 both; 13.50 P-110 338 against 337; 15.10 P-110 406 against 405.
      Four rows agree exactly and six are 1000 lb apart. Main ruled that a thousand-pound difference is two
      different printed numbers, so the field stays blank rather than one figure being chosen.

   2. Even where the figures agree, the Joypipe sheet prints its grades as single letters H, K, C, N, P and V
      and carries no legend anywhere in the document that says which grade each letter is. Matching C to L-80
      because its figures sit beside L-80 in Tech Facts is an inference, and the definition rule forbids
      shipping a value on that basis.

   3. Coupling length has no anchor at all: Baker Tech Facts prints coupling or joint OD but no coupling length
      column, so the agreement check cannot be run on that field. Main ruled the field stays blank and that no
      further rounds should be spent looking for a third reference; one may be used later only if it turns up
      incidentally in a document already being read for something else, under the same agreement rule.

   Consequence for the app: coupling length and joint strength continue to read "not published" on the API
   families, and that is the correct state, not a missing fill. The sheet's coupling OD column, which the app
   already cites on these rows, does match the app (5.000 at 4-1/2), which is how the rows were confirmed to be
   the right ones during the comparison.
   Sources:
   https://joypipe.com/wp-content/uploads/2018/07/casing.pdf
   Baker Hughes, Tech Facts, "Dimensional Data and Minimum Performance Properties of Casing", page 5-17.
*/
(function(){
  window.TR_LAYER58_RECORD="coupling length and joint strength left blank on the API families: sources disagree by up to 1000 lb and the mill sheet prints grades without a legend";
})();
