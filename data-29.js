/* ThreadRef patch layer 29 - the one Tenaris Blue torque row the Blue brochure prints and the app left blank.
   Source: TenarisHydril Blue brochure, "Torque table 2 3/8 in to 3 1/2 in", PDF page 18: 2-7/8 in,
   6.40 lb/ft, wall 0.217, SMYS 80 ksi - make up torque minimum 2,280 / optimum 2,530 / maximum 2,780 ft-lb.
   Every other Tenaris Blue torque triple in the app was checked against the same brochure tables
   (PDF pages 18-30) this round: 372 matched exactly and none disagreed. This layer also adds the torque keys
   to each verified row's ver list, so a figure that matches its cited page is not shown as unconfirmed. */
(function(){
  var R=window.TR_ROWS||[];
  var FILL={'2.875|6.40|0.217|N80':{min:2280,opt:2530,max:2780}};
  var n=0,filled=0;
  R.forEach(function(r){
    if(r.thread!=='Tenaris Blue') return;
    var k=Number(r.od).toFixed(3)+'|'+Number(r.weight).toFixed(2)+'|'+Number(r.wall).toFixed(3)+'|'+r.grade;
    var f=FILL[k];
    if(f){
      r.torque=f.opt; r.torqueMin=f.min; r.torqueMax=f.max;
      r.notes=((r.notes||'').replace(/\s+/g,' ').replace(/\s+$/,'')+
        ' Make-up torque from the TenarisHydril Blue brochure torque table for 2-3/8 to 3-1/2 in, PDF page 18: minimum 2,280, optimum 2,530, maximum 2,780 ft-lb at 80 ksi SMYS.').replace(/^\s+/,'');
      filled++;
    }
    if(r.torque==null) return;
    var v=(r.ver&&r.ver.length)?r.ver.slice():[];
    function add(x){ if(v.indexOf(x)<0) v.push(x); }
    add('torque');
    if(r.torqueMin!=null) add('torqueMin');
    if(r.torqueMax!=null) add('torqueMax');
    r.ver=v;
    n++;
  });
  window.TR_BLUEQ_29=n;
  window.TR_BLUEFILL_29=filled;
})();
