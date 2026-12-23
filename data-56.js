/* ThreadRef patch layer 56 - taper for the API 8-round casing families, and a source clarification on the
   API 8-Round LTC rows filled in layer 55.
   Source: Joypipe casing threading data sheet (Joypipe, an OCTG manufacturer), a pipe mill's reproduction of
   the API 5B casing thread tables, not the standard's own pages. PDF page 3 carries the table headed
   "CASING SHORT - THREAD DIMENSIONS" and PDF page 4 the table headed "CASING LONG - THREAD DIMENSIONS";
   each table is followed by the note "included taper on diameter, all sizes, 0.0625 in. per in."
   https://joypipe.com/wp-content/uploads/2018/07/casing.pdf
   Both pages were rendered and read as images before use, and the sheet's short-thread table was checked
   value for value against API 5B Table 1 on the sizes that appear in both.
   This layer does two things:
   1. Adds the taper to the API 8-Round STC and API 8-Round LTC rows, 0.0625 in/in for the printed ratio 1:16,
      with the note naming the sheet, the page and the fact that it is a mill's reproduction.
   2. Appends a clarification sentence to the layer 55 LTC pitch notes so each one says plainly that the figure
      comes from that reproduction and not from API 5B's own printed page 24.
   Tubing (NU and EUE) is not touched: this sheet prints the taper note only under its casing tables.
   No other family is touched. */
(function(){
  var URL="https://joypipe.com/wp-content/uploads/2018/07/casing.pdf";
  var R=window.TR_ROWS||[];
  var tset=0, tstc=0, tltc=0, clar=0;
  R.forEach(function(r){
    var fam=r.thread;
    if(fam!=="API 8-Round STC" && fam!=="API 8-Round LTC") return;
    var page=(fam==="API 8-Round STC")?"3":"4";
    var table=(fam==="API 8-Round STC")?"CASING SHORT - THREAD DIMENSIONS":"CASING LONG - THREAD DIMENSIONS";
    if(r.taper==null){
      r.taper=0.0625;
      var v=(r.ver&&r.ver.length)?r.ver.slice():[];
      if(v.indexOf("taper")<0) v.push("taper");
      r.ver=v;
      var sent=" Thread taper 1:16, stored as 0.0625 in/in, from the note under the "+table+" table in the Joypipe casing threading data sheet, a pipe mill's reproduction of the API 5B casing thread tables and not the standard's own pages, PDF page "+page+": included taper on diameter, all sizes, 0.0625 in. per in. "+URL;
      var note=(r.notes||"");
      if(note.indexOf("included taper on diameter")<0) note=note.replace(/\s+$/,"")+sent;
      r.notes=note;
      tset++; if(fam==="API 8-Round STC") tstc++; else tltc++;
    }
    if(fam==="API 8-Round LTC"){
      var n2=(r.notes||"");
      if(n2.indexOf("not from API 5B's own printed page 24")<0){
        n2=n2.replace(/\s+$/,"")+" Source clarification: the pitch on this row comes from the Joypipe casing threading data sheet, a pipe mill's reproduction of the API 5B casing thread table, PDF page 4, and not from API 5B's own printed page 24, which no reachable copy of the standard includes. "+URL;
        r.notes=n2;
        clar++;
      }
    }
  });
  window.TR_LAYER56_TAPER=tset;
  window.TR_LAYER56_STC=tstc;
  window.TR_LAYER56_LTC=tltc;
  window.TR_LAYER56_CLARIFY=clar;
})();
