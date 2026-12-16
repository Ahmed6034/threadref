/* ThreadRef patch layer 23 - coupling outside diameter for 1-1/16 in non-upset tubing.
   This was the last API tubing size without a coupling outside diameter: the coupling maker's NUE
   table starts at 1.315 in, and the tubing reference table prints no row for it. Two other sources
   do print it, and they agree: a tubing guide's non-upset column gives 1.313 in for 1.050 tubing,
   and a coupling supplier's table gives 33.35 mm for the same coupling, which is 1.313 in. The
   guide's column is headed "COUPLING I.D." although every figure under it is a coupling outside
   diameter - they match the coupling ODs printed elsewhere for every other size in that table - and
   the note says so rather than hiding it.
   Sources: Joy Pipe OCTG tubing brochure, quick reference API tubing guide, page 49, non-upset
   column (https://joypipe.com/wp-content/uploads/2018/07/tubing.pdf); zs-oilfieldequip API tubing
   couplings table, 1.050 NUE coupling, 33.35 mm outside diameter. */
(function(){
  var R=window.TR_ROWS||[];
  var n=0;
  R.forEach(function(r){
    if(r.thread!=='API NU (NUE) tubing') return;
    if(Number(r.od)!==1.05) return;
    if(r.cplOD!==undefined&&r.cplOD!==null&&r.cplOD!=='') return;
    r.cplOD=1.313;
    if(!r.ver) r.ver=[];
    if(r.ver.indexOf('cplOD')<0) r.ver.push('cplOD');
    r.notes=(r.notes?r.notes+' ':'')+'Coupling outside diameter 1.313 in for 1-1/16 in non-upset tubing, from the Joy Pipe tubing guide, page 49, non-upset column (that column is headed coupling ID although every figure under it is a coupling outside diameter), and agreeing with a coupling supplier table that gives 33.35 mm for the same coupling.';
    n++;
  });
  window.TR_CPLOD_23=n;
})();
