/* ThreadRef patch layer 39 - withdraws a coupling outside diameter that cannot be right on nine JFE Bear rows.
   An internal consistency pass over all 13,886 rows looked for values that contradict each other: a coupling
   outside diameter smaller than the pipe it carries, a coupling inside diameter at or above the coupling outside
   diameter, torque minimum above optimum or optimum above maximum, a drift at or above the pipe inside diameter,
   and any field listed as source-stated while its value is empty. The torque, drift and badge checks came back
   clean. Nine rows failed the coupling check: JFE Bear at 7 in (23 and 32 lb/ft), 8.625 in (32 and 40) and
   9.625 in (40, 43.5, 47, 53.5 and 58.4) all carried a coupling outside diameter of 5.000 in, which is smaller
   than the pipe itself at every one of those sizes and is the coupling outside diameter of the 4-1/2 in size, so
   it was copied from the wrong block. The JFE handbook the rows cite prints no coupling outside diameter for
   this connection, so there is no figure to put in its place: the value is withdrawn rather than guessed, and the
   row note says why. Coupling inside diameter and coupling length on those rows follow a sensible size ladder
   (9.969 in at 4-1/2, 11.369 at 7, 11.769 at 9-5/8) and are left alone. No other value is touched. */
(function(){
  var R=window.TR_ROWS||[];
  var n=0;
  R.forEach(function(r){
    if(r.thread!=='JFE Bear (JFEBEAR)') return;
    if(r.cplOD==null||r.od==null) return;
    if(!(r.cplOD<r.od)) return;
    delete r.cplOD;
    if(r.ver&&r.ver.length) r.ver=r.ver.filter(function(f){return f!=='cplOD';});
    var note=(r.notes||'').replace(/\s+$/,'');
    if(note.indexOf('Coupling outside diameter is not shown')<0){
      note=note+' Coupling outside diameter is not shown: the figure recorded for this row (5.000 in) is the coupling outside diameter of the 4-1/2 in size and is smaller than this pipe, so it was withdrawn rather than carried, and the JFE handbook cited for this row prints no coupling outside diameter for this connection.';
    }
    r.notes=note;
    n++;
  });
  window.TR_CPLOD_39_WITHDRAWN=n;
})();
