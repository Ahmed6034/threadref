/* ThreadRef patch layer 27 - JFE Lion make-up torque, sizes the handbook prints without a Maximum.
   Source: JFE Steel OCTG Field Service Handbook, September 2021, "JFELION API" make-up torque tables,
   PDF pages 58-59 (printed pp. 114-117). Those pages print the "80, 85 ksi Grade Torque" table with the
   Minimum and Optimum cells filled and the Maximum cell left empty for every size, while the paired
   "90, 95 ksi" table on the same pages is complete. So this layer sets torque (optimum) and torqueMin
   only, and leaves torqueMax blank: the source prints no maximum for these rows and none is invented.
   Rows are matched on weight, wall thickness and grade group; a row with no unique match is untouched. */
(function(){
  var R=window.TR_ROWS||[];
  var T={"7.625|26.40|0.328|85 ksi":{"g":"80,85ksi","max":null,"min":10900,"opt":11720,"p":58},"7.625|29.70|0.375|85 ksi":{"g":"80,85ksi","max":null,"min":12100,"opt":13010,"p":58},"7.625|33.70|0.430|85 ksi":{"g":"80,85ksi","max":null,"min":15700,"opt":16880,"p":58},"7.625|35.80|0.460|85 ksi":{"g":"80,85ksi","max":null,"min":17300,"opt":18600,"p":58},"7.625|42.80|0.562|85 ksi":{"g":"80,85ksi","max":null,"min":23800,"opt":25590,"p":58},"8.625|57.40|0.656|85 ksi":{"g":"80,85ksi","max":null,"min":30900,"opt":33990,"p":58},"9.625|43.50|0.435|85 ksi":{"g":"80,85ksi","max":null,"min":22800,"opt":25080,"p":58},"9.625|53.50|0.545|85 ksi":{"g":"80,85ksi","max":null,"min":26800,"opt":29480,"p":58},"9.625|58.40|0.595|85 ksi":{"g":"80,85ksi","max":null,"min":30100,"opt":33110,"p":58},"9.875|62.80|0.625|85 ksi":{"g":"80,85ksi","max":null,"min":32700,"opt":35970,"p":58},"9.875|65.30|0.650|85 ksi":{"g":"80,85ksi","max":null,"min":34500,"opt":37950,"p":58},"9.875|66.40|0.661|85 ksi":{"g":"80,85ksi","max":null,"min":35300,"opt":38830,"p":58},"9.875|66.90|0.668|85 ksi":{"g":"80,85ksi","max":null,"min":35800,"opt":39380,"p":58},"9.875|67.50|0.678|85 ksi":{"g":"80,85ksi","max":null,"min":36700,"opt":40370,"p":58},"9.875|68.90|0.700|85 ksi":{"g":"80,85ksi","max":null,"min":38000,"opt":41800,"p":58}};
  var GN={"55ksi":"55 ksi","80,85ksi":"80, 85 ksi","90,95ksi":"90, 95 ksi","105,110ksi":"105, 110 ksi","125ksi":"125 ksi","140ksi":"140 ksi"};
  var n=0;
  R.forEach(function(r){
    if(r.thread!=='JFE Lion (JFELION)') return;
    var k=Number(r.od).toFixed(3)+'|'+Number(r.weight).toFixed(2)+'|'+Number(r.wall).toFixed(3)+'|'+r.grade;
    var t=T[k];
    if(!t) return;
    r.torque=t.opt; r.torqueMin=t.min;
    var pp=(114+2*(t.p-58))+'-'+(115+2*(t.p-58))+' and '+(116+2*(t.p-58))+'-'+(117+2*(t.p-58));
    var note='Make-up torque from the JFE OCTG Field Service Handbook, September 2021, JFELION API make-up torque table, printed page '+pp+', the "'+GN[t.g]+' Grade Torque (ft-lb)" column: minimum '+t.min+' ft-lb, optimum '+t.opt+' ft-lb. The handbook leaves the Maximum cell of that column empty for these sizes, so the maximum stays not published rather than being estimated. The handbook asks readers to check www.jfetc.com for current values, so these are the printed September 2021 figures.';
    r.notes=((r.notes||'').replace(/\s+Make-up torque is not published for this catalogue row\./,'').replace(/\s+/g,' ').replace(/\s+$/,'')+' '+note).replace(/^\s+/,'');
    n++;
  });
  window.TR_JFETQ_27=n;
})();
