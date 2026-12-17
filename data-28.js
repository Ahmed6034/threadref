/* ThreadRef patch layer 28 - mark the JFE make-up torque figures as confirmed for their source.
   Layers 25, 26 and 27 set torque, torqueMin and torqueMax on the JFE Bear and JFE Lion rows from the
   JFE OCTG Field Service Handbook (September 2021), but did not add those keys to each row's ver list, so
   the detail panel showed the figures with an "unconfirmed" badge. The figures are printed values from the
   cited page, so they belong in ver. This layer only touches rows whose note already cites that handbook;
   it changes no number. */
(function(){
  var R=window.TR_ROWS||[];
  var n=0;
  R.forEach(function(r){
    if(!/JFE OCTG Field Service Handbook/.test(r.notes||'')) return;
    if(r.torque==null) return;
    var v=r.ver;
    if(!v||!v.length) v=[];
    else v=v.slice();
    function add(k){ if(v.indexOf(k)<0) v.push(k); }
    add('torque');
    if(r.torqueMin!=null) add('torqueMin');
    if(r.torqueMax!=null) add('torqueMax');
    r.ver=v;
    n++;
  });
  window.TR_JFETQV_28=n;
})();
