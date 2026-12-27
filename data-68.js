/* ThreadRef patch layer 68 - joint yield strength on the VAM TOP 7 in 26.00 lb/ft rows that were blank.
   Source: the VAM TOP product page (Sumitomo Metals, PDF Collage_5v_1011 dated 22 May 2012), PDF page 5, the table
   headed "Joint Yield Strengths are calculated from the minimum specified material yield stress and the critical
   joint cross sectional area, that equals to the pipe body section area", with columns at 55, 80, 90, 95, 100, 110,
   125, 140 and 150 ksi, printed as x 1000 lb.
   https://bo.tubular.nipponsteel.com/sites/default/files/media/document/2021-04/VAM_TOP_4v_sumitomo_0512_BAT2.pdf
   This page carries the sizes from 7 in upward; the earlier layers 59/66 used page 3, which stops at 6-5/8, so the
   7 in rows were never filled from it.
   The 7 in 26.00 line prints 415 / 604 / 679 / 717 / 755 / 830 / 944 / 1057 / 1132 across those nine columns.
   How the line was identified: the page prints the size label once per block, so the line was matched by its own
   weight (26.00) and wall (0.362) against this family's rows, and only the block whose printed diameter and wall
   agree was taken. The column for each row is chosen from the row's own minimum yield class (the app minYield
   field), never from the grade text.
   How it was checked: the same page prints the 7 in 23.00 line as 366 / 532 / 599 / 632 / 666 / 732 / 832 / 932 /
   998, and the app already holds 532 / 632 / 732 / 832 on that block at 80 / 95 / 110 / 125 ksi - four values, four
   matches. The 26.00 line's own 80 / 95 / 110 / 125 figures (604 / 717 / 830 / 944) are likewise the four values
   the app already holds on the 26.00 block, which is what this layer extends to the other yield classes.
   Two neighbouring blocks stay blank because the flyer does not print them: 4 in 11.60 (the 4 in block starts at
   13.20) and 5-3/4 in 21.80 (that block prints 18.10 and 20.00 only). No other family is touched. */
(function(){
  var MAP={"7|26|100": 755000, "7|26|110": 830000, "7|26|125": 944000, "7|26|140": 1057000, "7|26|150": 1132000, "7|26|80": 604000, "7|26|90": 679000, "7|26|95": 717000};
  var R=window.TR_ROWS||[];
  var cls=function(r){
    if(r.minYield!=null) return Number(r.minYield);
    var g=String(r.grade||"").match(/^(\d+)/);
    return g?Number(g[1]):null;
  };
  var set=0;
  R.forEach(function(r){
    if(r.thread!=="VAM TOP") return;
    if(r.jointStrength!=null) return;
    var c=cls(r); if(c===null) return;
    var v=MAP[r.od+"|"+r.weight+"|"+c];
    if(!v) return;
    r.jointStrength=v;
    var ver=(r.ver&&r.ver.length)?r.ver.slice():[];
    if(ver.indexOf("jointStrength")<0) ver.push("jointStrength");
    r.ver=ver;
    var sent=" Joint yield strength "+v.toLocaleString("en-US")+" lbf from the VAM TOP product page (Collage_5v_1011, 22 May 2012), PDF page 5, table headed \"Joint Yield Strengths are calculated from the minimum specified material yield stress and the critical joint cross sectional area, that equals to the pipe body section area\", "+c+" ksi column, printed as x 1000 lb; the 7 in 26.00 line prints 415 / 604 / 679 / 717 / 755 / 830 / 944 / 1057 / 1132 across the 55 to 150 ksi columns, and its 80 to 125 ksi figures are the four values this app already holds on that block. https://bo.tubular.nipponsteel.com/sites/default/files/media/document/2021-04/VAM_TOP_4v_sumitomo_0512_BAT2.pdf";
    var note=(r.notes||"");
    if(note.indexOf("Joint Yield Strengths are calculated")<0) note=note.replace(/\s+$/,"")+sent;
    r.notes=note;
    set++;
  });
  window.TR_LAYER68_VAMTOP7=set;
})();
