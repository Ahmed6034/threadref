/* ThreadRef patch layer 44 - threads per inch on the API 8-round families, and a note cleanup on the JFE Bear rows.
   Part 1, API 8-round short-thread casing: API Specification 5B, Table 1 "Casing Short-thread Dimensions", printed
   pages 19 and 20, carries a "No. of threads per in." column and prints 8 for every size it lists. Every API
   8-Round STC row in the catalogue is at one of those sizes, so all 149 rows take 8 and are marked source-stated.
   Part 2, API round-thread tubing: API Specification 5B, Table 6 "Non-upset Tubing Thread Dimensions" and Table 7
   "External-upset Tubing Thread Dimensions", printed pages 26 and 27, print the threads-per-inch column per size:
   10 for 1.050 through 3.500 in, 8 for 4.000 and 4.500 in non-upset, and 10 for 1.050 through 1.900 in, 8 for
   2.375 through 4.500 in external-upset. The copy held is a one-page reproduction of those two tables
   (api5b_threads.pdf, its only page), so the note says so rather than claiming the spec's own page. The two tables
   differ at the same size - 2-3/8 non-upset is 10, external-upset is 8 - so each row is matched inside its own
   family, never across the two.
   Part 3, cleanup of notes written by layers 41 and 42: on rows that carry both threads-per-inch sentences the older
   shorter one is dropped and the one naming the document, pages and column stays; where the coupling inside diameter
   is described twice the shorter sentence is dropped. No value changes in part 3.
   Nothing else is touched: no torque, no make-up loss, no dimensions, and no row outside these three families. */
(function(){
  var NU={'1.05':10,'1.315':10,'1.66':10,'1.9':10,'2.375':10,'2.875':10,'3.5':10,'4':8,'4.5':8};
  var EUE={'1.05':10,'1.315':10,'1.66':10,'1.9':10,'2.375':8,'2.875':8,'3.5':8,'4':8,'4.5':8};
  var STC={'4.5':8,'5':8,'5.5':8,'6.625':8,'7':8,'7.625':8,'8.625':8,'9.625':8,'10.75':8,'11.75':8,'13.375':8,'16':8,'18.625':8,'20':8};
  function key(od){ var s=String(od); return s; }
  function norm(od){ var n=Number(od); return String(n); }
  var NOTE_STC=' Threads per inch 8 from API Specification 5B, Table 1 \u201cCasing Short-thread Dimensions\u201d, printed pages 19 and 20, \u201cNo. of threads per in.\u201d column, which prints 8 for this size.';
  var NOTE_NU=' Threads per inch from API Specification 5B, Table 6 \u201cNon-upset Tubing Thread Dimensions\u201d, \u201cNo. of threads per inch\u201d column, which prints %T% for this size; the copy held is a one-page reproduction of that table (api5b_threads.pdf, page 1).';
  var NOTE_EUE=' Threads per inch from API Specification 5B, Table 7 \u201cExternal-upset Tubing Thread Dimensions\u201d, \u201cNo. of threads per inch\u201d column, which prints %T% for this size; the copy held is a one-page reproduction of that table (api5b_threads.pdf, page 1).';
  var S41=' Threads per inch 5 from the same maker table, whose threads-per-inch column prints 5 for this connection; the earlier figure of 8 was the API 8-round value, not this connection\u2019s.';
  var DUPID=' Coupling inside diameter is not printed by that table and stays unverified.';
  var R=window.TR_ROWS||[];
  var set=0, cleaned=0;
  R.forEach(function(r){
    var note=(r.notes||'');
    if(r.thread==='API 8-Round STC'){
      var t=STC[norm(r.od)];
      if(t!=null && r.tpi==null){
        r.tpi=t;
        var v=(r.ver&&r.ver.length)?r.ver.slice():[];
        if(v.indexOf('tpi')<0) v.push('tpi');
        r.ver=v;
        if(note.indexOf('Table 1 \u201cCasing Short-thread Dimensions\u201d')<0) note=note.replace(/\s+$/,'')+NOTE_STC;
        r.notes=note; set++;
      }
      return;
    }
    if(r.thread==='API NU (NUE) tubing'||r.thread==='API EUE tubing'){
      var isNu=r.thread==='API NU (NUE) tubing';
      var tt=(isNu?NU:EUE)[norm(r.od)];
      if(tt!=null && r.tpi==null){
        r.tpi=tt;
        var v2=(r.ver&&r.ver.length)?r.ver.slice():[];
        if(v2.indexOf('tpi')<0) v2.push('tpi');
        r.ver=v2;
        var add=(isNu?NOTE_NU:NOTE_EUE).replace('%T%',String(tt));
        if(note.indexOf(isNu?'Table 6':'Table 7')<0) note=note.replace(/\s+$/,'')+add;
        r.notes=note; set++;
      }
      return;
    }
    if(r.thread==='JFE Bear (JFEBEAR)'){
      var changed=false;
      if(note.indexOf(S41)>=0 && note.indexOf('Threads per inch 5 from the JFE Steel JFEBEAR catalogue')>=0){
        note=note.split(S41).join(''); changed=true;
      }
      if(note.indexOf(DUPID)>=0 && note.indexOf('Coupling inside diameter is not shown')>=0){
        note=note.split(DUPID).join(''); changed=true;
      }
      if(changed){ r.notes=note; cleaned++; }
    }
  });
  window.TR_LAYER44_TPI=set;
  window.TR_LAYER44_NOTES=cleaned;
})();
