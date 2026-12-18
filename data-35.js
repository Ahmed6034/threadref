/* ThreadRef patch layer 35 - withdraws the make-up loss added to the API NU and EUE tubing rows in layer 34.
   Layer 34 took column L4 from API Spec 5B Table 6 and Table 7 and published it as the app's Make-up loss. The
   table heading for that column is "End of Pipe Length: to Center Face of Coupling, Power Tight", and the
   dimension sketch on the facing page marks it as the basic power-tight position of the coupling centre. That is
   a position dimension on the thread drawing. No source in this build says in so many words that it is the axial
   length a connection loses when it is made up, which is what this app's Make-up loss field means. Reading a
   dimension correctly does not license renaming it, so the figure is withdrawn rather than kept with a caveat:
   the 160 rows go back to showing "not published" for make-up loss, the field is removed from each row's list of
   source-stated fields, and the sentence layer 34 appended to the row notes is removed. Each row keeps a short
   note saying the figure is not shown and why, so the same mapping is not re-added without a source that states
   it. Thread length and every other value are untouched. */
(function(){
  var R=window.TR_ROWS||[];
  var FAM={'API NU (NUE) tubing':1,'API EUE tubing':1};
  var WHY=' Make-up loss is not shown: no cited source states that the thread table\u2019s L4 is make-up loss.';
  var n=0;
  R.forEach(function(r){
    if(!FAM[r.thread]) return;
    if(r.makeupLoss==null) return;
    delete r.makeupLoss;
    if(r.ver&&r.ver.length){
      r.ver=r.ver.filter(function(f){return f!=='makeupLoss';});
    }
    var note=(r.notes||'');
    var i=note.indexOf(' Make-up loss ');
    if(i>0&&note.indexOf('is the L4 figure for this pipe size',i)>0) note=note.slice(0,i);
    note=note.replace(/\s+$/,'');
    if(note.indexOf('Make-up loss is not shown')<0) note=note+WHY;
    r.notes=note;
    n++;
  });
  window.TR_MLOSS_35_WITHDRAWN=n;
})();
