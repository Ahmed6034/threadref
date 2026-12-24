/* ThreadRef patch layer 60 - joint yield strength for VAM TOP HC and VAM TOP HT rows that had none.
   Two sources, one table each, both PDF page 3:
   VAM TOP HC flyer, Sumitomo Metals, document VAM_TOPHC_3v_USA_1009 (third edition, USA, October 2009), table
   headed "VAM TOP HC regular yield strength (1000 lb.)", columns 65, 75, 80, 85, 90, 95, 100, 110, 120, 125, 135
   and 140 ksi.
   VAM TOP HT flyer, Sumitomo Metals, document VAM_TopHT_sumitomo_1209 (December 2009), table headed "VAM TOP HT
   regular yield strength (1000 lb.)", same twelve ksi columns.
   https://bo.tubular.nipponsteel.com/sites/default/files/media/document/2021-04/VAM_TOPHC_sumitomo_1209.pdf
   https://bo.tubular.nipponsteel.com/sites/default/files/media/document/2021-04/VAM_TopHT_sumitomo_1209.pdf
   Both pages print the note: "Joint yield strengths are calculated from the minimum specified material yield
   stress and the critical joint cross sectional area, pipe or coupling, as appropriate." So on these two
   connections the printed figure can be the pipe body or the coupling, whichever is lower; it is still the joint
   yield strength of the connection, which is what this field holds.
   The column for each row is chosen from that row own minimum yield class (the app minYield field), never from the
   grade text. The tables print 1000 lb and the app field is lbf, so each value is multiplied by 1000.
   How the table was read: the size label is printed once per block, so each printed line was sized from its own
   weight and wall thickness against the app rows for that family (weight and wall together are unique per size
   here). Where a printed line carried exactly as many numbers as the table has columns they were taken in column
   order; otherwise each number was matched to the nearest column.
   How the column mapping was checked before use: the app already carries joint yield strength from the Vallourec
   VAM Services configurator on 48 rows of each family. Running each table against those gave 40 matches and 0
   disagreements per family (the other 8 are weights the flyer does not print). So the tables, the column
   selection and the unit all reproduce values the app already held from another source.
   Rows whose size and weight the flyer does not print stay blank. No other family is touched. */
