/* ThreadRef patch layer 26 - JFE Lion make-up torque from the JFE OCTG Field Service Handbook.
   Source: JFE Steel OCTG Field Service Handbook, September 2021, "JFELION Make-up Torques / JFELION API"
   tables, PDF pages 56-61 (printed pp. 110-121), Final Torque columns Minimum / Optimum / Maximum.
   The handbook prints one torque column per minimum-yield grade group rather than per grade name:
   "80, 85 ksi" is used for L80 and N80, "90, 95 ksi" for C90, R95 and T95, "105, 110 ksi" for C110 and P110,
   "125 ksi" for Q125. A row is filled only where weight, wall thickness and grade group hit exactly one row
   in the printed table; everything else stays blank. The handbook asks readers to check www.jfetc.com for
   current values, so each note says these are the printed September 2021 figures. */
(function(){
  var R=window.TR_ROWS||[];
  var T={"10.750|55.50|0.495|85 ksi":{"g":"80,85ksi","max":29040,"min":23760,"opt":26400,"p":60},"10.750|60.70|0.545|85 ksi":{"g":"80,85ksi","max":32450,"min":26550,"opt":29500,"p":60},"10.750|65.70|0.595|85 ksi":{"g":"80,85ksi","max":37620,"min":30780,"opt":34200,"p":60},"10.750|73.20|0.672|85 ksi":{"g":"80,85ksi","max":45210,"min":36990,"opt":41100,"p":60},"13.625|88.20|0.625|85 ksi":{"g":"80,85ksi","max":50000,"min":40950,"opt":45500,"p":60},"2.875|6.40|0.217|85 ksi":{"g":"80,85ksi","max":2220,"min":2000,"opt":2100,"p":56},"2.875|6.40|0.217|Q125":{"g":"125ksi","max":2880,"min":2350,"opt":2620,"p":57},"2.875|7.80|0.276|85 ksi":{"g":"80,85ksi","max":3140,"min":2840,"opt":2990,"p":56},"2.875|7.80|0.276|Q125":{"g":"125ksi","max":3990,"min":3270,"opt":3630,"p":57},"2.875|8.60|0.308|85 ksi":{"g":"80,85ksi","max":3420,"min":3100,"opt":3260,"p":56},"2.875|8.60|0.308|Q125":{"g":"125ksi","max":4470,"min":3650,"opt":4060,"p":57},"2.875|9.35|0.340|85 ksi":{"g":"80,85ksi","max":3710,"min":3350,"opt":3530,"p":56},"2.875|9.35|0.340|Q125":{"g":"125ksi","max":4850,"min":3970,"opt":4410,"p":57},"3.500|10.20|0.289|85 ksi":{"g":"80,85ksi","max":4550,"min":3730,"opt":4140,"p":56},"3.500|10.20|0.289|Q125":{"g":"125ksi","max":5960,"min":4880,"opt":5420,"p":57},"3.500|12.70|0.375|85 ksi":{"g":"80,85ksi","max":6030,"min":4940,"opt":5480,"p":56},"3.500|12.70|0.375|Q125":{"g":"125ksi","max":7650,"min":6260,"opt":6950,"p":57},"3.500|14.30|0.430|85 ksi":{"g":"80,85ksi","max":6970,"min":5710,"opt":6340,"p":56},"3.500|14.30|0.430|Q125":{"g":"125ksi","max":8720,"min":7140,"opt":7930,"p":57},"3.500|9.20|0.254|85 ksi":{"g":"80,85ksi","max":3950,"min":3240,"opt":3590,"p":56},"3.500|9.20|0.254|Q125":{"g":"125ksi","max":5280,"min":4320,"opt":4800,"p":57},"4.500|12.60|0.271|85 ksi":{"g":"80,85ksi","max":7360,"min":6030,"opt":6690,"p":56},"4.500|13.50|0.290|85 ksi":{"g":"80,85ksi","max":7570,"min":6200,"opt":6880,"p":56},"4.500|15.20|0.337|85 ksi":{"g":"80,85ksi","max":7890,"min":6460,"opt":7170,"p":56},"4.500|18.90|0.430|85 ksi":{"g":"80,85ksi","max":8640,"min":7070,"opt":7850,"p":56},"5.000|21.40|0.437|85 ksi":{"g":"80,85ksi","max":11290,"min":9310,"opt":10300,"p":56},"5.000|23.20|0.478|85 ksi":{"g":"80,85ksi","max":12230,"min":9970,"opt":11100,"p":56},"5.000|24.10|0.500|85 ksi":{"g":"80,85ksi","max":12550,"min":10250,"opt":11400,"p":56},"5.500|15.50|0.275|85 ksi":{"g":"80,85ksi","max":9890,"min":8510,"opt":9200,"p":56},"5.500|26.80|0.500|85 ksi":{"g":"80,85ksi","max":17720,"min":15240,"opt":16480,"p":56}};
  var GN={"55ksi":"55 ksi","80,85ksi":"80, 85 ksi","90,95ksi":"90, 95 ksi","105,110ksi":"105, 110 ksi","125ksi":"125 ksi","140ksi":"140 ksi"};
  var n=0;
  R.forEach(function(r){
    if(r.thread!=='JFE Lion (JFELION)') return;
    var k=Number(r.od).toFixed(3)+'|'+Number(r.weight).toFixed(2)+'|'+Number(r.wall).toFixed(3)+'|'+r.grade;
    var t=T[k];
    if(!t) return;
    r.torque=t.opt; r.torqueMin=t.min; r.torqueMax=t.max;
    var pp=(110+2*(t.p-56))+'-'+(111+2*(t.p-56));
    var note='Make-up torque from the JFE OCTG Field Service Handbook, September 2021, JFELION API make-up torque table, printed page '+pp+', the "'+GN[t.g]+' Grade Torque (ft-lb)" column: optimum '+t.opt+' ft-lb, minimum '+t.min+', maximum '+t.max+'. The handbook prints one column for each minimum-yield grade group rather than for each grade name, and the grade on this row falls in the '+GN[t.g]+' group. The handbook asks readers to check www.jfetc.com for current values, so these are the printed September 2021 figures.';
    r.notes=((r.notes||'').replace(/\s+Make-up torque is not published for this catalogue row\./,'').replace(/\s+/g,' ').replace(/\s+$/,'')+' '+note).replace(/^\s+/,'');
    n++;
  });
  window.TR_JFETQ_26=n;
})();
