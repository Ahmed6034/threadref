/* ThreadRef patch layer 46 - quarantine of the JFE Lion 5 in threads-per-inch figure.
   Layer 45 set 6 tpi on the JFE Lion rows at 5 in from the JFELION catalogue's own size table. Main asked for that
   figure to be quarantined while two JFE Steel documents disagree, and for the row to say the figure is unresolved
   rather than simply unpublished.
   What the two documents say for these exact rows:
   - JFELION Premium Connection catalogue, document E1E-017-02, PDF dated 15 October 2018, JFELION SIZE TABLE,
     PDF page 4, Thrds/in column: 6 for 5 in at 15.00, 18.00, 21.40, 23.20 and 24.10 lb/ft (SD36 and SD38).
     https://www.jfe-steel.co.jp/en/products/pipes/catalog/e1e-017.pdf
   - JFE OCTG Field Service Handbook, September 2021, section 2.1 JFELION, printed page 6: bands are
     2-7/8 to 2-7/8 at 8, 3-1/2 to 4-1/2 at 6, 5 to 9-5/8 at 5, 9-7/8 to 14 at 4, with one variant note that
     4-1/2 SD51 at 21.5 and 23.7 lb/ft is 5 tpi. 5 in falls in the 5 to 9-5/8 band, so it prints 5.
     https://jfetc.com/brochures/OCTG-Field-Service-Handbook_Sept-2021_PRINT.pdf
   Neither document qualifies 5 in by variant, revision or band boundary in a way that settles it: 5 in is the first
   size of the handbook's second band and the catalogue prints the figure of the neighbouring band, and the handbook's
   only variant exception is at 4-1/2. Both figures are kept in the row note, the value is removed, and the row is
   marked as a conflict so the live view reads "unresolved" instead of "not published".
   Nothing else is touched: other JFE Lion sizes keep the figures layer 45 set. */
(function(){
  var SENT=/ Threads per inch 6 from the JFE Steel JFELION size table, PDF page \d+, Thrds\/in column, for this exact size, weight and wall\./;
  var NOTE=' Threads per inch is unresolved: two JFE Steel documents give different figures for this size. The JFELION Premium Connection catalogue, document E1E-017-02, PDF dated 15 October 2018, JFELION SIZE TABLE, PDF page 4, Thrds/in column, prints 6 (https://www.jfe-steel.co.jp/en/products/pipes/catalog/e1e-017.pdf). The JFE OCTG Field Service Handbook, September 2021, section 2.1 JFELION, printed page 6, prints 5 for the band 5 to 9-5/8 in (https://jfetc.com/brochures/OCTG-Field-Service-Handbook_Sept-2021_PRINT.pdf). Neither document qualifies 5 in by variant, revision or band boundary: 5 in is the first size of the handbook\u2019s second band, the catalogue prints the neighbouring band\u2019s figure, and the handbook\u2019s only variant exception is at 4-1/2 in. Both figures are recorded here and the field is left unresolved rather than published.';
  var R=window.TR_ROWS||[];
  var n=0;
  R.forEach(function(r){
    if(r.thread!=='JFE Lion (JFELION)') return;
    if(Number(r.od)!==5) return;
    if(r.tpi==null) return;
    if(r.tpi!==6) return;
    delete r.tpi;
    if(r.ver&&r.ver.length) r.ver=r.ver.filter(function(f){return f!=='tpi';});
    r.conflict=(r.conflict||{}); r.conflict.tpi=1;
    var note=(r.notes||'').replace(SENT,'');
    if(note.indexOf('Threads per inch is unresolved')<0) note=note.replace(/\s+$/,'')+NOTE;
    r.notes=note;
    n++;
  });
  window.TR_LAYER46_QUARANTINED=n;
})();