(function(){
  var MAP={"VAM TOP HC|5|15|80": 350, "VAM TOP HC|5|15|110": 481, "VAM TOP HC|5|15|125": 547, "VAM TOP HC|5|15|95": 416, "VAM TOP HC|5|18|80": 422, "VAM TOP HC|5|18|110": 580, "VAM TOP HC|5|18|125": 659, "VAM TOP HC|5|18|95": 501, "VAM TOP HC|5|20.3|80": 471, "VAM TOP HC|5|20.3|110": 647, "VAM TOP HC|5|20.3|125": 736, "VAM TOP HC|5|20.3|95": 559, "VAM TOP HC|5|21.4|80": 501, "VAM TOP HC|5|21.4|110": 689, "VAM TOP HC|5|21.4|125": 783, "VAM TOP HC|5|21.4|95": 595, "VAM TOP HC|5|23.2|80": 543, "VAM TOP HC|5|23.2|110": 747, "VAM TOP HC|5|23.2|125": 849, "VAM TOP HC|5|23.2|95": 645, "VAM TOP HC|5.5|20|80": 466, "VAM TOP HC|5.5|20|110": 641, "VAM TOP HC|5.5|20|125": 729, "VAM TOP HC|5.5|20|95": 554, "VAM TOP HC|5.5|23|80": 530, "VAM TOP HC|5.5|23|110": 729, "VAM TOP HC|5.5|23|125": 829, "VAM TOP HC|5.5|23|95": 630, "VAM TOP HC|5.5|26|80": 601, "VAM TOP HC|5.5|26|110": 826, "VAM TOP HC|5.5|26|125": 939, "VAM TOP HC|5.5|26|95": 714, "VAM TOP HC|6.625|23.2|80": 522, "VAM TOP HC|6.625|23.2|110": 718, "VAM TOP HC|6.625|23.2|125": 816, "VAM TOP HC|6.625|23.2|95": 620, "VAM TOP HC|6.625|24|80": 555, "VAM TOP HC|6.625|24|110": 763, "VAM TOP HC|6.625|24|125": 867, "VAM TOP HC|6.625|24|95": 659, "VAM TOP HC|5|15|90": 394, "VAM TOP HC|5|15|140": 612, "VAM TOP HC|5|18|90": 475, "VAM TOP HC|5|18|140": 739, "VAM TOP HC|5|20.3|90": 530, "VAM TOP HC|5|20.3|140": 824, "VAM TOP HC|5|21.4|90": 564, "VAM TOP HC|5|21.4|140": 877, "VAM TOP HC|5|23.2|90": 611, "VAM TOP HC|5|23.2|140": 951, "VAM TOP HC|5.5|20|90": 525, "VAM TOP HC|5.5|20|140": 816, "VAM TOP HC|5.5|23|90": 597, "VAM TOP HC|5.5|23|140": 928, "VAM TOP HC|5.5|26|90": 676, "VAM TOP HC|5.5|26|140": 1052, "VAM TOP HC|6.625|23.2|90": 587, "VAM TOP HC|6.625|23.2|140": 914, "VAM TOP HC|6.625|24|90": 624, "VAM TOP HC|6.625|24|140": 971, "VAM TOP HT|5|15|80": 350, "VAM TOP HT|5|15|110": 481, "VAM TOP HT|5|15|125": 547, "VAM TOP HT|5|15|95": 416, "VAM TOP HT|5|18|80": 422, "VAM TOP HT|5|18|110": 580, "VAM TOP HT|5|18|125": 659, "VAM TOP HT|5|18|95": 501, "VAM TOP HT|5|20.3|80": 471, "VAM TOP HT|5|20.3|110": 647, "VAM TOP HT|5|20.3|125": 736, "VAM TOP HT|5|20.3|95": 559, "VAM TOP HT|5|20.8|80": 486, "VAM TOP HT|5|20.8|110": 668, "VAM TOP HT|5|20.8|125": 759, "VAM TOP HT|5|20.8|95": 577, "VAM TOP HT|5|21.4|80": 501, "VAM TOP HT|5|21.4|110": 689, "VAM TOP HT|5|21.4|125": 783, "VAM TOP HT|5|21.4|95": 595, "VAM TOP HT|5|23.2|80": 543, "VAM TOP HT|5|23.2|110": 747, "VAM TOP HT|5|23.2|125": 849, "VAM TOP HT|5|23.2|95": 645, "VAM TOP HT|5.5|17|80": 397, "VAM TOP HT|5.5|17|110": 546, "VAM TOP HT|5.5|17|125": 620, "VAM TOP HT|5.5|17|95": 471, "VAM TOP HT|5.5|20|80": 466, "VAM TOP HT|5.5|20|110": 641, "VAM TOP HT|5.5|20|125": 729, "VAM TOP HT|5.5|20|95": 554, "VAM TOP HT|5.5|23|80": 530, "VAM TOP HT|5.5|23|110": 729, "VAM TOP HT|5.5|23|125": 829, "VAM TOP HT|5.5|23|95": 630, "VAM TOP HT|5.5|26|80": 601, "VAM TOP HT|5.5|26|110": 826, "VAM TOP HT|5.5|26|125": 939, "VAM TOP HT|5.5|26|95": 714, "VAM TOP HT|5|15|90": 394, "VAM TOP HT|5|15|140": 612, "VAM TOP HT|5|18|90": 475, "VAM TOP HT|5|18|140": 739, "VAM TOP HT|5|20.3|90": 530, "VAM TOP HT|5|20.3|140": 824, "VAM TOP HT|5|20.8|90": 546, "VAM TOP HT|5|20.8|140": 850, "VAM TOP HT|5|21.4|90": 564, "VAM TOP HT|5|21.4|140": 877, "VAM TOP HT|5|23.2|90": 611, "VAM TOP HT|5|23.2|140": 951, "VAM TOP HT|5.5|17|90": 447, "VAM TOP HT|5.5|17|140": 695, "VAM TOP HT|5.5|20|90": 525, "VAM TOP HT|5.5|20|140": 816, "VAM TOP HT|5.5|23|90": 597, "VAM TOP HT|5.5|23|140": 928, "VAM TOP HT|5.5|26|90": 676, "VAM TOP HT|5.5|26|140": 1052};
  var R=window.TR_ROWS||[];
  var set=0;
  R.forEach(function(r){
    if(r.thread!=="VAM TOP HC"&&r.thread!=="VAM TOP HT") return;
    if(r.jointStrength!=null) return;
    if(r.minYield==null) return;
    var v=MAP[r.thread+"|"+r.od+"|"+r.weight+"|"+Number(r.minYield)];
    if(v==null) return;
    r.jointStrength=v*1000;
    var ver=(r.ver&&r.ver.length)?r.ver.slice():[];
    if(ver.indexOf("jointStrength")<0) ver.push("jointStrength");
    r.ver=ver;
    var doc=(r.thread==="VAM TOP HC")?"VAM TOP HC flyer (Sumitomo Metals, VAM_TOPHC_3v_USA_1009, third edition, USA, October 2009)":"VAM TOP HT flyer (Sumitomo Metals, VAM_TopHT_sumitomo_1209, December 2009)";
    var url=(r.thread==="VAM TOP HC")?"https://bo.tubular.nipponsteel.com/sites/default/files/media/document/2021-04/VAM_TOPHC_sumitomo_1209.pdf":"https://bo.tubular.nipponsteel.com/sites/default/files/media/document/2021-04/VAM_TopHT_sumitomo_1209.pdf";
    var sent=" Joint yield strength "+v+",000 lbf ("+v+" thousand lb) from the "+doc+", PDF page 3, the table headed \""+r.thread+" regular yield strength (1000 lb.)\", "+Number(r.minYield)+" ksi column, which is this row minimum yield class; the table prints 1000 lb and the value is stored in lbf. The same page notes the figure is calculated from the minimum specified material yield stress and the critical joint cross sectional area, pipe or coupling as appropriate. "+url;
    var note=(r.notes||"");
    if(note.indexOf("regular yield strength (1000 lb.)")<0) note=note.replace(/\s+$/,"")+sent;
    r.notes=note;
    set++;
  });
  window.TR_LAYER60_JOINT=set;
})();
