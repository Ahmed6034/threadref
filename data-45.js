/* ThreadRef patch layer 45 - threads per inch across the JFE Lion family, from the maker's own size table.
   Source: JFE Steel JFELION catalogue (local copy /downloads/jfelion.pdf), the "JFELION SIZE TABLE", whose columns are
   Outside Diameter, SD, Nominal Weight, Wall Thickness, Nominal Inside Diameter, Thrds/in (tpi), Drift Diameter (API and
   special), Coupling Outside Diameter, Coupling Length and Make-up Loss. It prints a threads-per-inch figure on every
   row, and the figure is constant within a size: 8 at 2-3/8 and 2-7/8 in, 6 at 3-1/2, 4-1/2 and 5 in, 5 at 5-1/2
   through 9-5/8 in, and 4 at 9-7/8, 10-3/4, 13-3/8, 13-5/8 and 14 in.
   Each catalogue row was checked before use: the printed nominal inside diameter plus twice the printed wall
   reproduces a standard size exactly on all 132 rows, and the same table's drift figures agree with the app's own
   Lion drift on all 2,336 rows that carry an exact size, weight and wall match - no exceptions either way.
   Matching is on size, weight and wall together. Rows at sizes or weights the table does not print keep "not
   published"; they are not given a family default. Where a Lion row already carries a threads-per-inch figure that
   agrees with the table, only the source-stated mark and the note are added; no value is changed.
   The JFE Field Service Handbook prints a summary band table that puts 5 in at 5 threads per inch; this catalogue's
   own row for 5-1/8 ... 5 in 21.40, 23.20 and 24.10 lb/ft prints 6, and the per-row maker table is what is followed
   here. That difference is reported to main rather than resolved silently. */
(function(){
  var PAGE={"2.375|4.6|0.19": 4, "2.875|6.4|0.217": 4, "2.875|7.8|0.276": 4, "2.875|8.6|0.308": 4, "2.875|9.35|0.34": 4, "3.5|9.2|0.254": 4, "3.5|10.2|0.289": 4, "3.5|12.7|0.375": 4, "3.5|14.3|0.43": 4, "4.5|12.6|0.271": 4, "4.5|13.5|0.29": 4, "4.5|15.2|0.337": 4, "4.5|17.0|0.38": 4, "4.5|18.9|0.43": 4, "5.0|15.0|0.296": 4, "5.0|18.0|0.362": 4, "5.0|21.4|0.437": 4, "5.0|23.2|0.478": 4, "5.0|24.1|0.5": 4, "5.5|15.5|0.275": 4, "5.5|17.0|0.304": 4, "5.5|20.0|0.361": 4, "5.5|23.0|0.415": 4, "5.5|26.0|0.476": 4, "5.5|26.8|0.5": 4, "6.625|24.0|0.352": 4, "6.625|28.0|0.417": 4, "6.625|32.0|0.475": 4, "7.0|23.0|0.317": 4, "7.0|26.0|0.362": 4, "7.0|29.0|0.408": 4, "7.0|32.0|0.453": 4, "7.0|35.0|0.498": 4, "7.0|38.0|0.54": 4, "7.625|26.4|0.328": 5, "7.625|29.7|0.375": 5, "7.625|33.7|0.43": 5, "7.625|35.8|0.46": 5, "7.625|39.0|0.5": 5, "7.625|42.8|0.562": 5, "8.625|40.0|0.45": 5, "8.625|44.0|0.5": 5, "8.625|49.0|0.557": 5, "8.625|52.0|0.595": 5, "8.625|54.0|0.625": 5, "8.625|57.4|0.656": 5, "9.625|43.5|0.435": 5, "9.625|47.0|0.472": 5, "9.625|53.5|0.545": 5, "9.625|58.4|0.595": 5, "9.875|62.8|0.625": 5, "9.875|65.3|0.65": 5, "9.875|66.4|0.661": 5, "9.875|66.9|0.668": 5, "9.875|67.5|0.678": 5, "9.875|68.0|0.694": 5, "9.875|68.9|0.7": 5, "10.75|55.5|0.495": 5, "10.75|60.7|0.545": 5, "10.75|65.7|0.595": 5, "10.75|73.2|0.672": 5, "13.375|68.0|0.48": 5, "13.375|72.0|0.514": 5, "13.375|77.0|0.55": 5, "13.625|88.2|0.625": 5, "14.0|100.0|0.7": 5};
  var TPI={"2.375": 8, "2.875": 8, "3.5": 6, "4.5": 6, "5": 6, "5.5": 5, "6.625": 5, "7": 5, "7.625": 5, "8.625": 5, "9.625": 5, "9.875": 4, "10.75": 4, "13.375": 4, "13.625": 4, "14": 4};

  var R=window.TR_ROWS||[];
  var set=0, marked=0;
  function lookup(od,w,wall){
    var a=String(Number(od)), b=String(Number(w)), c=String(Number(wall));
    for(var kk in PAGE){
      var p=kk.split('|');
      if(String(Number(p[0]))===a && String(Number(p[1]))===b && String(Number(p[2]))===c) return {page:PAGE[kk], t:TPI[a]};
    }
    return null;
  }
  R.forEach(function(r){
    if(r.thread!=='JFE Lion (JFELION)') return;
    var m=lookup(r.od,r.weight,r.wall);
    if(!m || m.t==null) return;
    var note=(r.notes||'');
    var sent=' Threads per inch '+m.t+' from the JFE Steel JFELION size table, PDF page '+m.page+', Thrds/in column, for this exact size, weight and wall.';
    if(r.tpi==null){
      r.tpi=m.t;
      var v=(r.ver&&r.ver.length)?r.ver.slice():[];
      if(v.indexOf('tpi')<0) v.push('tpi');
      r.ver=v;
      if(note.indexOf('JFELION size table, PDF page')<0) note=note.replace(/\s+$/,'')+sent;
      r.notes=note; set++;
    } else if(r.tpi===m.t){
      var v2=(r.ver&&r.ver.length)?r.ver.slice():[];
      if(v2.indexOf('tpi')<0){
        v2.push('tpi'); r.ver=v2;
        if(note.indexOf('JFELION size table, PDF page')<0) note=note.replace(/\s+$/,'')+sent;
        r.notes=note; marked++;
      }
    }
  });
  window.TR_LAYER45_TPI=set;
  window.TR_LAYER45_MARKED=marked;
})();
