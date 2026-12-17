// Δεδομένα παρουσίασης — μία εγγραφή ανά ενότητα, blocks με τη σειρά εμφάνισης
// block.type: heading | subheading | paragraph | keyPoints (πράσινο) | redFlags (κίτρινο) | table | algorithm | chart | photo (θέση εικόνας Antigravity) | photoFixed
// table/algorithm/chart: image = images/<κωδικός>.png (έτοιμη εικόνα)· table έχει και rows/risk/tableHtml (risk: lo | mid | hi | null)
// photo: τα στοιχεία στο stomachosPhotoSlots[code] — find = οδηγία εύρεσης, keywords, file = images/<code>.jpg (το αποθηκεύει το Antigravity)
const stomachosData = [
 {
  "id": "AP01",
  "order": 1,
  "kicker": "Πεπτικό · Στόμαχος · Καλοήθες γαστρικό έλκος · Σύστημα 01",
  "title": "Τροποποιημένη ταξινόμηση Johnson",
  "subtitle": "Καλοήθη γαστρικά έλκη, τύποι I–V: εντόπιση, έκκριση οξέος και επιλογή χειρουργικής επέμβασης",
  "tags": [
   "Γαστρικό έλκος",
   "Johnson",
   "Βαγοτομή",
   "Γαστρεκτομή",
   "Boey",
   "Forrest"
  ],
  "summary": "<ul><li><b>Τι κάνει:</b> συνδέει τη <b>θέση</b> του γαστρικού έλκους με την <b>έκκριση οξέος</b> και έτσι διαλέγει την επέμβαση.</li><li><b>Τύποι I, IV, V</b> (φυσιολογικό ή χαμηλό οξύ) → εκτομή <b>χωρίς βαγοτομή</b>.</li><li><b>Τύποι II, III</b> (υπερέκκριση, σαν δωδεκαδακτυλικό έλκος) → αντρεκτομή <b>+ στελεχιαία βαγοτομή</b>.</li><li><b>Τύπος IV</b> (κοντά στη GEJ [γαστροοισοφαγική συμβολή, gastroesophageal junction]) → <b>Csendes, Pauchet, Schoemaker</b> ή <b>Kelling–Madlener</b>, για να αποφευχθεί η ολική γαστρεκτομή.</li><li><b>Κανόνας ασφαλείας:</b> κάθε γαστρικό έλκος είναι πιθανός καρκίνος (<b>6%–30%</b>) → <b>βιοψία των χειλέων</b> όποτε δεν εξαιρείται.</li></ul>",
  "intro": [
   {
    "title": "(α) Ανάγκη που εξυπηρετεί",
    "html": "<div>Η ανακάλυψη του Helicobacter pylori (υπεύθυνου για ~75% των γαστρικών ελκών), οι αναστολείς της αντλίας πρωτονίων (PPI) και η αναγνώριση του ρόλου των ΜΣΑΦ (μη στεροειδή αντιφλεγμονώδη φάρμακα) μείωσαν δραστικά τις εκλεκτικές επεμβάσεις για πεπτικό έλκος.</div><div>Η χειρουργική παραμένει όμως απαραίτητη σε δύο ομάδες ασθενών:</div><ul><li>στις <b>επιπλοκές</b>: αιμορραγία, διάτρηση, απόφραξη της εξόδου του στομάχου (GOO [απόφραξη της γαστρικής εξόδου, gastric outlet obstruction])·</li><li>στα <b>ανθεκτικά</b> έλκη, που δεν επουλώνονται με τη φαρμακευτική αγωγή.</li></ul><div>Η αρχική ταξινόμηση γράφτηκε πριν από το H. pylori (ελικοβακτηρίδιο του πυλωρού, Helicobacter pylori) και τους PPI (αναστολείς της αντλίας πρωτονίων, proton pump inhibitors), μένει όμως επίκαιρη γιατί συνδέει την <b>εντόπιση</b> του έλκους με το <b>προφίλ έκκρισης οξέος</b>. Έτσι απαντά στα πρακτικά ερωτήματα του χειρουργού: χρειάζεται βαγοτομή; αρκεί η άπω γαστρεκτομή ή η σφηνοειδής εκτομή; χρειάζεται ειδική εκτομή κοντά στη γαστροοισοφαγική συμβολή (GEJ);</div><div>Ταυτόχρονα επιβάλλει τη διαφορική διάγνωση από τον γαστρικό καρκίνο: <b>6%–30%</b> των γαστρικών ελκών (~10% των αιμορραγούντων) κρύβουν κακοήθεια.</div>"
   },
   {
    "title": "(β) Πότε εφαρμόζεται",
    "html": "<div>Κατά την ανώτερη ενδοσκόπηση (EGD [οισοφαγογαστροδωδεκαδακτυλοσκόπηση, esophagogastroduodenoscopy]) και διεγχειρητικά, σε κάθε ασθενή με γαστρικό έλκος που:</div><ul><li><b>παρουσιάζει οξεία επιπλοκή:</b> διάτρηση, ενδοσκοπικά ανεξέλεγκτη αιμορραγία ή απόφραξη της εξόδου του στομάχου·</li><li><b>είναι ανθεκτικό (intractable):</b> δεν επουλώνεται μετά από 8–12 εβδομάδες βέλτιστης αγωγής (εκρίζωση H. pylori, διακοπή ΜΣΑΦ και καπνίσματος, PPI) ή υποτροπιάζει μετά τη διακοπή της.</li></ul><div>Πριν από την απόφαση αποκλείονται η μη συμμόρφωση, η λήψη ΜΣΑΦ, η επίμονη λοίμωξη H. pylori, το σύνδρομο Zollinger–Ellison και, κυρίως, η <b>κακοήθεια</b>: 7–10 βιοψίες κατά τεταρτημόρια από τα χείλη και τη βάση του έλκους, με επανέλεγχο στους 2–3 μήνες.</div>"
   },
   {
    "title": "(γ) Πώς λειτουργεί",
    "html": "<div>Ο H. D. Johnson περιέγραψε αρχικά <b>τρεις τύπους (I–III)</b>, με βάση την εντόπιση, την υπερέκκριση οξέος και τη συνύπαρξη δωδεκαδακτυλικού έλκους. Οι Csendes και συν. πρόσθεσαν τον <b>Τύπο IV</b> (υψηλά έλκη κοντά στη GEJ) και αργότερα προστέθηκε ο <b>Τύπος V</b> (έλκη από φάρμακα, κυρίως ΜΣΑΦ). Οι πέντε τύποι χωρίζονται σε δύο θεραπευτικές ομάδες:</div><ul><li><b>Τύποι I, IV και V — φυσιολογική ή χαμηλή έκκριση οξέος:</b> η επέμβαση στοχεύει στην εκτομή (ή τη βιοψία) του έλκους, <b>χωρίς βαγοτομή</b>.</li><li><b>Τύποι II και III — υπερέκκριση οξέος:</b> συμπεριφέρονται σαν δωδεκαδακτυλικό έλκος· χρειάζονται <b>μείωση του οξέος</b> (στελεχιαία βαγοτομή) + αντρεκτομή ή παροχέτευση.</li></ul>"
   },
   {
    "title": "(δ) Παθοφυσιολογικοί παράγοντες που εξετάζει",
    "html": "<div>Το σύστημα αποτυπώνει την ισορροπία ανάμεσα στους <b>επιθετικούς παράγοντες</b> (υδροχλωρικό οξύ, πεψίνη, H. pylori, ΜΣΑΦ, παλινδρόμηση χολής) και στους <b>αμυντικούς μηχανισμούς</b> του βλεννογόνου (βλέννη, διττανθρακικά, αιμάτωση, ενδογενείς προσταγλανδίνες). Τρεις μηχανισμοί:</div><ul><li><b>Αδυναμία του βλεννογονικού φραγμού στη μεταβατική ζώνη (Τύποι I και IV):</b> τα έλκη Τύπου I (~60%) γεννιούνται εντός 1,5 cm από τη ζώνη μετάβασης ανάμεσα στον οξυκρινή βλεννογόνο του σώματος και στο άντρο, στη γωνιαία εντομή (locus minoris resistentiae)· το οξύ είναι φυσιολογικό ή χαμηλό. Με την ηλικία, η χρόνια γαστρίτιδα από H. pylori προκαλεί ατροφία, η μεταβατική ζώνη ανεβαίνει κατά μήκος του ελάσσονος τόξου και το έλκος σχηματίζεται ψηλότερα, κοντά στην καρδία (<b>Τύπος IV</b>).<div class=\"chain\"><b>H. pylori → ατροφία → άνοδος της μεταβατικής ζώνης → έλκος κοντά στην καρδία (Τύπος IV)</b></div></li><li><b>Υπερέκκριση οξέος και αντρική στάση (Τύποι II και III):</b> στον Τύπο II (~15%) το ενεργό ή επουλωμένο δωδεκαδακτυλικό έλκος αφήνει ουλή και στένωση, που καθυστερούν τη γαστρική κένωση. Το άντρο διατείνεται, αυξάνεται η γαστρίνη και ακολουθεί δευτεροπαθής υπερέκκριση οξέος. Στον Τύπο III (~20%, προπυλωρικά έλκη) η ίδια η θέση προκαλεί αντρική στάση και υπερέκκριση, με συμπεριφορά ταυτόσημη με το δωδεκαδακτυλικό έλκος.<div class=\"chain\"><b>Ουλή δωδεκαδακτύλου → στάση στο άντρο → ↑ γαστρίνη → ↑ οξύ → γαστρικό έλκος</b></div></li><li><b>Φαρμακευτική τοξικότητα — αναστολή των προσταγλανδινών (Τύπος V):</b> τα ΜΣΑΦ και η ασπιρίνη αναστέλλουν την κυκλοοξυγενάση (COX) και μειώνουν τις προσταγλανδίνες. Έτσι λιγοστεύουν η βλέννη, τα διττανθρακικά και η αιμάτωση του βλεννογόνου, ενώ προστίθεται και άμεση τοπική βλάβη. Το έλκος εμφανίζεται οπουδήποτε στον στόμαχο, συχνά προς το μείζον τόξο, με φυσιολογικό οξύ και συχνά χωρίς ενεργό γαστρίτιδα. Στο ~10% πρωτοεμφανίζεται με αιφνίδια επιπλοκή, χωρίς προηγούμενο άλγος.<div class=\"chain\"><b>ΜΣΑΦ → αναστολή COX (κυκλοοξυγενάση, cyclooxygenase) → ↓ προσταγλανδίνες → ↓ βλέννη, διττανθρακικά, αιμάτωση → έλκος</b></div></li></ul>"
   }
  ],
  "blocks": [
   {
    "type": "heading",
    "number": 2,
    "text": "Ενσωματωμένες εικόνες βιβλιογραφίας και αναλυτική επεξήγηση"
   },
   {
    "type": "photo",
    "code": "AP01_IMG_01"
   },
   {
    "type": "photo",
    "code": "AP01_IMG_02"
   },
   {
    "type": "photo",
    "code": "AP01_IMG_03"
   },
   {
    "type": "photo",
    "code": "AP01_IMG_04"
   },
   {
    "type": "photo",
    "code": "AP01_IMG_05"
   },
   {
    "type": "photo",
    "code": "AP01_IMG_06"
   },
   {
    "type": "photo",
    "code": "AP01_IMG_07"
   },
   {
    "type": "photo",
    "code": "AP01_IMG_08"
   },
   {
    "type": "photo",
    "code": "AP01_IMG_09"
   },
   {
    "type": "heading",
    "number": 3,
    "text": "Αναλυτικός πίνακας της τροποποιημένης ταξινόμησης Johnson (τύποι I–V)"
   },
   {
    "type": "paragraph",
    "html": "Σύνθεση από Sabiston 21η έκδ. (Table 49.3), Cameron 14η έκδ. (Tables 1 και 2) και Textbook of Surgical Gastroenterology (Table 2). Το χρώμα δείχνει την έκκριση οξέος: <b>πράσινο</b> = φυσιολογική ή χαμηλή (χωρίς βαγοτομή), <b>κόκκινο</b> = υπερέκκριση (χρειάζεται βαγοτομή), <b>κίτρινο</b> = φαρμακευτικό έλκος."
   },
   {
    "type": "table",
    "code": "AP01_TAB_01",
    "image": "images/AP01_TAB_01.png",
    "title": "Πίνακας 1. Εντόπιση, έκκριση οξέος και επιπλοκές ανά τύπο",
    "head": [
     "Τύπος",
     "Εντόπιση",
     "Συχνότητα",
     "Έκκριση οξέος",
     "Επιπλοκές (αιμορραγία / διάτρηση / GOO)"
    ],
    "rows": [
     [
      "Τύπος I",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Έλασσον τόξο</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>γωνιαία εντομή (incisura angularis)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>εντός 1,5 cm από τη μεταβατική ζώνη</span></div>",
      "~60%",
      "Φυσιολογική ή χαμηλή",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Αιμορραγία: +</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Διάτρηση: +++</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>GOO: –</span></div>"
     ],
     [
      "Τύπος II",
      "Σώμα ή γωνιαία εντομή + ενεργό ή επουλωμένο δωδεκαδακτυλικό έλκος",
      "~15%",
      "Υψηλή (συμπεριφέρεται σαν δωδεκαδακτυλικό έλκος)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Αιμορραγία: +++</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Διάτρηση: +++</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>GOO: +++</span></div>"
     ],
     [
      "Τύπος III",
      "Προπυλωρική περιοχή (ακριβώς πριν από τον πυλωρό)",
      "~20%",
      "Υψηλή (υπερέκκριση + αντρική στάση)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Αιμορραγία: +++</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Διάτρηση: +++</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>GOO: + (υψηλός κίνδυνος μετά από απλό εμβάλωμα)</span></div>"
     ],
     [
      "Τύπος IV",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Ψηλά στο έλασσον τόξο</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>κοντά στη γαστροοισοφαγική συμβολή (GEJ)</span></div>",
      "&lt; 10%",
      "Φυσιολογική ή χαμηλή",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Αιμορραγία: ++</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Διάτρηση: +++</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>GOO: –</span></div>"
     ],
     [
      "Τύπος V",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Οπουδήποτε στον στόμαχο (συχνά προς το μείζον τόξο)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>φαρμακευτικό (ΜΣΑΦ)</span></div>",
      "Μεταβλητή (έλκη μείζονος τόξου &lt; 5%)",
      "Φυσιολογική (βαγοτομή μόνο αν δεν διακόπτονται τα ΜΣΑΦ)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Αιμορραγία: ++</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Διάτρηση: ++</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>GOO: +</span></div>"
     ]
    ],
    "risk": [
     "lo",
     "hi",
     "hi",
     "lo",
     "mid"
    ],
    "tableHtml": "<div class=\"tblock\"><div class=\"tcap\">Πίνακας 1. Εντόπιση, έκκριση οξέος και επιπλοκές ανά τύπο</div><table class=\"\"><colgroup><col style=\"width:11%\"><col style=\"width:34%\"><col style=\"width:12%\"><col style=\"width:20%\"><col style=\"width:23%\"></colgroup><thead><tr><th>Τύπος</th><th>Εντόπιση</th><th>Συχνότητα</th><th>Έκκριση οξέος</th><th>Επιπλοκές (αιμορραγία / διάτρηση / GOO)</th></tr></thead><tbody><tr class=\"lo\"><td>Τύπος I</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Έλασσον τόξο</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>γωνιαία εντομή (incisura angularis)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>εντός 1,5 cm από τη μεταβατική ζώνη</span></div></td><td>~60%</td><td>Φυσιολογική ή χαμηλή</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Αιμορραγία: +</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Διάτρηση: +++</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>GOO: –</span></div></td></tr><tr class=\"hi\"><td>Τύπος II</td><td>Σώμα ή γωνιαία εντομή + ενεργό ή επουλωμένο δωδεκαδακτυλικό έλκος</td><td>~15%</td><td>Υψηλή (συμπεριφέρεται σαν δωδεκαδακτυλικό έλκος)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Αιμορραγία: +++</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Διάτρηση: +++</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>GOO: +++</span></div></td></tr><tr class=\"hi\"><td>Τύπος III</td><td>Προπυλωρική περιοχή (ακριβώς πριν από τον πυλωρό)</td><td>~20%</td><td>Υψηλή (υπερέκκριση + αντρική στάση)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Αιμορραγία: +++</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Διάτρηση: +++</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>GOO: + (υψηλός κίνδυνος μετά από απλό εμβάλωμα)</span></div></td></tr><tr class=\"lo\"><td>Τύπος IV</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Ψηλά στο έλασσον τόξο</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>κοντά στη γαστροοισοφαγική συμβολή (GEJ)</span></div></td><td>&lt; 10%</td><td>Φυσιολογική ή χαμηλή</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Αιμορραγία: ++</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Διάτρηση: +++</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>GOO: –</span></div></td></tr><tr class=\"mid\"><td>Τύπος V</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Οπουδήποτε στον στόμαχο (συχνά προς το μείζον τόξο)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>φαρμακευτικό (ΜΣΑΦ)</span></div></td><td>Μεταβλητή (έλκη μείζονος τόξου &lt; 5%)</td><td>Φυσιολογική (βαγοτομή μόνο αν δεν διακόπτονται τα ΜΣΑΦ)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Αιμορραγία: ++</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Διάτρηση: ++</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>GOO: +</span></div></td></tr></tbody></table><div class=\"abl\"><b>Συντομογραφίες:</b> <b>GEJ:</b> γαστροοισοφαγική συμβολή (gastroesophageal junction) · <b>GOO:</b> απόφραξη της γαστρικής εξόδου (gastric outlet obstruction) · <b>ΜΣΑΦ:</b> μη στεροειδή αντιφλεγμονώδη φάρμακα</div></div>",
    "abbreviationsLegend": "Πίνακας 1. Εντόπιση, έκκριση οξέος και επιπλοκές ανά τύπο"
   },
   {
    "type": "table",
    "code": "AP01_TAB_02",
    "image": "images/AP01_TAB_02.png",
    "title": "Πίνακας 2. Χειρουργική αντιμετώπιση ανά τύπο",
    "head": [
     "Τύπος",
     "Εγχείρηση εκλογής (σταθερός ασθενής)",
     "Εναλλακτική / επείγουσα επιλογή (ασταθής)",
     "Ανακατασκευή και κρίσιμα σημεία"
    ],
    "rows": [
     [
      "Τύπος I",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Άπω γαστρεκτομή (αντρεκτομή) <b>χωρίς βαγοτομή</b></span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ή HSV + εκτομή του έλκους</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Βαγοτομή + παροχέτευση (± σφηνοειδής εκτομή)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Διάτρηση σε ασταθή: εμβάλωμα Graham + βιοψία</span></div>",
      "Billroth I (προτιμάται σε υγιές δωδεκαδάκτυλο, κατά Schoemaker) ή Billroth II"
     ],
     [
      "Τύπος II",
      "Άπω γαστρεκτομή (αντρεκτομή) + <b>στελεχιαία βαγοτομή</b>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>TV + παροχέτευση (πυλωροπλαστική ή γαστρονηστιδοστομία) σε «θερμό» δωδεκαδάκτυλο ή GOO, + βιοψία</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Ασταθής: εμβάλωμα + βιοψία</span></div>",
      "Billroth II (λόγω ουλής του δωδεκαδακτύλου) ή Roux-en-Y"
     ],
     [
      "Τύπος III",
      "Αντρεκτομή + <b>στελεχιαία βαγοτομή</b> (σταθερή διάτρηση ή ανθεκτικό έλκος)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>TV + παροχέτευση + βιοψία</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Όχι απλό εμβάλωμα σε σταθερό ασθενή (υψηλός κίνδυνος GOO)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Ασταθής: εμβάλωμα + βιοψία</span></div>",
      "Billroth I ή II· <b>όχι HSV</b> (υποτροπή έως 44%)"
     ],
     [
      "Τύπος IV",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Csendes (υφολική εκτομή σε συνέχεια)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Pauchet (γλωσσοειδής εκτομή)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Schoemaker</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Kelling–Madlener (άπω γαστρεκτομή χωρίς εκτομή του έλκους + υποχρεωτική βιοψία)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ή βαγοτομή + παροχέτευση</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Ασταθής: εμβάλωμα + βιοψία</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Csendes: Roux-en-Y (50–60 cm)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Pauchet: Billroth II ή Roux-en-Y</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Schoemaker: Billroth I</span></div>"
     ],
     [
      "Τύπος V",
      "Σφηνοειδής εκτομή (wedge resection) χωρίς βαγοτομή + διακοπή ΜΣΑΦ + PPI ή ανάλογα προσταγλανδινών",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Συρραφή ή εμβάλωμα + υποχρεωτική βιοψία</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Βαγοτομή μόνο αν η συνέχιση των ΜΣΑΦ είναι απολύτως αναγκαία</span></div>",
      "Άμεση σύγκλειση του σφηνοειδούς ελλείμματος (διατηρούνται τα πνευμονογαστρικά)"
     ]
    ],
    "risk": [
     "lo",
     "hi",
     "hi",
     "lo",
     "mid"
    ],
    "tableHtml": "<div class=\"tblock\"><div class=\"tcap\">Πίνακας 2. Χειρουργική αντιμετώπιση ανά τύπο</div><table class=\"\"><colgroup><col style=\"width:11%\"><col style=\"width:30%\"><col style=\"width:31%\"><col style=\"width:28%\"></colgroup><thead><tr><th>Τύπος</th><th>Εγχείρηση εκλογής (σταθερός ασθενής)</th><th>Εναλλακτική / επείγουσα επιλογή (ασταθής)</th><th>Ανακατασκευή και κρίσιμα σημεία</th></tr></thead><tbody><tr class=\"lo\"><td>Τύπος I</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Άπω γαστρεκτομή (αντρεκτομή) <b>χωρίς βαγοτομή</b></span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ή HSV + εκτομή του έλκους</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Βαγοτομή + παροχέτευση (± σφηνοειδής εκτομή)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Διάτρηση σε ασταθή: εμβάλωμα Graham + βιοψία</span></div></td><td>Billroth I (προτιμάται σε υγιές δωδεκαδάκτυλο, κατά Schoemaker) ή Billroth II</td></tr><tr class=\"hi\"><td>Τύπος II</td><td>Άπω γαστρεκτομή (αντρεκτομή) + <b>στελεχιαία βαγοτομή</b></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>TV + παροχέτευση (πυλωροπλαστική ή γαστρονηστιδοστομία) σε «θερμό» δωδεκαδάκτυλο ή GOO, + βιοψία</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Ασταθής: εμβάλωμα + βιοψία</span></div></td><td>Billroth II (λόγω ουλής του δωδεκαδακτύλου) ή Roux-en-Y</td></tr><tr class=\"hi\"><td>Τύπος III</td><td>Αντρεκτομή + <b>στελεχιαία βαγοτομή</b> (σταθερή διάτρηση ή ανθεκτικό έλκος)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>TV + παροχέτευση + βιοψία</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Όχι απλό εμβάλωμα σε σταθερό ασθενή (υψηλός κίνδυνος GOO)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Ασταθής: εμβάλωμα + βιοψία</span></div></td><td>Billroth I ή II· <b>όχι HSV</b> (υποτροπή έως 44%)</td></tr><tr class=\"lo\"><td>Τύπος IV</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Csendes (υφολική εκτομή σε συνέχεια)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Pauchet (γλωσσοειδής εκτομή)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Schoemaker</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Kelling–Madlener (άπω γαστρεκτομή χωρίς εκτομή του έλκους + υποχρεωτική βιοψία)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ή βαγοτομή + παροχέτευση</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Ασταθής: εμβάλωμα + βιοψία</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Csendes: Roux-en-Y (50–60 cm)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Pauchet: Billroth II ή Roux-en-Y</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Schoemaker: Billroth I</span></div></td></tr><tr class=\"mid\"><td>Τύπος V</td><td>Σφηνοειδής εκτομή (wedge resection) χωρίς βαγοτομή + διακοπή ΜΣΑΦ + PPI ή ανάλογα προσταγλανδινών</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Συρραφή ή εμβάλωμα + υποχρεωτική βιοψία</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Βαγοτομή μόνο αν η συνέχιση των ΜΣΑΦ είναι απολύτως αναγκαία</span></div></td><td>Άμεση σύγκλειση του σφηνοειδούς ελλείμματος (διατηρούνται τα πνευμονογαστρικά)</td></tr></tbody></table><div class=\"abl\"><b>Συντομογραφίες:</b> <b>GOO:</b> απόφραξη της γαστρικής εξόδου (gastric outlet obstruction) · <b>HSV:</b> υπερεκλεκτική βαγοτομή (highly selective vagotomy) · <b>PPI:</b> αναστολείς της αντλίας πρωτονίων (proton pump inhibitors) · <b>TV:</b> στελεχιαία βαγοτομή (truncal vagotomy) · <b>ΜΣΑΦ:</b> μη στεροειδή αντιφλεγμονώδη φάρμακα</div></div>",
    "abbreviationsLegend": "Πίνακας 2. Χειρουργική αντιμετώπιση ανά τύπο"
   },
   {
    "type": "heading",
    "number": 4,
    "text": "Αλγόριθμος διαχείρισης βάσει της ταξινόμησης Johnson"
   },
   {
    "type": "algorithm",
    "code": "AP01_DIAG_01",
    "image": "images/AP01_DIAG_01.png",
    "caption": "<b>Αλγόριθμος 1.</b> Επιλογή χειρουργικής επέμβασης στο επιπλεγμένο ή ανθεκτικό γαστρικό έλκος: πρώτα η κατάσταση του ασθενούς, μετά ο τύπος Johnson.",
    "abbreviationsLegend": "Αλγόριθμος 1. Επιλογή χειρουργικής επέμβασης στο επιπλεγμένο ή ανθεκτικό γαστρικό έλκος: πρώτα η κατάσταση του ασθενούς, μετά ο τύπος Johnson."
   },
   {
    "type": "heading",
    "number": 5,
    "text": "Πίνακας αποτελεσμάτων και κλινικού χειρισμού"
   },
   {
    "type": "paragraph",
    "html": "Τα ποσοστά προέρχονται από τα Cameron 14η έκδ., Sabiston 21η έκδ. και Textbook of Surgical Gastroenterology, όπως τα αποδίδει το κείμενο."
   },
   {
    "type": "table",
    "code": "AP01_TAB_03",
    "image": "images/AP01_TAB_03.png",
    "title": "Πίνακας 3. Αποτελέσματα και χειρισμός",
    "head": [
     "Κατάσταση / επέμβαση",
     "Ποσοστά επιπλοκών, υποτροπής ή κινδύνου",
     "Κλινικός και μετεγχειρητικός χειρισμός"
    ],
    "rows": [
     [
      "Υποκείμενη κακοήθεια σε γαστρικό έλκος",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>6%–30% συνολικά (περισσότερο σε έλκη &gt; 3 cm)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>6%–14% στα διατρηθέντα</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>~10% στα αιμορραγούντα</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>7–10 βιοψίες κατά τεταρτημόρια (αποφεύγεται η ψευδώς αρνητική πρώτη βιοψία)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Υποχρεωτική βιοψία αν το έλκος δεν εξαιρεθεί</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Επανάληψη EGD + βιοψιών σε 2–3 μήνες → ο κίνδυνος να διαφύγει καρκίνος πέφτει στο 1%</span></div>"
     ],
     [
      "Αιμοστατική συρραφή έναντι εκτομής (αιμορραγούν γαστρικό έλκος)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Μόνο συρραφή/απολίνωση: 30% επαναιμορραγία</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Απλή εκτομή: 20% επαναιμορραγία</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Θνητότητα αιμορραγούντος έλκους έως 20%</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Σταθεροί ασθενείς (Τύποι I–III): άπω γαστρεκτομή</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Υψηλός κίνδυνος: σφηνοειδής εκτομή ή συρραφή + βαγοτομή/πυλωροπλαστική</span></div>"
     ],
     [
      "HSV στον Τύπο III (προπυλωρικό)",
      "Υποτροπή έως <b>44%</b> (αντρική στάση + υπερέκκριση)· ≥ 10% στον Τύπο I και στο δωδεκαδακτυλικό",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Αποφυγή HSV στον Τύπο III</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Εκλογής: αντρεκτομή + στελεχιαία βαγοτομή</span></div>"
     ],
     [
      "Υπερεκλεκτική βαγοτομή (HSV) σε κατάλληλο ασθενή",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Σχεδόν μηδενική περιεγχειρητική θνητότητα</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>άριστο λειτουργικό αποτέλεσμα (Visick I–II: 82%)</span></div>",
      "Σε υποτροπή: έλεγχος και εκρίζωση H. pylori"
     ],
     [
      "Στελεχιαία βαγοτομή + αντρεκτομή (Τύποι II και III)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Υποτροπή έλκους &lt; 1% (0,5%–2%), η χαμηλότερη δυνατή</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Μετεγχειρητικά σύνδρομα ~25%</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Σοβαρότερες επιπλοκές σε «δύσκολο» δωδεκαδάκτυλο:</span></div><div class=\"cb l1\"><span class=\"mk\">○</span><span>ρήξη του κολοβώματος</span></div><div class=\"cb l1\"><span class=\"mk\">○</span><span>οξεία παγκρεατίτιδα</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Billroth II σε ίνωση του δωδεκαδακτύλου</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Προσοχή σε σύνδρομο dumping, σύνδρομο προσαγωγού έλικας, αλκαλική γαστρίτιδα και διάρροια (σε συμπτώματα προτιμάται Roux-en-Y αντί Billroth II)</span></div>"
     ],
     [
      "Πρωτογενής συρραφή διάτρησης γαστρικού έλκους",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Υψηλή μετεγχειρητική διαφυγή</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Θνητότητα διπλάσια από τη δωδεκαδακτυλική διάτρηση</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Θνητότητα διάτρησης πεπτικού έλκους 6%–30%</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Όχι απλή συρραφή χωρίς επίπλουν</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Ασταθής: εμβάλωμα επιπλόου + βιοψία + εκρίζωση H. pylori + PPI 8 εβδομάδων</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Σταθερός, Τύπος I: άπω γαστρεκτομή</span></div>"
     ],
     [
      "Ανακατασκευή: Billroth I, Billroth II ή Roux-en-Y",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Συνολικές επιπλοκές (λαπαροσκοπικά): 11,4% (Billroth I) έναντι 17% (Billroth II)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Σύνδρομο στάσης Roux: 7%–20%</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Παρόμοια ποιότητα ζωής (FACT-Ga) Billroth I και Roux-en-Y στα 3 έτη</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Η έλικα Roux 40–60 cm εξαλείφει τη χολική παλινδρόμηση (προτιμάται σε μικρό κολόβωμα, π.χ. Csendes)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Σε μεγάλο κολόβωμα αποφεύγεται η Roux (στάση, αναστομωτικό έλκος)</span></div>"
     ],
     [
      "Εγγύς ή ολική γαστρεκτομή σε οξεία αιμορραγία Τύπου IV",
      "Ιδιαίτερα υψηλή θνητότητα στην επείγουσα φάση",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Αποφυγή στην οξεία φάση</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Csendes, Pauchet, Kelling–Madlener ή σφηνοειδής εκτομή/υπερραφή + βιοψία</span></div>"
     ]
    ],
    "risk": [
     "hi",
     "mid",
     "hi",
     "lo",
     "lo",
     "hi",
     "mid",
     "hi"
    ],
    "tableHtml": "<div class=\"tblock\"><div class=\"tcap\">Πίνακας 3. Αποτελέσματα και χειρισμός</div><table class=\"\"><colgroup><col style=\"width:24%\"><col style=\"width:36%\"><col style=\"width:40%\"></colgroup><thead><tr><th>Κατάσταση / επέμβαση</th><th>Ποσοστά επιπλοκών, υποτροπής ή κινδύνου</th><th>Κλινικός και μετεγχειρητικός χειρισμός</th></tr></thead><tbody><tr class=\"hi\"><td>Υποκείμενη κακοήθεια σε γαστρικό έλκος</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>6%–30% συνολικά (περισσότερο σε έλκη &gt; 3 cm)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>6%–14% στα διατρηθέντα</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>~10% στα αιμορραγούντα</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>7–10 βιοψίες κατά τεταρτημόρια (αποφεύγεται η ψευδώς αρνητική πρώτη βιοψία)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Υποχρεωτική βιοψία αν το έλκος δεν εξαιρεθεί</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Επανάληψη EGD + βιοψιών σε 2–3 μήνες → ο κίνδυνος να διαφύγει καρκίνος πέφτει στο 1%</span></div></td></tr><tr class=\"mid\"><td>Αιμοστατική συρραφή έναντι εκτομής (αιμορραγούν γαστρικό έλκος)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Μόνο συρραφή/απολίνωση: 30% επαναιμορραγία</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Απλή εκτομή: 20% επαναιμορραγία</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Θνητότητα αιμορραγούντος έλκους έως 20%</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Σταθεροί ασθενείς (Τύποι I–III): άπω γαστρεκτομή</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Υψηλός κίνδυνος: σφηνοειδής εκτομή ή συρραφή + βαγοτομή/πυλωροπλαστική</span></div></td></tr><tr class=\"hi\"><td>HSV στον Τύπο III (προπυλωρικό)</td><td>Υποτροπή έως <b>44%</b> (αντρική στάση + υπερέκκριση)· ≥ 10% στον Τύπο I και στο δωδεκαδακτυλικό</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Αποφυγή HSV στον Τύπο III</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Εκλογής: αντρεκτομή + στελεχιαία βαγοτομή</span></div></td></tr><tr class=\"lo\"><td>Υπερεκλεκτική βαγοτομή (HSV) σε κατάλληλο ασθενή</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Σχεδόν μηδενική περιεγχειρητική θνητότητα</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>άριστο λειτουργικό αποτέλεσμα (Visick I–II: 82%)</span></div></td><td>Σε υποτροπή: έλεγχος και εκρίζωση H. pylori</td></tr><tr class=\"lo\"><td>Στελεχιαία βαγοτομή + αντρεκτομή (Τύποι II και III)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Υποτροπή έλκους &lt; 1% (0,5%–2%), η χαμηλότερη δυνατή</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Μετεγχειρητικά σύνδρομα ~25%</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Σοβαρότερες επιπλοκές σε «δύσκολο» δωδεκαδάκτυλο:</span></div><div class=\"cb l1\"><span class=\"mk\">○</span><span>ρήξη του κολοβώματος</span></div><div class=\"cb l1\"><span class=\"mk\">○</span><span>οξεία παγκρεατίτιδα</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Billroth II σε ίνωση του δωδεκαδακτύλου</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Προσοχή σε σύνδρομο dumping, σύνδρομο προσαγωγού έλικας, αλκαλική γαστρίτιδα και διάρροια (σε συμπτώματα προτιμάται Roux-en-Y αντί Billroth II)</span></div></td></tr><tr class=\"hi\"><td>Πρωτογενής συρραφή διάτρησης γαστρικού έλκους</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Υψηλή μετεγχειρητική διαφυγή</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Θνητότητα διπλάσια από τη δωδεκαδακτυλική διάτρηση</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Θνητότητα διάτρησης πεπτικού έλκους 6%–30%</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Όχι απλή συρραφή χωρίς επίπλουν</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Ασταθής: εμβάλωμα επιπλόου + βιοψία + εκρίζωση H. pylori + PPI 8 εβδομάδων</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Σταθερός, Τύπος I: άπω γαστρεκτομή</span></div></td></tr><tr class=\"mid\"><td>Ανακατασκευή: Billroth I, Billroth II ή Roux-en-Y</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Συνολικές επιπλοκές (λαπαροσκοπικά): 11,4% (Billroth I) έναντι 17% (Billroth II)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Σύνδρομο στάσης Roux: 7%–20%</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Παρόμοια ποιότητα ζωής (FACT-Ga) Billroth I και Roux-en-Y στα 3 έτη</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Η έλικα Roux 40–60 cm εξαλείφει τη χολική παλινδρόμηση (προτιμάται σε μικρό κολόβωμα, π.χ. Csendes)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Σε μεγάλο κολόβωμα αποφεύγεται η Roux (στάση, αναστομωτικό έλκος)</span></div></td></tr><tr class=\"hi\"><td>Εγγύς ή ολική γαστρεκτομή σε οξεία αιμορραγία Τύπου IV</td><td>Ιδιαίτερα υψηλή θνητότητα στην επείγουσα φάση</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Αποφυγή στην οξεία φάση</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Csendes, Pauchet, Kelling–Madlener ή σφηνοειδής εκτομή/υπερραφή + βιοψία</span></div></td></tr></tbody></table><div class=\"abl\"><b>Συντομογραφίες:</b> <b>EGD:</b> οισοφαγογαστροδωδεκαδακτυλοσκόπηση (esophagogastroduodenoscopy) · <b>FACT-Ga:</b> κλίμακα ποιότητας ζωής στον γαστρικό καρκίνο (Functional Assessment of Cancer Therapy – Gastric) · <b>H. pylori:</b> ελικοβακτηρίδιο του πυλωρού (Helicobacter pylori) · <b>HSV:</b> υπερεκλεκτική βαγοτομή (highly selective vagotomy) · <b>PPI:</b> αναστολείς της αντλίας πρωτονίων (proton pump inhibitors)</div></div>",
    "abbreviationsLegend": "Πίνακας 3. Αποτελέσματα και χειρισμός"
   },
   {
    "type": "chart",
    "code": "AP01_CHART_01",
    "image": "images/AP01_CHART_01.png",
    "caption": "<b>Γράφημα 1.</b> Επαναιμορραγία μετά από χειρουργική αιμόσταση γαστρικού έλκους και υποτροπή έλκους ανά επέμβαση. Για το «≥ 10%» (HSV [υπερεκλεκτική βαγοτομή, highly selective vagotomy] σε Τύπο I) και το «&lt; 1%» (στελεχιαία βαγοτομή + αντρεκτομή) σχεδιάζεται η οριακή τιμή.",
    "abbreviationsLegend": "Γράφημα 1. Επαναιμορραγία μετά από χειρουργική αιμόσταση γαστρικού έλκους και υποτροπή έλκους ανά επέμβαση. Για το «≥ 10%» (HSV [υπερεκλεκτική βαγοτομή, highly selective vagotomy] σε Τύπο I) και το «&lt; 1%» (στελεχιαία βαγοτομή + αντρεκτομή) σχεδιάζεται η οριακή τιμή."
   },
   {
    "type": "heading",
    "number": 6,
    "text": "Σχολιασμός αποτελεσμάτων και χειρισμός του ασθενούς"
   },
   {
    "type": "paragraph",
    "html": "<b>Ο απόλυτος κανόνας της κακοήθειας.</b> Σε αντίθεση με το δωδεκαδακτυλικό έλκος, που είναι σχεδόν πάντα καλόηθες, κάθε γαστρικό έλκος θεωρείται δυνητικά κακόηθες μέχρι αποδείξεως του εναντίου — ιδίως όταν διατρυπάται (6%–14% κακοήθεια), αιμορραγεί (~10%), βρίσκεται εκτός της προπυλωρικής μοίρας ή είναι &gt; 3 cm.<br>Τα συμπτώματα δεν ξεχωρίζουν το καλόηθες από το κακόηθες. Ενδοσκοπικά ύποπτα είναι το γιγάντιο έλκος (&gt; 3 cm), τα ανώμαλα χείλη και οι πτυχές που σταματούν πριν από το χείλος. Γι’ αυτό, όποτε το έλκος δεν εξαιρείται (εμβάλωμα Graham, Kelling–Madlener), η <b>πολλαπλή βιοψία των χειλέων είναι αδιαπραγμάτευτη</b>· στους μη χειρουργημένους, η επαναληπτική γαστροσκόπηση σε 2–3 μήνες μειώνει στο 1% τον κίνδυνο να διαφύγει καρκίνος ή λέμφωμα."
   },
   {
    "type": "paragraph",
    "html": "<b>Γιατί η διάκριση I/IV από II/III αλλάζει το χειρουργείο.</b> Στους Τύπους I και IV δεν υπάρχει υπερέκκριση οξέος· η στελεχιαία βαγοτομή προσθέτει μόνο νοσηρότητα (μεταβαγοτομική διάρροια, γαστρική ατονία) χωρίς παθοφυσιολογικό όφελος.<br>Αντίστροφα, στους Τύπους II και III η παράλειψη της βαγοτομής ή της αντρεκτομής οδηγεί σε υψηλή υποτροπή: η απλή HSV στο προπυλωρικό έλκος αποτυγχάνει έως και στο 44%. Επιπλέον, στη διάτρηση Τύπου III το απλό εμβάλωμα επιπλόου έχει υψηλό κίνδυνο απόφραξης εξόδου (GOO), οπότε σε σταθερό ασθενή προτιμάται αντρεκτομή + βαγοτομή."
   },
   {
    "type": "paragraph",
    "html": "<b>Ασταθής έναντι σταθερού ασθενούς.</b> Στον ασταθή ή με υψηλό δείκτη Boey προέχει η διάσωση της ζωής: τροποποιημένο εμβάλωμα Graham (με αγγειούμενο μίσχο επιπλόου), βιοψία, άφθονη περιτοναϊκή έκπλυση, IV PPI και μετεγχειρητική εκρίζωση H. pylori. Όσοι δεν υποβλήθηκαν σε βαγοτομή χρειάζονται μακροχρόνια (και διά βίου) καταστολή οξέος με PPI, αν παραμένουν παράγοντες κινδύνου (ΜΣΑΦ, ασπιρίνη, κάπνισμα)."
   },
   {
    "type": "paragraph",
    "html": "<div><b>Τεχνικές λεπτομέρειες που προλαμβάνουν επιπλοκές.</b></div><ul><li>Πριν από κάθε εκτομή ελέγχεται αν το έλκος διηθεί το πάγκρεας, την πυλαία τριάδα ή την κοιλιακή αρτηρία.</li><li><b>Τύπος II με «θερμό» δωδεκαδάκτυλο (hot duodenum):</b> η Billroth II (ή η στελεχιαία βαγοτομή + παροχέτευση) υπερέχει της Billroth I. Η αποφυγή της επίπονης παρασκευής του δωδεκαδακτύλου προλαμβάνει τη ρήξη του κολοβώματος και την παγκρεατίτιδα.</li><li><b>Τύπος IV:</b> η βίαιη εκτομή κοντά στη GEJ μπορεί να καταλήξει σε ολική γαστρεκτομή. Οι Pauchet, Csendes και Kelling–Madlener διατηρούν με ασφάλεια την ανατομία. Όταν το κολόβωμα είναι πολύ μικρό (Csendes) προτιμάται Roux-en-Y (αποφυγή χολικής παλινδρόμησης)· σε μεγάλο κολόβωμα η Roux αποφεύγεται (στάση, αναστομωτικό έλκος).</li></ul>"
   },
   {
    "type": "paragraph",
    "html": "<b>Μετεγχειρητική παρακολούθηση.</b> Επειδή η εμφύσηση αέρα στη γαστροσκόπηση αποφεύγεται τις πρώτες εβδομάδες μετά από γαστροδωδεκαδακτυλική επέμβαση, ο έλεγχος για H. pylori γίνεται με μη επεμβατικές δοκιμασίες (δοκιμασία αναπνοής ουρίας ή αντιγόνο κοπράνων) και ακολουθεί ενδοσκοπικός έλεγχος της επούλωσης."
   },
   {
    "type": "heading",
    "number": 7,
    "text": "Πώς συνδυάζεται η ταξινόμηση Johnson με τα άλλα συστήματα (Boey, Forrest, Rockall/GBS/AIMS65, Sydney, Visick)"
   },
   {
    "type": "paragraph",
    "html": "Η ταξινόμηση Johnson είναι ο ανατομικός και φυσιολογικός «χάρτης» της επέμβασης, αλλά δεν εφαρμόζεται μόνη της. Συνδυάζεται με τέσσερις ομάδες συστημάτων."
   },
   {
    "type": "subheading",
    "text": "Α. Johnson + δείκτης Boey (διάτρηση γαστρικού έλκους)"
   },
   {
    "type": "paragraph",
    "html": "<div>Ο Boey (0–3) απαντά στο <b>«ΑΝ αντέχει»</b> ο ασθενής οριστική επέμβαση· ο Johnson (I–V) στο <b>«ΠΟΙΑ»</b> επέμβαση.</div><ul><li><b>Boey ≥ 2</b> (ασταθής, σηπτικός): ανεξάρτητα από τον τύπο, εγκαταλείπεται η οριστική γαστρεκτομή/βαγοτομή· μόνο εμβάλωμα Graham + βιοψία των χειλέων.</li><li><b>Boey 0</b> (σταθερός, &lt; 24 h): η επέμβαση προσαρμόζεται στον τύπο — άπω γαστρεκτομή στον Τύπο I, αντρεκτομή + βαγοτομή στον Τύπο III (για να αποφευχθεί GOO μετά από απλό εμβάλωμα), εμβάλωμα + βιοψία (± βαγοτομή σε χρονιότητα) στον Τύπο II.</li></ul>"
   },
   {
    "type": "subheading",
    "text": "Β. Johnson + Forrest και δείκτες Rockall, GBS, AIMS65 (αιμορραγία γαστρικού έλκους)"
   },
   {
    "type": "paragraph",
    "html": "Πριν και κατά την ενδοσκόπηση, οι GBS (δείκτης Glasgow-Blatchford, Glasgow-Blatchford score), AIMS65 (δείκτης AIMS65, Albumin, INR, Mental status, Systolic BP, age ≥ 65), Rockall και Forrest καθορίζουν τη διαλογή, την ανάγκη για ΜΕΘ (Μονάδα Εντατικής Θεραπείας) και την ενδοσκοπική αιμόσταση (Forrest Ia–IIb).<br>Όταν η ενδοσκοπική αιμόσταση και ο αγγειογραφικός εμβολισμός αποτύχουν, «η σκυτάλη» περνά στον Johnson: σε ασταθή ασθενή (υψηλός Rockall/AIMS65) γαστροτομή, υπερραφή και βιοψία ή σφηνοειδής εκτομή· σε σταθερό, άπω γαστρεκτομή (Τύποι I–III) ή ειδική επέμβαση κατά Csendes, Pauchet ή Kelling–Madlener (Τύπος IV)."
   },
   {
    "type": "subheading",
    "text": "Γ. Johnson + ενημερωμένο σύστημα Sydney και OLGA/OLGIM (παθογένεια, κίνδυνος καρκίνου)"
   },
   {
    "type": "paragraph",
    "html": "<div>Το σύστημα Sydney εξηγεί ιστολογικά την κατανομή των ελκών:</div><ul><li><b>Τύποι II και III</b> (υπερέκκριση): μη ατροφική γαστρίτιδα από H. pylori με αντρική υπεροχή.</li><li><b>Τύποι I και IV:</b> πολυεστιακή ατροφική γαστρίτιδα· η ατροφία και η εντερική μεταπλασία (κατά OLGA [Operative Link for Gastritis Assessment, σταδιοποίηση ατροφίας]/OLGIM [Operative Link on Gastric Intestinal Metaplasia Assessment, σταδιοποίηση εντερικής μεταπλασίας]) ανεβάζουν τη μεταβατική ζώνη → το έλκος σχηματίζεται ψηλότερα στο έλασσον τόξο και ο κίνδυνος αδενοκαρκινώματος αυξάνεται.</li><li><b>Τύπος V:</b> χημική (αντιδραστική) γαστροπάθεια από ΜΣΑΦ, χωρίς ενεργό φλεγμονώδη διήθηση.</li></ul>"
   },
   {
    "type": "subheading",
    "text": "Δ. Johnson + κλίμακα Visick (μακροπρόθεσμη έκβαση)"
   },
   {
    "type": "paragraph",
    "html": "Όσο εκτενέστερη είναι η εκτομή και η βαγοτομή που επιβάλλει ο τύπος (π.χ. αντρεκτομή + στελεχιαία βαγοτομή στους Τύπους II/III, Csendes στον Τύπο IV), τόσο χαμηλότερη είναι η υποτροπή (&lt; 1%) αλλά τόσο συχνότερα (~25%) τα μετεγχειρητικά σύνδρομα — dumping, αλκαλική γαστρίτιδα, μεταβαγοτομική διάρροια — που αποτιμώνται με την κλίμακα Visick (1–5). Αντίθετα, η HSV + εκτομή του έλκους σε κατάλληλο Τύπο I μεγιστοποιεί τα άριστα λειτουργικά αποτελέσματα (Visick I–II)."
   },
   {
    "type": "redFlags",
    "title": "Red flags — σημεία κινδύνου",
    "html": "<ul><li><b>Κάθε γαστρικό έλκος = πιθανή κακοήθεια</b> (6%–30%): βιοψία των χειλέων όποτε δεν εξαιρείται, επανέλεγχος σε 2–3 μήνες.</li><li><b>Boey ≥ 2 ή αιμοδυναμική αστάθεια</b> → μόνο εμβάλωμα Graham/αιμόσταση + βιοψία· όχι οριστική επέμβαση.</li><li><b>Ποτέ μόνη πρωτογενής συρραφή</b> διάτρησης γαστρικού έλκους (υψηλή διαφυγή).</li><li><b>Τύπος III: όχι HSV</b> (υποτροπή έως 44%) και όχι απλό εμβάλωμα σε σταθερό ασθενή (GOO).</li><li><b>Οξεία αιμορραγία Τύπου IV:</b> αποφυγή εγγύς/ολικής γαστρεκτομής (πολύ υψηλή θνητότητα).</li></ul>"
   },
   {
    "type": "keyPoints",
    "title": "Κλινικά σημεία-κλειδιά",
    "html": "<ul><li><b>I, IV, V = χωρίς βαγοτομή · II, III = βαγοτομή + αντρεκτομή.</b></li><li><b>Boey = ΑΝ αντέχει · Johnson = ΠΟΙΑ επέμβαση.</b></li><li>Τύπος IV: <b>Csendes</b> (πολύ κοντά στη GEJ) · <b>Pauchet/Schoemaker</b> (πιο μακριά) · <b>Kelling–Madlener</b> (το έλκος μένει + βιοψία).</li><li>«Θερμό» δωδεκαδάκτυλο → <b>Billroth II</b> ή βαγοτομή + παροχέτευση.</li></ul>"
   }
  ],
  "verification": [
   {
    "type": "ok",
    "text": "Συχνότητες τύπων (I ~60%, II ~15%, III ~20%, IV &lt; 10%) και θεραπεία εκλογής ανά τύπο: σύμφωνα με Sabiston 21η έκδ. (Table 49.3) και Cameron 14η έκδ."
   },
   {
    "type": "ok",
    "text": "Υποτροπή έως 44% μετά από HSV στο προπυλωρικό έλκος: σύμφωνα με Sabiston και Cameron."
   },
   {
    "type": "fix",
    "text": "Στη σύνδεση με το σύστημα Sydney, το κείμενο αντιστοίχιζε τους Τύπους I/IV σε «Sydney Type B» και τον Τύπο V σε «Sydney Type C». Οι τύποι A/B/C ανήκουν στην παλαιότερη αιτιολογική ταξινόμηση (αυτοάνοση/βακτηριακή/χημική) και όχι στο σύστημα Sydney· η πολυεστιακή ατροφική γαστρίτιδα δεν είναι «τύπος B». Αποδόθηκε περιγραφικά (πολυεστιακή ατροφική γαστρίτιδα, χημική γαστροπάθεια). Πηγή: Dixon MF και συν., Am J Surg Pathol 1996;20:1161–81."
   },
   {
    "type": "fix",
    "text": "«juxtoesophageal» → «juxtaesophageal» (ορθή γραφή του όρου στη λεζάντα του Cameron)."
   },
   {
    "type": "note",
    "text": "Συγχωνεύτηκαν δύο απαντήσεις του NotebookLM για το ίδιο σύστημα («1ο» και «7ο»): κρατήθηκαν όλες οι εικόνες (9 θέσεις), ενώθηκαν οι δύο πίνακες ταξινόμησης (σε δύο πίνακες: ανατομία/φυσιολογία και χειρουργική), οι δύο αλγόριθμοι και οι δύο πίνακες αποτελεσμάτων. Η ενότητα «Συνδυασμός» υπήρχε μόνο στη 2η απάντηση."
   },
   {
    "type": "note",
    "text": "Η «Εικόνα Βιβλίου 3» της 2ης απάντησης ανέφερε τρία σχήματα (Fig. 2, 3, 4)· έγιναν τρεις ξεχωριστές θέσεις με την ίδια οδηγία εύρεσης. Η αναφορά «Davis Fig. 57.4» του κειμένου δεν έχει πλήρη βιβλιογραφικά στοιχεία και δεν μπήκε ως ξεχωριστή θέση."
   },
   {
    "type": "note",
    "text": "Οι τιμές «Σύνδρομο στάσης Roux 7%–20%» και «επιπλοκές 11,4% έναντι 17%» αποδίδονται όπως στο κείμενο· δεν επαληθεύτηκαν ανεξάρτητα. Η συχνότητα του Τύπου V δίνεται στην πηγή ως «&lt; 5% μείζον τόξο»."
   },
   {
    "type": "note",
    "text": "Αφαιρέθηκαν οι αριθμοί παραπομπών του NotebookLM, η τελική ερώτηση «Θέλεις να προχωρήσουμε…» και ο διάλογος για τη διπλή γραφή του συστήματος."
   }
  ],
  "abbreviations": [
   {
    "abbr": "AIMS65",
    "full": "δείκτης AIMS65 (Albumin, INR, Mental status, Systolic BP, age ≥ 65)"
   },
   {
    "abbr": "BP",
    "full": "αρτηριακή πίεση"
   },
   {
    "abbr": "COX",
    "full": "κυκλοοξυγενάση (cyclooxygenase)"
   },
   {
    "abbr": "EGD",
    "full": "οισοφαγογαστροδωδεκαδακτυλοσκόπηση (esophagogastroduodenoscopy)"
   },
   {
    "abbr": "FACT-Ga",
    "full": "κλίμακα ποιότητας ζωής στον γαστρικό καρκίνο (Functional Assessment of Cancer Therapy – Gastric)"
   },
   {
    "abbr": "GBS",
    "full": "δείκτης Glasgow-Blatchford (Glasgow-Blatchford score)"
   },
   {
    "abbr": "GEJ",
    "full": "γαστροοισοφαγική συμβολή (gastroesophageal junction)"
   },
   {
    "abbr": "GOO",
    "full": "απόφραξη της γαστρικής εξόδου (gastric outlet obstruction)"
   },
   {
    "abbr": "H. pylori",
    "full": "ελικοβακτηρίδιο του πυλωρού (Helicobacter pylori)"
   },
   {
    "abbr": "HSV",
    "full": "υπερεκλεκτική βαγοτομή (highly selective vagotomy)"
   },
   {
    "abbr": "INR",
    "full": "διεθνής κανονικοποιημένη σχέση (international normalized ratio)"
   },
   {
    "abbr": "OLGA",
    "full": "Operative Link for Gastritis Assessment (σταδιοποίηση ατροφίας)"
   },
   {
    "abbr": "OLGIM",
    "full": "Operative Link on Gastric Intestinal Metaplasia Assessment (σταδιοποίηση εντερικής μεταπλασίας)"
   },
   {
    "abbr": "PPI",
    "full": "αναστολείς της αντλίας πρωτονίων (proton pump inhibitors)"
   },
   {
    "abbr": "TV",
    "full": "στελεχιαία βαγοτομή (truncal vagotomy)"
   },
   {
    "abbr": "ΜΕΘ",
    "full": "Μονάδα Εντατικής Θεραπείας"
   },
   {
    "abbr": "ΜΣΑΦ",
    "full": "μη στεροειδή αντιφλεγμονώδη φάρμακα"
   }
  ],
  "sources": [
   "Johnson HD. Gastric ulcer: classification, blood group characteristics, secretion patterns and pathogenesis. Ann Surg 1965;162:996–1004.",
   "Cameron JL, Cameron AM. Current Surgical Therapy, 14η έκδ. Elsevier 2023 — Benign Gastric Ulcer.",
   "Townsend CM, et al. Sabiston Textbook of Surgery, 21η έκδ. Elsevier 2022, κεφ. 49 (Stomach).",
   "Textbook of Surgical Gastroenterology. Jaypee 2016, κεφ. 24 — Surgery for Peptic Ulcer Disease.",
   "Alexander’s Care of the Patient in Surgery, 17η έκδ. Elsevier 2023, κεφ. 11.",
   "An Internist’s Illustrated Guide to Gastrointestinal Surgery. Humana Press 2003.",
   "Atlas of Diagnostic Endoscopy, 3η έκδ. 2020, κεφ. 5.",
   "Dixon MF, Genta RM, Yardley JH, Correa P. Classification and grading of gastritis: the updated Sydney System. Am J Surg Pathol 1996;20:1161–81."
  ],
  "pdf": "AP01_Johnson_Gastriko_Elkos.pdf"
 },
 {
  "id": "AP02",
  "order": 2,
  "kicker": "Πεπτικό · Αιμορραγία ανώτερου πεπτικού · Ενδοσκοπική ταξινόμηση · Σύστημα 02",
  "title": "Ταξινόμηση Forrest",
  "subtitle": "Ενδοσκοπικά στίγματα πρόσφατης αιμορραγίας στο πεπτικό έλκος: κίνδυνος επαναιμορραγίας και ένδειξη ενδοσκοπικής αιμόστασης",
  "tags": [
   "Αιμορραγία ανώτερου πεπτικού",
   "Πεπτικό έλκος",
   "Forrest",
   "Ενδοσκοπική αιμόσταση",
   "Rockall"
  ],
  "summary": "<ul><li><b>Τι κάνει:</b> ταξινομεί τα <b>στίγματα πρόσφατης αιμορραγίας</b> του έλκους στην ενδοσκόπηση.</li><li><b>Ia</b> σφύζουσα · <b>Ib</b> διάχυτη ροή (oozing) · <b>IIa</b> ορατό αγγείο · <b>IIb</b> θρόμβος · <b>IIc</b> επίπεδη κηλίδα · <b>III</b> καθαρή βάση.</li><li><b>Ia–IIa</b> → <b>υποχρεωτική αιμόσταση</b> (αδρεναλίνη + 2η μέθοδος· <b>ποτέ μόνη αδρεναλίνη</b>) + IV (ενδοφλέβια, intravenous) PPI (αναστολείς της αντλίας πρωτονίων, proton pump inhibitors) × 72 h.</li><li><b>IIb</b> → αφαίρεση του θρόμβου και θεραπεία ό,τι βρεθεί από κάτω.</li><li><b>IIc–III</b> → χωρίς ενδοσκοπική θεραπεία· PO (από του στόματος) PPI, πρώιμο εξιτήριο.</li><li><b>Χρόνος:</b> το 94% των επαναιμορραγιών γίνεται <b>μέσα σε 72 ώρες</b>.</li></ul>",
  "intro": [
   {
    "title": "(α) Ανάγκη που εξυπηρετεί",
    "html": "<div>Η ταξινόμηση προτάθηκε από τους <b>Forrest, Finlayson και Shearman (1974)</b> για να διαστρωματώσει αντικειμενικά, σε ασθενείς με οξεία αιμορραγία από πεπτικό έλκος, τον κίνδυνο:</div><ul><li>επαναιμορραγίας·</li><li>ανάγκης για επείγουσα ενδοσκοπική παρέμβαση ή χειρουργείο·</li><li>θανάτου.</li></ul><div>Το πεπτικό έλκος είναι η συχνότερη αιτία μη κιρσικής αιμορραγίας ανώτερου πεπτικού (31%–67%, περίπου 40%–50% των επεισοδίων). Περίπου το <b>80%</b> των αιμορραγιών σταματά αυτόματα. Η Forrest ξεχωρίζει αμέσως το <b>20%–25%</b> των ασθενών με υψηλό κίνδυνο επίμονης ή υποτροπιάζουσας αιμορραγίας από εκείνους που αντιμετωπίζονται συντηρητικά ή παίρνουν και πρώιμο εξιτήριο.</div>"
   },
   {
    "title": "(β) Πότε εφαρμόζεται",
    "html": "<div>Κατά την επείγουσα ή πρώιμη ανώτερη ενδοσκόπηση (EGD), σε κάθε ασθενή με σημεία οξείας αιμορραγίας ανώτερου πεπτικού — αιματέμεση, έμετο «δίκην κατακαθιού καφέ», μέλαινα ή αιματοχεσία με αιμοδυναμική αστάθεια — στον οποίο βρίσκεται γαστρικό ή δωδεκαδακτυλικό έλκος.</div><ul><li>Η EGD (οισοφαγογαστροδωδεκαδακτυλοσκόπηση, esophagogastroduodenoscopy) γίνεται ιδανικά <b>εντός 24 ωρών</b> (εντός <b>12 ωρών</b> σε υψηλό κλινικό κίνδυνο ή ενεργό αιματέμεση), αφού προηγηθούν αιμοδυναμική σταθεροποίηση και αναζωογόνηση.</li><li><b>Δεν εφαρμόζεται</b> σε αιμορραγία μετά από σφιγκτηροτομή ή σε μη ελκωτικές βλάβες (ρήξη Mallory–Weiss, αγγειοδυσπλασίες), αν και ισχύουν οι ίδιες αρχές αιμόστασης.</li></ul>"
   },
   {
    "title": "(γ) Πώς λειτουργεί",
    "html": "<div>Η σύγχρονη τροποποιημένη Forrest κατατάσσει τα ενδοσκοπικά <b>στίγματα πρόσφατης αιμορραγίας (SRH)</b> σε <b>6 βαθμίδες</b>, σε <b>3 ομάδες</b>:</div><ul><li><b>Ενεργός αιμορραγία — Forrest I (υψηλός κίνδυνος):</b><ul class=\"sublist\"><li><b>Ia:</b> σφύζουσα αρτηριακή αιμορραγία, «δίκην πίδακα» (spurting).</li><li><b>Ib:</b> ενεργός μη σφύζουσα (τριχοειδική/φλεβική) διάχυτη ροή (oozing).</li></ul></li><li><b>Στίγματα πρόσφατης αιμορραγίας — Forrest II:</b><ul class=\"sublist\"><li><b>IIa:</b> μη αιμορραγούν ορατό αγγείο (υψηλός κίνδυνος).</li><li><b>IIb:</b> προσκολλημένος θρόμβος (ενδιάμεσος κίνδυνος).</li><li><b>IIc:</b> επίπεδη μελαγχρωματική ή ερυθρή κηλίδα (χαμηλός κίνδυνος).</li></ul></li><li><b>Απουσία στιγμάτων — Forrest III (χαμηλός κίνδυνος):</b> καθαρή βάση, χωρίς αγγείο ή θρόμβο.</li></ul>"
   },
   {
    "title": "(δ) Παθοφυσιολογικοί παράγοντες που εξετάζει",
    "html": "<div>Η Forrest δεν είναι στατική εικόνα: οι βαθμίδες της είναι τα διαδοχικά στάδια της αιμορραγίας και της επούλωσης μιας διαβρωμένης αρτηρίας στη βάση του έλκους.</div><ul><li><b>Διάβρωση του αγγείου (Ia, Ib):</b> το οξύ και η πεψίνη διαβρώνουν μια υποβλεννογόνια ή ορογόνια αρτηρία στη βάση του έλκους (μέση διάμετρος ~0,7 mm στα χειρουργικά παρασκευάσματα· πολύ μεγαλύτερη όταν διαβρώνεται η γαστροδωδεκαδακτυλική αρτηρία [GDA] στο οπίσθιο τοίχωμα του δωδεκαδακτύλου ή κλάδος της αριστερής γαστρικής αρτηρίας [LGA [αριστερή γαστρική αρτηρία, left gastric artery]] στο έλασσον τόξο) και προκαλούν ενεργό αιμορραγία.<div class=\"chain\"><b>Οξύ + πεψίνη → διάβρωση αρτηρίας → ενεργός αιμορραγία (Ia, Ib)</b></div></li><li><b>Ινώδες βύσμα ή ψευδοανεύρυσμα (IIa):</b> μικρό ινώδες βύσμα ή ψευδοανεύρυσμα του τροφοδοτικού αγγείου φράζει προσωρινά το ελάττωμα → ενδοσκοπικά «ορατό αγγείο» ή «θρόμβος-φρουρός» (sentinel clot)· η απόφραξη είναι ασταθής.</li><li><b>Οργάνωση και λύση του θρόμβου (IIb, IIc, III):</b> ένας μεγαλύτερος θρόμβος καλύπτει τη βλάβη (IIb). Καθώς το έλκος επουλώνεται (στους περισσότερους σε &lt; 72 ώρες), ο θρόμβος διαλύεται και αφήνει πρώτα μια επίπεδη κηλίδα αιματίνης (IIc) και τελικά μια καθαρή ινώδη βάση (III).<div class=\"chain\"><b>Θρόμβος (IIb) → επίπεδη κηλίδα (IIc) → καθαρή βάση (III)</b></div></li><li><b>Ρόλος του οξέος:</b> το γαστρικό οξύ αναστέλλει τη συσσώρευση των αιμοπεταλίων και επιταχύνει τη θρομβόλυση → γι’ αυτό η διατήρηση <b>ενδογαστρικού pH &gt; 6</b> με PPI σταθεροποιεί τον θρόμβο.</li></ul>"
   }
  ],
  "blocks": [
   {
    "type": "heading",
    "number": 2,
    "text": "Ενσωματωμένες εικόνες βιβλιογραφίας και αναλυτική επεξήγηση"
   },
   {
    "type": "photo",
    "code": "AP02_IMG_01"
   },
   {
    "type": "photo",
    "code": "AP02_IMG_02"
   },
   {
    "type": "photo",
    "code": "AP02_IMG_03"
   },
   {
    "type": "photo",
    "code": "AP02_IMG_04"
   },
   {
    "type": "photo",
    "code": "AP02_IMG_05"
   },
   {
    "type": "photo",
    "code": "AP02_IMG_06"
   },
   {
    "type": "photo",
    "code": "AP02_IMG_07"
   },
   {
    "type": "photo",
    "code": "AP02_IMG_08"
   },
   {
    "type": "photo",
    "code": "AP02_IMG_09"
   },
   {
    "type": "heading",
    "number": 3,
    "text": "Αναλυτικός πίνακας της ταξινόμησης Forrest (Ia–III)"
   },
   {
    "type": "paragraph",
    "html": "Ο πρώτος πίνακας δίνει την περιγραφή, τη συχνότητα και τον κίνδυνο κάθε βαθμίδας· ο δεύτερος τη θεραπεία. Χρώμα: <b>κόκκινο</b> υψηλός, <b>κίτρινο</b> ενδιάμεσος, <b>πράσινο</b> χαμηλός κίνδυνος."
   },
   {
    "type": "table",
    "code": "AP02_TAB_01",
    "image": "images/AP02_TAB_01.png",
    "title": "Πίνακας 1. Βαθμίδες Forrest: περιγραφή και κίνδυνος",
    "head": [
     "Βαθμίδα",
     "Ενδοσκοπική περιγραφή",
     "Επιπολασμός (εύρος)",
     "Επαναιμορραγία χωρίς θεραπεία",
     "Κίνδυνος"
    ],
    "rows": [
     [
      "Ia",
      "Ενεργός σφύζουσα αρτηριακή αιμορραγία (spurting)",
      "<div class=\"cl\"><b>~10% (όλο το Forrest I:</b></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>18%</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>εύρος 4%–26%)</span></div>",
      "80%–90% (εύρος 17%–100%)",
      "Υψηλός"
     ],
     [
      "Ib",
      "Ενεργός μη σφύζουσα αιμορραγία (oozing)",
      "~10%",
      "10%–20% (55%–80% σε ορισμένες σειρές)",
      "Υψηλός"
     ],
     [
      "IIa",
      "Μη αιμορραγούν ορατό αγγείο (visible vessel, sentinel clot)",
      "17%–25% (εύρος 4%–35%)",
      "43%–50% (εύρος 0%–81%)",
      "Υψηλός"
     ],
     [
      "IIb",
      "Προσκολλημένος θρόμβος (adherent clot)",
      "10%–17% (εύρος 0%–49%)",
      "22%–35% (εύρος 12%–36%)",
      "Ενδιάμεσος"
     ],
     [
      "IIc",
      "Επίπεδη μελαγχρωματική ή ερυθρή κηλίδα (flat spot)",
      "10%–20% (εύρος 0%–42%)",
      "5%–10% (εύρος 0%–13%)",
      "Χαμηλός"
     ],
     [
      "III",
      "Καθαρή βάση έλκους (clean base)",
      "35%–42% (εύρος 19%–52%)",
      "&lt; 5% (3%–5%, εύρος 0%–12%)",
      "Χαμηλός"
     ]
    ],
    "risk": [
     "hi",
     "hi",
     "hi",
     "mid",
     "lo",
     "lo"
    ],
    "tableHtml": "<div class=\"tblock\"><div class=\"tcap\">Πίνακας 1. Βαθμίδες Forrest: περιγραφή και κίνδυνος</div><table class=\"\"><colgroup><col style=\"width:11%\"><col style=\"width:31%\"><col style=\"width:22%\"><col style=\"width:24%\"><col style=\"width:12%\"></colgroup><thead><tr><th>Βαθμίδα</th><th>Ενδοσκοπική περιγραφή</th><th>Επιπολασμός (εύρος)</th><th>Επαναιμορραγία χωρίς θεραπεία</th><th>Κίνδυνος</th></tr></thead><tbody><tr class=\"hi\"><td>Ia</td><td>Ενεργός σφύζουσα αρτηριακή αιμορραγία (spurting)</td><td><div class=\"cl\"><b>~10% (όλο το Forrest I:</b></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>18%</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>εύρος 4%–26%)</span></div></td><td>80%–90% (εύρος 17%–100%)</td><td>Υψηλός</td></tr><tr class=\"hi\"><td>Ib</td><td>Ενεργός μη σφύζουσα αιμορραγία (oozing)</td><td>~10%</td><td>10%–20% (55%–80% σε ορισμένες σειρές)</td><td>Υψηλός</td></tr><tr class=\"hi\"><td>IIa</td><td>Μη αιμορραγούν ορατό αγγείο (visible vessel, sentinel clot)</td><td>17%–25% (εύρος 4%–35%)</td><td>43%–50% (εύρος 0%–81%)</td><td>Υψηλός</td></tr><tr class=\"mid\"><td>IIb</td><td>Προσκολλημένος θρόμβος (adherent clot)</td><td>10%–17% (εύρος 0%–49%)</td><td>22%–35% (εύρος 12%–36%)</td><td>Ενδιάμεσος</td></tr><tr class=\"lo\"><td>IIc</td><td>Επίπεδη μελαγχρωματική ή ερυθρή κηλίδα (flat spot)</td><td>10%–20% (εύρος 0%–42%)</td><td>5%–10% (εύρος 0%–13%)</td><td>Χαμηλός</td></tr><tr class=\"lo\"><td>III</td><td>Καθαρή βάση έλκους (clean base)</td><td>35%–42% (εύρος 19%–52%)</td><td>&lt; 5% (3%–5%, εύρος 0%–12%)</td><td>Χαμηλός</td></tr></tbody></table></div>",
    "abbreviationsLegend": "Πίνακας 1. Βαθμίδες Forrest: περιγραφή και κίνδυνος"
   },
   {
    "type": "table",
    "code": "AP02_TAB_02",
    "image": "images/AP02_TAB_02.png",
    "title": "Πίνακας 2. Θεραπεία ανά βαθμίδα",
    "head": [
     "Βαθμίδα",
     "Ενδοσκοπική θεραπεία",
     "Φαρμακευτική αγωγή (PPI) και νοσηλεία"
    ],
    "rows": [
     [
      "Ia",
      "<b>Υποχρεωτικά συνδυαστική:</b> έγχυση αδρεναλίνης 1:10.000 + 2η μέθοδος (θερμοπηξία ή αιμοστατικά clips)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>IV PPI υψηλής δόσης: 80 mg bolus + 8 mg/h × 72 h</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Νοσηλεία ≥ 72 h (ή ΜΕΘ)</span></div>"
     ],
     [
      "Ib",
      "<b>Υποχρεωτικά συνδυαστική:</b> αδρεναλίνη + θερμοπηξία ή clips (ποτέ μόνη αδρεναλίνη)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>IV PPI υψηλής δόσης × 72 h</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Νοσηλεία ≥ 72 h</span></div>"
     ],
     [
      "IIa",
      "<b>Υποχρεωτικά:</b> θερμοπηξία ή clips (± προηγούμενη έγχυση αδρεναλίνης)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>IV PPI υψηλής δόσης × 72 h</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Νοσηλεία ≥ 72 h</span></div>"
     ],
     [
      "IIb",
      "Στοχευμένη έκπλυση (άρδευση 5 λεπτών) ή αφαίρεση με βρόχο (τεχνική «γκιλοτίνας») → θεραπεία της υποκείμενης βλάβης αν αποκαλυφθεί Ia–IIa",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>IV PPI υψηλής δόσης × 72 h (ακόμη κι αν ο θρόμβος δεν αποκολληθεί)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Νοσηλεία ≥ 72 h</span></div>"
     ],
     [
      "IIc",
      "Δεν χρειάζεται ενδοσκοπική αιμόσταση",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>PO PPI · άμεση σίτιση</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Παραμονή 24–72 h (ή γρήγορη έξοδος αν είναι σταθερός)</span></div>"
     ],
     [
      "III",
      "Δεν χρειάζεται ενδοσκοπική αιμόσταση",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>PO PPI + εκρίζωση H. pylori</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Εξιτήριο την 1η ημέρα, αν δεν υπάρχουν άλλες ενδείξεις</span></div>"
     ]
    ],
    "risk": [
     "hi",
     "hi",
     "hi",
     "mid",
     "lo",
     "lo"
    ],
    "tableHtml": "<div class=\"tblock\"><div class=\"tcap\">Πίνακας 2. Θεραπεία ανά βαθμίδα</div><table class=\"\"><colgroup><col style=\"width:11%\"><col style=\"width:47%\"><col style=\"width:42%\"></colgroup><thead><tr><th>Βαθμίδα</th><th>Ενδοσκοπική θεραπεία</th><th>Φαρμακευτική αγωγή (PPI) και νοσηλεία</th></tr></thead><tbody><tr class=\"hi\"><td>Ia</td><td><b>Υποχρεωτικά συνδυαστική:</b> έγχυση αδρεναλίνης 1:10.000 + 2η μέθοδος (θερμοπηξία ή αιμοστατικά clips)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>IV PPI υψηλής δόσης: 80 mg bolus + 8 mg/h × 72 h</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Νοσηλεία ≥ 72 h (ή ΜΕΘ)</span></div></td></tr><tr class=\"hi\"><td>Ib</td><td><b>Υποχρεωτικά συνδυαστική:</b> αδρεναλίνη + θερμοπηξία ή clips (ποτέ μόνη αδρεναλίνη)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>IV PPI υψηλής δόσης × 72 h</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Νοσηλεία ≥ 72 h</span></div></td></tr><tr class=\"hi\"><td>IIa</td><td><b>Υποχρεωτικά:</b> θερμοπηξία ή clips (± προηγούμενη έγχυση αδρεναλίνης)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>IV PPI υψηλής δόσης × 72 h</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Νοσηλεία ≥ 72 h</span></div></td></tr><tr class=\"mid\"><td>IIb</td><td>Στοχευμένη έκπλυση (άρδευση 5 λεπτών) ή αφαίρεση με βρόχο (τεχνική «γκιλοτίνας») → θεραπεία της υποκείμενης βλάβης αν αποκαλυφθεί Ia–IIa</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>IV PPI υψηλής δόσης × 72 h (ακόμη κι αν ο θρόμβος δεν αποκολληθεί)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Νοσηλεία ≥ 72 h</span></div></td></tr><tr class=\"lo\"><td>IIc</td><td>Δεν χρειάζεται ενδοσκοπική αιμόσταση</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>PO PPI · άμεση σίτιση</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Παραμονή 24–72 h (ή γρήγορη έξοδος αν είναι σταθερός)</span></div></td></tr><tr class=\"lo\"><td>III</td><td>Δεν χρειάζεται ενδοσκοπική αιμόσταση</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>PO PPI + εκρίζωση H. pylori</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Εξιτήριο την 1η ημέρα, αν δεν υπάρχουν άλλες ενδείξεις</span></div></td></tr></tbody></table><div class=\"abl\"><b>Συντομογραφίες:</b> <b>H. pylori:</b> ελικοβακτηρίδιο του πυλωρού (Helicobacter pylori) · <b>IV:</b> ενδοφλέβια (intravenous) · <b>PO:</b> από του στόματος · <b>PPI:</b> αναστολείς της αντλίας πρωτονίων (proton pump inhibitors) · <b>ΜΕΘ:</b> Μονάδα Εντατικής Θεραπείας</div></div>",
    "abbreviationsLegend": "Πίνακας 2. Θεραπεία ανά βαθμίδα"
   },
   {
    "type": "heading",
    "number": 4,
    "text": "Αλγόριθμος διαχείρισης βάσει της ταξινόμησης Forrest"
   },
   {
    "type": "algorithm",
    "code": "AP02_DIAG_01",
    "image": "images/AP02_DIAG_01.png",
    "caption": "<b>Αλγόριθμος 1.</b> Από την αναζωογόνηση στην ενδοσκοπική αιμόσταση κατά Forrest και στη διαχείριση της επαναιμορραγίας.",
    "abbreviationsLegend": "Αλγόριθμος 1. Από την αναζωογόνηση στην ενδοσκοπική αιμόσταση κατά Forrest και στη διαχείριση της επαναιμορραγίας."
   },
   {
    "type": "heading",
    "number": 5,
    "text": "Πίνακας αποτελεσμάτων και κλινικού χειρισμού"
   },
   {
    "type": "paragraph",
    "html": "Τα ποσοστά ανάγκης χειρουργείου και θνητότητας ανά βαθμίδα είναι οι συγκεντρωτικές τιμές της ανασκόπησης Laine και Peterson (1994), όπως αποδίδονται στις πηγές του κειμένου."
   },
   {
    "type": "table",
    "code": "AP02_TAB_03",
    "image": "images/AP02_TAB_03.png",
    "title": "Πίνακας 3. Έκβαση και χειρισμός ανά βαθμίδα",
    "head": [
     "Παράμετρος",
     "Ανάγκη χειρουργείου",
     "Θνητότητα",
     "Κλινικός χειρισμός και χρονικά ορόσημα"
    ],
    "rows": [
     [
      "Forrest Ia (σφύζουσα) και Ib (oozing)",
      "35% (εύρος 20%–69%)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>11% (εύρος 0%–23%)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>επαναιμορραγία έως 80% αν συνυπάρχει καταπληξία</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Συνδυαστική αιμόσταση + IV PPI × 72 h</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>προγραμματισμένη 2η ενδοσκόπηση (second look) μειώνει την υποτροπή σε επιλεγμένους Ia/IIa</span></div>"
     ],
     [
      "Forrest IIa (ορατό αγγείο)",
      "34% (εύρος 0%–56%)",
      "11% (εύρος 0%–21%)",
      "Προσοχή σε μεγάλα, βαθιά έλκη (&gt; 2 cm) στο έλασσον τόξο (LGA) ή στο οπίσθιο D1 (GDA) με αγγείο &gt; 2–3 mm → υψηλή αποτυχία της θερμοπηξίας"
     ],
     [
      "Forrest IIb (προσκολλημένος θρόμβος)",
      "10% (εύρος 5%–12%)",
      "7% (εύρος 0%–10%)",
      "Μετα-ανάλυση 6 μελετών (240 ασθενείς): υπέρ της αφαίρεσης του θρόμβου (άρδευση/βρόχος) και θεραπείας της υποκείμενης βλάβης + IV PPI × 72 h"
     ],
     [
      "Forrest IIc (επίπεδη κηλίδα)",
      "6% (εύρος 0%–10%)",
      "3% (εύρος 0%–10%)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Χωρίς ενδοσκοπική παρέμβαση</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>PO PPI και νοσηλεία 24–72 h αν είναι σταθερός</span></div>"
     ],
     [
      "Forrest III (καθαρή βάση)",
      "0,5% (εύρος 0%–3%)",
      "2% (εύρος 0%–3%)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Κίνδυνος υποτροπής σχεδόν μηδενικός (&lt; 5%)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ασφαλές εξιτήριο την 1η ημέρα σε νέους (&lt; 60 ετών) χωρίς συννοσηρότητες</span></div>"
     ],
     [
      "Χρονικό παράθυρο επαναιμορραγίας",
      "~10%–15% υποτροπιάζουν παρά τη θεραπεία (έως 20%–30%)",
      "Συνολική θνητότητα αιμορραγίας από έλκος ~7%",
      "94% των επαναιμορραγιών μέσα σε 72 h και 98% μέσα σε 96 h → υποχρεωτική νοσηλεία 72 h για Forrest I–IIb (μετά τις 72 h ο κίνδυνος &lt; 3%)"
     ],
     [
      "Αποτυχία 1ης ενδοσκόπησης / 2η ενδοσκόπηση",
      "~10% του συνόλου καταλήγει σε χειρουργείο",
      "Εμβολισμός (TAE): μακροχρόνια επιτυχία 60%–80%",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>2η ενδοσκοπική προσπάθεια: επιτυχία &gt; 70%–75% (καλύτερα τα OTSC clips)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>αποτυχία 2ης προσπάθειας ή καταπληξία → αγγειογραφικός εμβολισμός ή χειρουργείο</span></div>"
     ]
    ],
    "risk": [
     "hi",
     "hi",
     "mid",
     "lo",
     "lo",
     "mid",
     "hi"
    ],
    "tableHtml": "<div class=\"tblock\"><div class=\"tcap\">Πίνακας 3. Έκβαση και χειρισμός ανά βαθμίδα</div><table class=\"\"><colgroup><col style=\"width:19%\"><col style=\"width:16%\"><col style=\"width:21%\"><col style=\"width:44%\"></colgroup><thead><tr><th>Παράμετρος</th><th>Ανάγκη χειρουργείου</th><th>Θνητότητα</th><th>Κλινικός χειρισμός και χρονικά ορόσημα</th></tr></thead><tbody><tr class=\"hi\"><td>Forrest Ia (σφύζουσα) και Ib (oozing)</td><td>35% (εύρος 20%–69%)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>11% (εύρος 0%–23%)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>επαναιμορραγία έως 80% αν συνυπάρχει καταπληξία</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Συνδυαστική αιμόσταση + IV PPI × 72 h</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>προγραμματισμένη 2η ενδοσκόπηση (second look) μειώνει την υποτροπή σε επιλεγμένους Ia/IIa</span></div></td></tr><tr class=\"hi\"><td>Forrest IIa (ορατό αγγείο)</td><td>34% (εύρος 0%–56%)</td><td>11% (εύρος 0%–21%)</td><td>Προσοχή σε μεγάλα, βαθιά έλκη (&gt; 2 cm) στο έλασσον τόξο (LGA) ή στο οπίσθιο D1 (GDA) με αγγείο &gt; 2–3 mm → υψηλή αποτυχία της θερμοπηξίας</td></tr><tr class=\"mid\"><td>Forrest IIb (προσκολλημένος θρόμβος)</td><td>10% (εύρος 5%–12%)</td><td>7% (εύρος 0%–10%)</td><td>Μετα-ανάλυση 6 μελετών (240 ασθενείς): υπέρ της αφαίρεσης του θρόμβου (άρδευση/βρόχος) και θεραπείας της υποκείμενης βλάβης + IV PPI × 72 h</td></tr><tr class=\"lo\"><td>Forrest IIc (επίπεδη κηλίδα)</td><td>6% (εύρος 0%–10%)</td><td>3% (εύρος 0%–10%)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Χωρίς ενδοσκοπική παρέμβαση</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>PO PPI και νοσηλεία 24–72 h αν είναι σταθερός</span></div></td></tr><tr class=\"lo\"><td>Forrest III (καθαρή βάση)</td><td>0,5% (εύρος 0%–3%)</td><td>2% (εύρος 0%–3%)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Κίνδυνος υποτροπής σχεδόν μηδενικός (&lt; 5%)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ασφαλές εξιτήριο την 1η ημέρα σε νέους (&lt; 60 ετών) χωρίς συννοσηρότητες</span></div></td></tr><tr class=\"mid\"><td>Χρονικό παράθυρο επαναιμορραγίας</td><td>~10%–15% υποτροπιάζουν παρά τη θεραπεία (έως 20%–30%)</td><td>Συνολική θνητότητα αιμορραγίας από έλκος ~7%</td><td>94% των επαναιμορραγιών μέσα σε 72 h και 98% μέσα σε 96 h → υποχρεωτική νοσηλεία 72 h για Forrest I–IIb (μετά τις 72 h ο κίνδυνος &lt; 3%)</td></tr><tr class=\"hi\"><td>Αποτυχία 1ης ενδοσκόπησης / 2η ενδοσκόπηση</td><td>~10% του συνόλου καταλήγει σε χειρουργείο</td><td>Εμβολισμός (TAE): μακροχρόνια επιτυχία 60%–80%</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>2η ενδοσκοπική προσπάθεια: επιτυχία &gt; 70%–75% (καλύτερα τα OTSC clips)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>αποτυχία 2ης προσπάθειας ή καταπληξία → αγγειογραφικός εμβολισμός ή χειρουργείο</span></div></td></tr></tbody></table><div class=\"abl\"><b>Συντομογραφίες:</b> <b>GDA:</b> γαστροδωδεκαδακτυλική αρτηρία (gastroduodenal artery) · <b>IV:</b> ενδοφλέβια (intravenous) · <b>LGA:</b> αριστερή γαστρική αρτηρία (left gastric artery) · <b>OTSC:</b> αγκτήρας πάνω από το ενδοσκόπιο (over-the-scope clip) · <b>PO:</b> από του στόματος · <b>PPI:</b> αναστολείς της αντλίας πρωτονίων (proton pump inhibitors) · <b>TAE:</b> διαρτηριακός εμβολισμός (transcatheter arterial embolisation)</div></div>",
    "abbreviationsLegend": "Πίνακας 3. Έκβαση και χειρισμός ανά βαθμίδα"
   },
   {
    "type": "chart",
    "code": "AP02_CHART_01",
    "image": "images/AP02_CHART_01.png",
    "caption": "<b>Γράφημα 1.</b> Ανάγκη χειρουργείου και θνητότητα ανά βαθμίδα Forrest (Laine και Peterson, 1994· οι Ia και Ib δίνονται μαζί).",
    "abbreviationsLegend": "Γράφημα 1. Ανάγκη χειρουργείου και θνητότητα ανά βαθμίδα Forrest (Laine και Peterson, 1994· οι Ia και Ib δίνονται μαζί)."
   },
   {
    "type": "heading",
    "number": 6,
    "text": "Σχολιασμός αποτελεσμάτων και χειρισμός του ασθενούς"
   },
   {
    "type": "paragraph",
    "html": "<b>Γιατί απαγορεύεται η μονοθεραπεία με αδρεναλίνη.</b> Η υποβλεννογόνια έγχυση αραιωμένης αδρεναλίνης (1:10.000, ιδανικά σε μεγάλο όγκο 13–20 mL, σε 4 τεταρτημόρια) πετυχαίνει αρχική αιμόσταση έως και στο 100%, μέσω τοπικού επιπωματισμού και αγγειοσύσπασης. Η δράση της όμως είναι <b>παροδική</b> → υψηλή επαναιμορραγία.<br>Οι μετα-αναλύσεις δείχνουν ότι ο συνδυασμός με <b>δεύτερη, μόνιμη μέθοδο</b> — θερμική (διπολικός ή θερμαινόμενος καθετήρας) ή μηχανική (clips) — μειώνει δραστικά την επαναιμορραγία, τις μεταγγίσεις και την ανάγκη χειρουργείου, με αρχική αιμόσταση 85%–90%."
   },
   {
    "type": "paragraph",
    "html": "<b>Ανατομικά όρια της ενδοσκόπησης: αγγείο &gt; 2 mm και έλκος &gt; 2 cm.</b> Πειραματικά και κλινικά δεδομένα (Swain και συν.) δείχνουν ότι οι θερμικοί καθετήρες επαφής δεν μπορούν να συγκολλήσουν αρτηρίες με διάμετρο &gt; 2 mm (κλινικά, σε δύσκολες συνθήκες, ακόμη και &gt; 1 mm).<br>Επειδή ο κορμός της γαστροδωδεκαδακτυλικής αρτηρίας (GDA) είναι αρκετά χιλιοστά, τα μεγάλα και βαθιά έλκη (&gt; 2 cm) στο οπίσθιο τοίχωμα του βολβού ή ψηλά στο έλασσον τόξο (αριστερή γαστρική αρτηρία, LGA) έχουν τον μεγαλύτερο κίνδυνο αποτυχίας. Σε αυτούς τους ασθενείς χρειάζεται έγκαιρη χειρουργική ετοιμότητα ή προετοιμασία για διακαθετηριακό αρτηριακό εμβολισμό (TAE [διαρτηριακός εμβολισμός, transcatheter arterial embolisation])."
   },
   {
    "type": "paragraph",
    "html": "<b>Υποκειμενικότητα της εκτίμησης (interobserver variability).</b> Η συμφωνία μεταξύ ενδοσκόπων είναι άριστη για την ενεργό αιμορραγία (Ia, Ib), αλλά πτωχή για το ορατό αγγείο (IIa), τον θρόμβο (IIb) και την επίπεδη κηλίδα (IIc), ακόμη και μεταξύ έμπειρων.<br>Επιπλέον, η IV χορήγηση PPI πριν από την ενδοσκόπηση επιταχύνει τη λύση των στιγμάτων υψηλού κινδύνου (π.χ. ένα Ia/IIa μπορεί να φαίνεται χαμηλότερης βαθμίδας τη στιγμή της EGD) και μειώνει την ανάγκη ενδοσκοπικής παρέμβασης. Μία δόση IV ερυθρομυκίνης 1–2 ώρες πριν καθαρίζει τον στόμαχο από αίμα και θρόμβους και βελτιώνει την ορατότητα."
   },
   {
    "type": "paragraph",
    "html": "<div><b>Απαραίτητα μέτρα υποστήριξης και ασφάλειας.</b></div><ul><li><b>Περιοριστική μετάγγιση:</b> ερυθρά όταν Hb (αιμοσφαιρίνη) ≤ 7 g/dL. Η φιλελεύθερη μετάγγιση αυξάνει τη σπλαχνική πίεση και προκαλεί αραιωτική πηξιοπάθεια, οπότε αυξάνει την επαναιμορραγία.<div class=\"chain\"><b>Υπερμετάγγιση → ↑ σπλαχνική πίεση + αραιωτική πηξιοπάθεια → ↑ επαναιμορραγία</b></div></li><li><b>Όχι τρανεξαμικό οξύ ρουτίνας:</b> η μελέτη HALT-IT (&gt; 12.000 ασθενείς) δεν έδειξε όφελος στην αιμορραγία του πεπτικού και βρήκε αυξημένο κίνδυνο φλεβικής θρομβοεμβολής.</li></ul>"
   },
   {
    "type": "paragraph",
    "html": "<div><b>Πότε ο ασθενής πηγαίνει στο χειρουργείο.</b></div><ul><li>Αιμοδυναμική αστάθεια παρά την αναζωογόνηση (μετάγγιση &gt; 6 μονάδων).</li><li>Αδυναμία ενδοσκοπικής αιμόστασης.</li><li>Υποτροπή μετά από 2 διαδοχικές ενδοσκοπικές προσπάθειες ή υποτροπή με καταπληξία.</li><li>Συνεχιζόμενη βραδεία αιμορραγία που απαιτεί &gt; 3 μονάδες/ημέρα.</li></ul><div>Στο δωδεκαδάκτυλο: χειρισμός Kocher, δωδεκαδακτυλοτομή και τριπλή ραφή σχήματος U για την απολίνωση της GDA. Στον στόμαχο: σφηνοειδής εκτομή ή γαστρεκτομή, πάντα με βιοψία (~10% κίνδυνος κακοήθειας).</div>"
   },
   {
    "type": "redFlags",
    "title": "Red flags — σημεία κινδύνου",
    "html": "<ul><li><b>Forrest Ia, Ib, IIa</b> → υποχρεωτική συνδυαστική αιμόσταση + IV PPI × 72 h· <b>ποτέ μόνη αδρεναλίνη</b>.</li><li><b>Έλκος &gt; 2 cm</b> στο οπίσθιο D1 (GDA) ή ψηλά στο έλασσον τόξο (LGA) → υψηλός κίνδυνος αποτυχίας· χειρουργική/ακτινολογική ετοιμότητα.</li><li><b>Επαναιμορραγία μετά από 2 προσπάθειες ή με καταπληξία</b> → TAE ή χειρουργείο.</li><li><b>Μετάγγιση &gt; 6 μονάδων</b> ή &gt; 3 μονάδες/ημέρα → χειρουργείο.</li><li><b>Κάθε αιμορραγούν γαστρικό έλκος</b> → βιοψία/επανέλεγχος (κακοήθεια ~10%).</li></ul>"
   },
   {
    "type": "keyPoints",
    "title": "Κλινικά σημεία-κλειδιά",
    "html": "<ul><li><b>Ia–IIa = θεραπεύω · IIb = καθαρίζω και ξανακοιτάζω · IIc–III = δεν αγγίζω.</b></li><li>Οι επαναιμορραγίες γίνονται σχεδόν όλες <b>μέσα σε 72 h</b> → τόση διαρκεί η IV PPI και η παρακολούθηση.</li><li>pH &gt; 6 → σταθερός θρόμβος: αυτός είναι ο λόγος της υψηλής δόσης PPI.</li></ul>"
   }
  ],
  "verification": [
   {
    "type": "ok",
    "text": "Ανάγκη χειρουργείου και θνητότητα ανά βαθμίδα: σύμφωνα με Laine L, Peterson WL, N Engl J Med 1994 (Ia/Ib 35%/11%, IIa 34%/11%, IIb 10%/7%, IIc 6%/3%, III 0,5%/2%)."
   },
   {
    "type": "ok",
    "text": "Περιοριστική μετάγγιση (Hb ≤ 7 g/dL), IV PPI υψηλής δόσης × 72 h και αποφυγή της μονοθεραπείας με αδρεναλίνη: σύμφωνα με τις οδηγίες ESGE (Ευρωπαϊκή Εταιρεία Γαστρεντερικής Ενδοσκόπησης, European Society of Gastrointestinal Endoscopy) 2021."
   },
   {
    "type": "ok",
    "text": "HALT-IT (Lancet 2020, 12.009 ασθενείς): χωρίς όφελος στη θνητότητα, αυξημένα φλεβικά θρομβοεμβολικά επεισόδια."
   },
   {
    "type": "fix",
    "text": "Το κείμενο έδινε διάμετρο του κορμού της γαστροδωδεκαδακτυλικής αρτηρίας «3–6 mm» στην παθοφυσιολογία και στον σχολιασμό. Η συνήθης διάμετρος της GDA είναι περίπου 2–4 mm· το κρίσιμο σημείο (αγγείο &gt; 2 mm ξεπερνά τα όρια της θερμοπηξίας) παραμένει. Γράφτηκε περιγραφικά («αρκετά χιλιοστά») χωρίς αριθμό. [?]"
   },
   {
    "type": "note",
    "text": "Οι τιμές επαναιμορραγίας του Πίνακα 1 (ιδίως Ia 80%–90% και Ib 10%–20%) αποδίδονται όπως στο κείμενο· στη σύνοψη των Laine και Peterson η ενεργός αιμορραγία συνολικά έχει ~55%."
   },
   {
    "type": "note",
    "text": "Το κείμενο δεν είχε ενότητα «Συνδυασμός με τα άλλα συστήματα» (παλαιότερη δομή απάντησης). Ο συνδυασμός Forrest–Rockall–GBS (δείκτης Glasgow-Blatchford, Glasgow-Blatchford score) αναλύεται στις ενότητες AP03 και AP04."
   },
   {
    "type": "note",
    "text": "Η «Εικόνα Βιβλίου 3» αναφέρει 5 σχήματα του Atlas of Diagnostic Endoscopy· έγιναν 5 θέσεις εικόνων. Η «Εικόνα Βιβλίου 2» έγινε 2 θέσεις (Figure 6.20, 6.21)."
   },
   {
    "type": "note",
    "text": "Αφαιρέθηκαν οι αριθμοί παραπομπών και η τελική ερώτηση του NotebookLM."
   }
  ],
  "abbreviations": [
   {
    "abbr": "AIMS65",
    "full": "δείκτης AIMS65 (Albumin, INR, Mental status, Systolic BP, age ≥ 65)"
   },
   {
    "abbr": "EGD",
    "full": "οισοφαγογαστροδωδεκαδακτυλοσκόπηση (esophagogastroduodenoscopy)"
   },
   {
    "abbr": "ESGE",
    "full": "Ευρωπαϊκή Εταιρεία Γαστρεντερικής Ενδοσκόπησης (European Society of Gastrointestinal Endoscopy)"
   },
   {
    "abbr": "GBS",
    "full": "δείκτης Glasgow-Blatchford (Glasgow-Blatchford score)"
   },
   {
    "abbr": "GDA",
    "full": "γαστροδωδεκαδακτυλική αρτηρία (gastroduodenal artery)"
   },
   {
    "abbr": "H. pylori",
    "full": "ελικοβακτηρίδιο του πυλωρού (Helicobacter pylori)"
   },
   {
    "abbr": "Hb",
    "full": "αιμοσφαιρίνη"
   },
   {
    "abbr": "IV",
    "full": "ενδοφλέβια (intravenous)"
   },
   {
    "abbr": "LGA",
    "full": "αριστερή γαστρική αρτηρία (left gastric artery)"
   },
   {
    "abbr": "OTSC",
    "full": "αγκτήρας πάνω από το ενδοσκόπιο (over-the-scope clip)"
   },
   {
    "abbr": "PO",
    "full": "από του στόματος"
   },
   {
    "abbr": "PPI",
    "full": "αναστολείς της αντλίας πρωτονίων (proton pump inhibitors)"
   },
   {
    "abbr": "SRH",
    "full": "στίγματα πρόσφατης αιμορραγίας (stigmata of recent haemorrhage)"
   },
   {
    "abbr": "TAE",
    "full": "διαρτηριακός εμβολισμός (transcatheter arterial embolisation)"
   },
   {
    "abbr": "ΜΕΘ",
    "full": "Μονάδα Εντατικής Θεραπείας"
   }
  ],
  "sources": [
   "Forrest JA, Finlayson ND, Shearman DJ. Endoscopy in gastrointestinal bleeding. Lancet 1974;2:394–7.",
   "Laine L, Peterson WL. Bleeding peptic ulcer. N Engl J Med 1994;331:717–27.",
   "Gralnek IM, et al. Endoscopic diagnosis and management of nonvariceal upper gastrointestinal hemorrhage (NVUGIH): ESGE Guideline – Update 2021. Endoscopy 2021;53:300–32.",
   "HALT-IT Trial Collaborators. Effects of a high-dose 24-h infusion of tranexamic acid on death and thromboembolic events in patients with acute gastrointestinal bleeding (HALT-IT). Lancet 2020;395:1927–36.",
   "Bloom S, Webster G, Marks D (eds). Oxford Handbook of Gastroenterology and Hepatology, 3η έκδ. Oxford University Press 2022, κεφ. 6.",
   "Atlas of Diagnostic Endoscopy, 3η έκδ. 2020, κεφ. 6.",
   "Ralston SH, et al. Davidson’s Principles and Practice of Medicine, 22η έκδ. Elsevier 2014, κεφ. 22."
  ],
  "pdf": "AP02_Forrest_Aimorragoun_Elkos.pdf"
 },
 {
  "id": "AP03",
  "order": 3,
  "kicker": "Πεπτικό · Αιμορραγία ανώτερου πεπτικού · Διαστρωμάτωση κινδύνου · Σύστημα 03",
  "title": "Δείκτης κινδύνου Rockall",
  "subtitle": "Κλινικός (προ-ενδοσκοπικός, 0–7) και πλήρης (μετα-ενδοσκοπικός, 0–11) δείκτης για την πρόβλεψη θνητότητας και επαναιμορραγίας στην οξεία αιμορραγία ανώτερου πεπτικού",
  "tags": [
   "Αιμορραγία ανώτερου πεπτικού",
   "UGIB",
   "Rockall",
   "Forrest",
   "GBS"
  ],
  "summary": "<ul><li><b>Τι κάνει:</b> προβλέπει τη <b>θνητότητα</b> στην οξεία αιμορραγία ανώτερου πεπτικού.</li><li><b>Κλινικός (0–7):</b> ηλικία · καταπληξία · συννοσηρότητα — πριν από την ενδοσκόπηση.</li><li><b>Πλήρης (0–11):</b> + ενδοσκοπική διάγνωση · μείζονα στίγματα αιμορραγίας.</li><li><b>≤ 3 χαμηλός</b> (θνητότητα 0%–2,9%· <b>0–1 → πρώιμο εξιτήριο</b>) · <b>4–7 μέτριος</b> · <b>≥ 8 υψηλός</b> (θνητότητα ~<b>41%</b>).</li><li><b>Συνεργάτες:</b> ο <b>GBS</b> (δείκτης Glasgow-Blatchford, Glasgow-Blatchford score) κάνει την αρχική διαλογή και η <b>Forrest</b> αποφασίζει την ενδοσκοπική θεραπεία.</li></ul>",
  "intro": [
   {
    "title": "(α) Ανάγκη που εξυπηρετεί",
    "html": "<div>Στην οξεία αιμορραγία του ανώτερου πεπτικού (UGIB [αιμορραγία ανώτερου πεπτικού, upper gastrointestinal bleeding], δηλαδή εγγύς του συνδέσμου του Treitz) η κλινική έκβαση είναι εξαιρετικά ετερογενής.</div><ul><li>Περίπου το <b>80%</b> των ασθενών με αιμορραγία από πεπτικό έλκος σταματά να αιμορραγεί αυτόματα και αναρρώνει ομαλά.</li><li>Το υπόλοιπο <b>20%–25%</b> συνεχίζει να αιμορραγεί ή επαναιμορραγεί και συγκεντρώνει σχεδόν όλη τη θνητότητα.</li></ul><div>Παρά τη βελτίωση της αντιμετώπισης, η συνολική θνητότητα παραμένει <b>6%–10%</b> (~7% στο πεπτικό έλκος), κυρίως λόγω της γήρανσης του πληθυσμού, των συννοσηροτήτων και της λήψης αντιπηκτικών.</div><div>Ο δείκτης Rockall ποσοτικοποιεί την πρόβλεψη της θνητότητας. Έτσι αναγνωρίζονται οι ασθενείς <b>υψηλού κινδύνου</b>, που χρειάζονται ΜΕΘ (Μονάδα Εντατικής Θεραπείας) και στενή χειρουργική/ενδοσκοπική επιτήρηση, και με ασφάλεια οι ασθενείς <b>χαμηλού κινδύνου</b>, κατάλληλοι για πρώιμο εξιτήριο μετά την ενδοσκόπηση.</div>"
   },
   {
    "title": "(β) Πότε εφαρμόζεται",
    "html": "<div>Σε δύο διαδοχικές χρονικές στιγμές, σε ασθενείς με οξεία αιμορραγία ανώτερου πεπτικού (κυρίως μη κιρσική· περιλαμβάνει όμως όλες τις διαγνώσεις της ανώτερης ενδοσκόπησης):</div><ul><li><b>Κλινικός (προ-ενδοσκοπικός) Rockall, 0–7 βαθμοί:</b> στην αρχική προσέλευση, πριν από την ανώτερη ενδοσκόπηση (EGD), μόνο με τις τρεις κλινικές παραμέτρους (ηλικία, καταπληξία, συννοσηρότητα).</li><li><b>Πλήρης (μετα-ενδοσκοπικός) Rockall, 0–11 βαθμοί:</b> αμέσως μετά την EGD (οισοφαγογαστροδωδεκαδακτυλοσκόπηση, esophagogastroduodenoscopy) — η οποία γίνεται εντός 24 ωρών ή νωρίτερα σε αιμοδυναμική αστάθεια — με την προσθήκη των δύο ενδοσκοπικών παραμέτρων: της ενδοσκοπικής διάγνωσης και των μειζόνων στιγμάτων πρόσφατης αιμορραγίας (SRH [στίγματα πρόσφατης αιμορραγίας, stigmata of recent haemorrhage]).</li></ul>"
   },
   {
    "title": "(γ) Πώς λειτουργεί",
    "html": "<div>Αθροιστική κλίμακα 5 μεταβλητών (3 κλινικές + 2 ενδοσκοπικές). Κάθε μεταβλητή παίρνει 0 έως 2 ή 3 βαθμούς· μέγιστο 11 (7 προ-ενδοσκοπικά).</div><ul><li><b>Χαμηλός κίνδυνος (πλήρης Rockall ≤ 3):</b> θνητότητα 0%–2,9%· με σκορ 0–1 η πρόγνωση είναι άριστη (θνητότητα 0%) και ο ασθενής είναι κατάλληλος για πρώιμο εξιτήριο.</li><li><b>Μέτριος κίνδυνος (4–7):</b> προοδευτική αύξηση της θνητότητας (5,3%–27,0%) και της επαναιμορραγίας (14,1%–43,8%).</li><li><b>Υψηλός κίνδυνος (≥ 8):</b> θνητότητα 40%–41,1% και επαναιμορραγία 41,8% → εντατική παρακολούθηση και έγκαιρη χειρουργική/ακτινολογική ετοιμότητα.</li></ul>"
   },
   {
    "title": "(δ) Παθοφυσιολογικοί παράγοντες που εξετάζει",
    "html": "<div>Ο δείκτης αποτυπώνει τη σύγκλιση τριών πραγμάτων: της οξείας αιμοδυναμικής διαταραχής, της οργανικής εφεδρείας του ασθενούς και της βαρύτητας της εστίας αιμορραγίας.</div><ul><li><b>Αιμοδυναμική απορρύθμιση — καταπληξία (ΣΑΠ [συστολική αρτηριακή πίεση] &lt; 100 mmHg, σφύξεις ≥ 100/min):</b> η οξεία απώλεια ~1.000 mL (20%–25% του όγκου αίματος σε λίγες ώρες) μειώνει την καρδιακή παροχή· εμφανίζονται ταχυκαρδία και πτώση της συστολικής πίεσης και ο οργανισμός αντιδρά με περιφερική αγγειοσύσπαση. Μειώνεται έτσι η αιμάτωση των νεφρών (οξεία σωληναριακή νέκρωση, ανουρία), του μυοκαρδίου (ισχαιμία, αρρυθμίες), του εγκεφάλου και του πεπτικού, με κατάληξη τη γαλακτική οξέωση και την ανοξία.<div class=\"chain\"><b>Απώλεια αίματος → ↓ καρδιακή παροχή → ταχυκαρδία, υπόταση → αγγειοσύσπαση → υποάρδευση οργάνων → γαλακτική οξέωση</b></div></li><li><b>Ηλικία και βιολογική εφεδρεία (&lt; 60, 60–79, ≥ 80 έτη):</b> η ηλικία &gt; 60 ετών τριπλασιάζει τον κίνδυνο θανάτου (OR [λόγος πιθανοτήτων, odds ratio] 3) και η ηλικία &gt; 75 ετών τον δωδεκαπλασιάζει (OR 12), λόγω μειωμένης καρδιαγγειακής και νεφρικής ανοχής στην υποξία και την υπόταση.</li><li><b>Συννοσηρότητες (καρδιακή, ηπατική, νεφρική νόσος, κακοήθεια):</b> περίπου το 80% της θνητότητας οφείλεται στην απορρύθμιση των υποκείμενων νοσημάτων. Μία μείζων συννοσηρότητα σχεδόν διπλασιάζει τη θνητότητα (OR 1,8)· η κακοήθεια τη σχεδόν τετραπλασιάζει (OR 3,8).</li><li><b>Ενδοσκοπική διάγνωση και στίγματα αιμορραγίας:</b> ξεχωρίζουν τις αυτοπεριοριζόμενες βλάβες (π.χ. ρήξη Mallory–Weiss χωρίς στίγματα) από τις κακοήθειες (ανεξάρτητος προγνωστικός δείκτης θανάτου) και από τα μείζονα στίγματα — αίμα στον αυλό, προσκολλημένος θρόμβος, ορατό ή σφύζον αγγείο — που προμηνύουν υποτροπή και ανάγκη παρέμβασης.</li></ul>"
   }
  ],
  "blocks": [
   {
    "type": "heading",
    "number": 2,
    "text": "Ενσωματωμένες εικόνες βιβλιογραφίας και αναλυτική επεξήγηση"
   },
   {
    "type": "photo",
    "code": "AP03_IMG_01"
   },
   {
    "type": "photo",
    "code": "AP03_IMG_02"
   },
   {
    "type": "photo",
    "code": "AP03_IMG_03"
   },
   {
    "type": "photo",
    "code": "AP03_IMG_04"
   },
   {
    "type": "photo",
    "code": "AP03_IMG_05"
   },
   {
    "type": "photo",
    "code": "AP03_IMG_06"
   },
   {
    "type": "heading",
    "number": 3,
    "text": "Αναλυτικός πίνακας βαθμολόγησης του δείκτη Rockall"
   },
   {
    "type": "paragraph",
    "html": "Ο <b>κλινικός (προ-ενδοσκοπικός)</b> Rockall (0–7) περιλαμβάνει τις 3 πρώτες, κλινικές μεταβλητές (μέγιστο 7)· ο <b>πλήρης (μετα-ενδοσκοπικός)</b> Rockall (0–11) προσθέτει τις 2 ενδοσκοπικές (+4, μέγιστο 11)."
   },
   {
    "type": "table",
    "code": "AP03_TAB_01",
    "image": "images/AP03_TAB_01.png",
    "title": "Πίνακας 1. Βαθμολόγηση του δείκτη Rockall",
    "head": [
     "Μεταβλητή",
     "0 βαθμοί",
     "1 βαθμός",
     "2 βαθμοί",
     "3 βαθμοί",
     "Σημειώσεις / παραλλαγές"
    ],
    "rows": [
     [
      "1. Ηλικία (έτη)<br>— κλινική",
      "&lt; 60",
      "60–79",
      "≥ 80",
      "—",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Στο Cameron (Table 4): 61–79 (1) και &gt; 80 (2)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>στα Oxford/Textbook of Surgical Gastroenterology: &lt; 60, 60–79, ≥ 80.</span></div>"
     ],
     [
      "2. Καταπληξία (κυκλοφορική κατάσταση)<br>— κλινική",
      "<div class=\"cl\"><b>Καμία:</b></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ΣΑΠ ≥ 100 mmHg</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>σφύξεις &lt; 100/min</span></div>",
      "<div class=\"cl\"><b>Ταχυκαρδία:</b></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ΣΑΠ ≥ 100 mmHg</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>σφύξεις ≥ 100/min</span></div>",
      "<div class=\"cl\"><b>Υπόταση:</b></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ΣΑΠ &lt; 100 mmHg (ανεξάρτητα από τις σφύξεις)</span></div>",
      "—",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Η ταχυκαρδία χωρίς υπόταση δίνει 1 βαθμό</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>η ΣΑΠ &lt; 100 mmHg 2 βαθμούς.</span></div>"
     ],
     [
      "3. Συννοσηρότητα<br>— κλινική",
      "Καμία μείζων",
      "—",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>καρδιακή ανεπάρκεια</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ισχαιμική καρδιοπάθεια</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>κάθε μείζων συννοσηρότητα (π.χ. COPD)</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>νεφρική ανεπάρκεια</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ηπατική ανεπάρκεια</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>διασπαρμένη κακοήθεια</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Στο προ-ενδοσκοπικό Table 7.2 (Oxford Clinical Surgery) όλες οι μείζονες παίρνουν 2</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>στο πλήρες σκορ η ηπατική/νεφρική/μεταστατική νόσος παίρνει 3.</span></div>"
     ],
     [
      "4. Ενδοσκοπική διάγνωση<br>— ενδοσκοπική",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Ρήξη Mallory–Weiss</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>καμία βλάβη και κανένα SRH</span></div>",
      "Όλες οι άλλες διαγνώσεις (πεπτικό έλκος, οισοφαγίτιδα, διαβρώσεις)",
      "Κακοήθεια ανώτερου πεπτικού",
      "—",
      "Το πεπτικό έλκος δίνει αυτόματα 1 βαθμό."
     ],
     [
      "5. Μείζονα στίγματα (SRH)<br>— ενδοσκοπική",
      "Κανένα ή μόνο μελαγχρωματική κηλίδα",
      "—",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>αίμα στον ανώτερο πεπτικό</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>προσκολλημένος θρόμβος</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ορατό ή σφύζον αγγείο</span></div>",
      "—",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Forrest Ia, Ib, IIa, IIb → 2 βαθμοί</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Forrest IIc και III → 0.</span></div>"
     ]
    ],
    "risk": [
     null,
     null,
     null,
     null,
     null
    ],
    "tableHtml": "<div class=\"tblock\"><div class=\"tcap\">Πίνακας 1. Βαθμολόγηση του δείκτη Rockall</div><table class=\"\"><colgroup><col style=\"width:14%\"><col style=\"width:14%\"><col style=\"width:14%\"><col style=\"width:17%\"><col style=\"width:14%\"><col style=\"width:27%\"></colgroup><thead><tr><th>Μεταβλητή</th><th>0 βαθμοί</th><th>1 βαθμός</th><th>2 βαθμοί</th><th>3 βαθμοί</th><th>Σημειώσεις / παραλλαγές</th></tr></thead><tbody><tr><td>1. Ηλικία (έτη)<br>— κλινική</td><td>&lt; 60</td><td>60–79</td><td>≥ 80</td><td>—</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Στο Cameron (Table 4): 61–79 (1) και &gt; 80 (2)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>στα Oxford/Textbook of Surgical Gastroenterology: &lt; 60, 60–79, ≥ 80.</span></div></td></tr><tr><td>2. Καταπληξία (κυκλοφορική κατάσταση)<br>— κλινική</td><td><div class=\"cl\"><b>Καμία:</b></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ΣΑΠ ≥ 100 mmHg</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>σφύξεις &lt; 100/min</span></div></td><td><div class=\"cl\"><b>Ταχυκαρδία:</b></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ΣΑΠ ≥ 100 mmHg</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>σφύξεις ≥ 100/min</span></div></td><td><div class=\"cl\"><b>Υπόταση:</b></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ΣΑΠ &lt; 100 mmHg (ανεξάρτητα από τις σφύξεις)</span></div></td><td>—</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Η ταχυκαρδία χωρίς υπόταση δίνει 1 βαθμό</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>η ΣΑΠ &lt; 100 mmHg 2 βαθμούς.</span></div></td></tr><tr><td>3. Συννοσηρότητα<br>— κλινική</td><td>Καμία μείζων</td><td>—</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>καρδιακή ανεπάρκεια</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ισχαιμική καρδιοπάθεια</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>κάθε μείζων συννοσηρότητα (π.χ. COPD)</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>νεφρική ανεπάρκεια</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ηπατική ανεπάρκεια</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>διασπαρμένη κακοήθεια</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Στο προ-ενδοσκοπικό Table 7.2 (Oxford Clinical Surgery) όλες οι μείζονες παίρνουν 2</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>στο πλήρες σκορ η ηπατική/νεφρική/μεταστατική νόσος παίρνει 3.</span></div></td></tr><tr><td>4. Ενδοσκοπική διάγνωση<br>— ενδοσκοπική</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Ρήξη Mallory–Weiss</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>καμία βλάβη και κανένα SRH</span></div></td><td>Όλες οι άλλες διαγνώσεις (πεπτικό έλκος, οισοφαγίτιδα, διαβρώσεις)</td><td>Κακοήθεια ανώτερου πεπτικού</td><td>—</td><td>Το πεπτικό έλκος δίνει αυτόματα 1 βαθμό.</td></tr><tr><td>5. Μείζονα στίγματα (SRH)<br>— ενδοσκοπική</td><td>Κανένα ή μόνο μελαγχρωματική κηλίδα</td><td>—</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>αίμα στον ανώτερο πεπτικό</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>προσκολλημένος θρόμβος</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ορατό ή σφύζον αγγείο</span></div></td><td>—</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Forrest Ia, Ib, IIa, IIb → 2 βαθμοί</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Forrest IIc και III → 0.</span></div></td></tr></tbody></table><div class=\"abl\"><b>Συντομογραφίες:</b> <b>COPD:</b> χρόνια αποφρακτική πνευμονοπάθεια (chronic obstructive pulmonary disease) · <b>SRH:</b> στίγματα πρόσφατης αιμορραγίας (stigmata of recent haemorrhage) · <b>ΣΑΠ:</b> συστολική αρτηριακή πίεση</div></div>",
    "abbreviationsLegend": "Πίνακας 1. Βαθμολόγηση του δείκτη Rockall"
   },
   {
    "type": "table",
    "code": "AP03_TAB_02",
    "image": "images/AP03_TAB_02.png",
    "title": "Πίνακας 2. Κατηγοριοποίηση της συνολικής βαθμολογίας (πλήρης Rockall 0–11)",
    "head": [
     "Κατηγορία",
     "Βαθμολογία",
     "Σημασία"
    ],
    "rows": [
     [
      "Χαμηλός κίνδυνος",
      "≤ 3",
      "Θνητότητα 0%–2,9%· ειδικά <b>0–1</b> (θνητότητα 0%) → άμεσο/πρώιμο εξιτήριο."
     ],
     [
      "Μέτριος κίνδυνος",
      "4–7",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Θνητότητα 5,3%–27,0%</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>επαναιμορραγία 14,1%–43,8%.</span></div>"
     ],
     [
      "Υψηλός κίνδυνος",
      "≥ 8",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Θνητότητα 40%–41,1%</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>επαναιμορραγία 41,8%.</span></div>"
     ]
    ],
    "risk": [
     "lo",
     "mid",
     "hi"
    ],
    "tableHtml": "<div class=\"tblock\"><div class=\"tcap\">Πίνακας 2. Κατηγοριοποίηση της συνολικής βαθμολογίας (πλήρης Rockall 0–11)</div><table class=\"\"><colgroup><col style=\"width:22%\"><col style=\"width:18%\"><col style=\"width:60%\"></colgroup><thead><tr><th>Κατηγορία</th><th>Βαθμολογία</th><th>Σημασία</th></tr></thead><tbody><tr class=\"lo\"><td>Χαμηλός κίνδυνος</td><td>≤ 3</td><td>Θνητότητα 0%–2,9%· ειδικά <b>0–1</b> (θνητότητα 0%) → άμεσο/πρώιμο εξιτήριο.</td></tr><tr class=\"mid\"><td>Μέτριος κίνδυνος</td><td>4–7</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Θνητότητα 5,3%–27,0%</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>επαναιμορραγία 14,1%–43,8%.</span></div></td></tr><tr class=\"hi\"><td>Υψηλός κίνδυνος</td><td>≥ 8</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Θνητότητα 40%–41,1%</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>επαναιμορραγία 41,8%.</span></div></td></tr></tbody></table></div>",
    "abbreviationsLegend": "Πίνακας 2. Κατηγοριοποίηση της συνολικής βαθμολογίας (πλήρης Rockall 0–11)"
   },
   {
    "type": "heading",
    "number": 4,
    "text": "Αλγόριθμος διαχείρισης"
   },
   {
    "type": "algorithm",
    "code": "AP03_DIAG_01",
    "image": "images/AP03_DIAG_01.png",
    "caption": "<b>Αλγόριθμος 1.</b> Διαχείριση της οξείας αιμορραγίας ανώτερου πεπτικού με βάση τον κλινικό και τον πλήρη Rockall.",
    "abbreviationsLegend": "Αλγόριθμος 1. Διαχείριση της οξείας αιμορραγίας ανώτερου πεπτικού με βάση τον κλινικό και τον πλήρη Rockall."
   },
   {
    "type": "heading",
    "number": 5,
    "text": "Πίνακας αποτελεσμάτων και κλινικού χειρισμού"
   },
   {
    "type": "paragraph",
    "html": "Τα ποσοστά προέρχονται από την κλασική επικύρωση του δείκτη (Rockall 1996), όπως αποδίδονται στο Textbook of Surgical Gastroenterology (Table 2) και στο Oxford Handbook of Gastroenterology (Table 6.5)."
   },
   {
    "type": "table",
    "code": "AP03_TAB_03",
    "image": "images/AP03_TAB_03.png",
    "title": "Πίνακας 3. Αποτελέσματα ανά βαθμολογία",
    "head": [
     "Rockall",
     "Συχνότητα",
     "Επαναιμορραγία",
     "Θνητότητα προ-ενδοσκοπικά",
     "Θνητότητα μετα-ενδοσκοπικά",
     "Επίπεδο κινδύνου και χειρισμός"
    ],
    "rows": [
     [
      "0",
      "4,9%",
      "4,9%",
      "0,2%",
      "0,0%",
      "Ελάχιστος κίνδυνος: εξωνοσοκομειακή διαχείριση (αν και GBS = 0) ή άμεσο εξιτήριο."
     ],
     [
      "1",
      "9,5%",
      "3,4%",
      "2,4%",
      "0,0%",
      "<div class=\"cl\"><b>Χαμηλός:</b></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>πρώιμο εξιτήριο μετά την EGD</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>αν δεν υπάρχουν άλλες ιατρικές ενδείξεις</span></div>"
     ],
     [
      "2",
      "11,4%",
      "5,3%",
      "5,6%",
      "0,2%",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Χαμηλός: θνητότητα &lt; 1%</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ταχεία αποδέσμευση με PO PPI.</span></div>"
     ],
     [
      "3",
      "15,0%",
      "11,2%",
      "11,0%",
      "2,9%",
      "Όριο χαμηλού κινδύνου: νοσηλεία σε θάλαμο, εκρίζωση H. pylori, παρακολούθηση."
     ],
     [
      "4",
      "17,9%",
      "14,1%",
      "24,6%",
      "5,3%",
      "<div class=\"cl\"><b>Μέτριος:</b></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ενδονοσοκομειακή παρακολούθηση</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ετοιμότητα για 2η ενδοσκόπηση</span></div>"
     ],
     [
      "5",
      "15,3%",
      "24,1%",
      "39,6%",
      "10,8%",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Μέτριος: θνητότητα ~10% (Cameron, BOX 2)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>IV PPI × 72 h σε στίγματα υψηλού κινδύνου.</span></div>"
     ],
     [
      "6",
      "10,6%",
      "32,9%",
      "48,9%",
      "17,3%",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Μέτριος–υψηλός: ~1 στους 3 επαναιμορραγεί</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>στενή παρακολούθηση, διασταυρωμένο αίμα.</span></div>"
     ],
     [
      "7",
      "9,0%",
      "43,8%",
      "50,0%",
      "27,0%",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Υψηλός–μέτριος: σχεδόν 1 στους 2 επαναιμορραγεί</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ΜΑΦ.</span></div>"
     ],
     [
      "≥ 8",
      "6,4%",
      "41,8%",
      "—",
      "40,0%–41,1%",
      "Υψηλός: ΜΕΘ, έγκαιρη χειρουργική εκτίμηση (η μετεγχειρητική θνητότητα φτάνει ~40%–75% σε &gt; 80 έτη με πολλαπλές ανεπάρκειες)."
     ]
    ],
    "risk": [
     "lo",
     "lo",
     "lo",
     "lo",
     "mid",
     "mid",
     "mid",
     "mid",
     "hi"
    ],
    "tableHtml": "<div class=\"tblock\"><div class=\"tcap\">Πίνακας 3. Αποτελέσματα ανά βαθμολογία</div><table class=\"\"><colgroup><col style=\"width:9%\"><col style=\"width:11%\"><col style=\"width:13%\"><col style=\"width:14%\"><col style=\"width:14%\"><col style=\"width:39%\"></colgroup><thead><tr><th>Rockall</th><th>Συχνότητα</th><th>Επαναιμορραγία</th><th>Θνητότητα προ-ενδοσκοπικά</th><th>Θνητότητα μετα-ενδοσκοπικά</th><th>Επίπεδο κινδύνου και χειρισμός</th></tr></thead><tbody><tr class=\"lo\"><td>0</td><td>4,9%</td><td>4,9%</td><td>0,2%</td><td>0,0%</td><td>Ελάχιστος κίνδυνος: εξωνοσοκομειακή διαχείριση (αν και GBS = 0) ή άμεσο εξιτήριο.</td></tr><tr class=\"lo\"><td>1</td><td>9,5%</td><td>3,4%</td><td>2,4%</td><td>0,0%</td><td><div class=\"cl\"><b>Χαμηλός:</b></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>πρώιμο εξιτήριο μετά την EGD</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>αν δεν υπάρχουν άλλες ιατρικές ενδείξεις</span></div></td></tr><tr class=\"lo\"><td>2</td><td>11,4%</td><td>5,3%</td><td>5,6%</td><td>0,2%</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Χαμηλός: θνητότητα &lt; 1%</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ταχεία αποδέσμευση με PO PPI.</span></div></td></tr><tr class=\"lo\"><td>3</td><td>15,0%</td><td>11,2%</td><td>11,0%</td><td>2,9%</td><td>Όριο χαμηλού κινδύνου: νοσηλεία σε θάλαμο, εκρίζωση H. pylori, παρακολούθηση.</td></tr><tr class=\"mid\"><td>4</td><td>17,9%</td><td>14,1%</td><td>24,6%</td><td>5,3%</td><td><div class=\"cl\"><b>Μέτριος:</b></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ενδονοσοκομειακή παρακολούθηση</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ετοιμότητα για 2η ενδοσκόπηση</span></div></td></tr><tr class=\"mid\"><td>5</td><td>15,3%</td><td>24,1%</td><td>39,6%</td><td>10,8%</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Μέτριος: θνητότητα ~10% (Cameron, BOX 2)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>IV PPI × 72 h σε στίγματα υψηλού κινδύνου.</span></div></td></tr><tr class=\"mid\"><td>6</td><td>10,6%</td><td>32,9%</td><td>48,9%</td><td>17,3%</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Μέτριος–υψηλός: ~1 στους 3 επαναιμορραγεί</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>στενή παρακολούθηση, διασταυρωμένο αίμα.</span></div></td></tr><tr class=\"mid\"><td>7</td><td>9,0%</td><td>43,8%</td><td>50,0%</td><td>27,0%</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Υψηλός–μέτριος: σχεδόν 1 στους 2 επαναιμορραγεί</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ΜΑΦ.</span></div></td></tr><tr class=\"hi\"><td>≥ 8</td><td>6,4%</td><td>41,8%</td><td>—</td><td>40,0%–41,1%</td><td>Υψηλός: ΜΕΘ, έγκαιρη χειρουργική εκτίμηση (η μετεγχειρητική θνητότητα φτάνει ~40%–75% σε &gt; 80 έτη με πολλαπλές ανεπάρκειες).</td></tr></tbody></table><div class=\"abl\"><b>Συντομογραφίες:</b> <b>EGD:</b> οισοφαγογαστροδωδεκαδακτυλοσκόπηση (esophagogastroduodenoscopy) · <b>GBS:</b> δείκτης Glasgow-Blatchford (Glasgow-Blatchford score) · <b>H. pylori:</b> ελικοβακτηρίδιο του πυλωρού (Helicobacter pylori) · <b>IV:</b> ενδοφλέβια (intravenous) · <b>PO:</b> από του στόματος · <b>PPI:</b> αναστολείς της αντλίας πρωτονίων (proton pump inhibitors) · <b>ΜΑΦ:</b> μονάδα αυξημένης φροντίδας · <b>ΜΕΘ:</b> Μονάδα Εντατικής Θεραπείας</div></div>",
    "abbreviationsLegend": "Πίνακας 3. Αποτελέσματα ανά βαθμολογία"
   },
   {
    "type": "chart",
    "code": "AP03_CHART_01",
    "image": "images/AP03_CHART_01.png",
    "caption": "<b>Γράφημα 1.</b> Επαναιμορραγία και θνητότητα μετά την ενδοσκόπηση ανά βαθμολογία του πλήρους Rockall (Rockall και συν., 1996).",
    "abbreviationsLegend": "Γράφημα 1. Επαναιμορραγία και θνητότητα μετά την ενδοσκόπηση ανά βαθμολογία του πλήρους Rockall (Rockall και συν., 1996)."
   },
   {
    "type": "heading",
    "number": 6,
    "text": "Σχολιασμός αποτελεσμάτων και χειρισμός του ασθενούς"
   },
   {
    "type": "paragraph",
    "html": "<b>Τι προβλέπει καλύτερα (θνητότητα ή επαναιμορραγία).</b> Ο Rockall είναι το καλύτερα επικυρωμένο εργαλείο για τη θνητότητα μετά την ενδοσκόπηση, η οποία αυξάνεται εκθετικά από 0% (σκορ 0–1) σε 41,1% (σκορ ≥ 8). Είναι λιγότερο ισχυρός στην πρόβλεψη της επαναιμορραγίας: εκεί υπερέχει η ενδοσκοπική ταξινόμηση <b>Forrest</b>, ενώ στην αρχική προ-ενδοσκοπική διαλογή υπερέχει ο δείκτης <b>Glasgow-Blatchford (GBS)</b>."
   },
   {
    "type": "paragraph",
    "html": "<b>Η παγίδα της ηλικίας στον προ-ενδοσκοπικό Rockall.</b> Επειδή η ηλικία 60–79 ετών δίνει αυτόματα 1 βαθμό, κάθε ασθενής άνω των 60 έχει εκ προοιμίου κλινικό Rockall ≥ 1. Συνιστάται η εισαγωγή για ασφάλεια· αν όμως η ενδοσκόπηση δείξει βλάβη χαμηλού κινδύνου (Mallory–Weiss, έλκος με καθαρή βάση) σε αιμοδυναμικά σταθερό ασθενή χωρίς συννοσηρότητες, δεν κρατείται αδικαιολόγητα — μπορεί να εξέλθει πρώιμα.<br>Αντίστροφα, δεν γινόμαστε «σκλάβοι» των σκορ (Oxford, Box 6.3): ένας 80χρονος με πνευμονία και αμφίβολο έμετο «δίκην κατακαθιού καφέ» συγκεντρώνει υψηλό σκορ λόγω ηλικίας και συννοσηρότητας, χωρίς να ωφελείται από επικίνδυνη επείγουσα νυχτερινή ενδοσκόπηση."
   },
   {
    "type": "paragraph",
    "html": "<div><b>Επίδραση στη χειρουργική απόφαση.</b> Στο Cameron, ένας ηλικιωμένος με αιμορραγούν δωδεκαδακτυλικό έλκος, υπόταση (+2), COPD (χρόνια αποφρακτική πνευμονοπάθεια, chronic obstructive pulmonary disease · +2) και ορατό αγγείο στην EGD (+2) έχει ήδη προβλεπόμενη θνητότητα 40%. Αυτό σημαίνει δύο συμπληρωματικά πράγματα:</div><ul><li>εξαντλούμε την ενδοσκοπική αιμόσταση (1η και 2η προσπάθεια, επιτυχία ~75%) και τον αγγειογραφικό εμβολισμό (επιτυχία 60%–80%)·</li><li>δεν καθυστερούμε το χειρουργείο σε ασθενή &gt; 60–65 ετών όταν υποτροπιάζει μετά την ενδοσκόπηση ή χρειάζεται &gt; 6 μονάδες αίματος, γιατί οι ηλικιωμένοι ανέχονται πολύ άσχημα τα επαναλαμβανόμενα επεισόδια υπότασης.</li></ul>"
   },
   {
    "type": "heading",
    "number": 7,
    "text": "Πώς συνδυάζεται ο Rockall με τα άλλα συστήματα (GBS, AIMS65, Forrest)"
   },
   {
    "type": "paragraph",
    "html": "Κανένα σύστημα δεν επαρκεί μόνο του, γιατί το καθένα μετρά διαφορετική φάση και διαφορετικό τελικό σημείο. Ο συνδυασμός τους ακολουθεί χρονική αλληλουχία 3 σταδίων."
   },
   {
    "type": "subheading",
    "text": "Α. Στάδιο 1 — ΤΕΠ, προ-ενδοσκοπικά: GBS + AIMS65 + κλινικός Rockall"
   },
   {
    "type": "paragraph",
    "html": "<div><b>Ο GBS καθορίζει ΠΟΙΟΣ μπαίνει και ΠΟΤΕ ενδοσκοπείται.</b> Είναι πολύ πιο ευαίσθητος (99%–100%) από τον προ-ενδοσκοπικό Rockall στην αναγνώριση ασθενών που θα χρειαστούν μετάγγιση, ενδοσκοπική θεραπεία ή χειρουργείο.</div><ul><li>GBS = 0 (μαζί με κλινικό Rockall = 0) → ασφαλής εξωνοσοκομειακή διαχείριση.</li><li>GBS ≥ 4–6 → ανάγκη για επείγουσα ενδοσκόπηση (πιθανότητα παρέμβασης ≥ 50%).</li></ul>"
   },
   {
    "type": "paragraph",
    "html": "<b>Ο AIMS65 (δείκτης AIMS65, Albumin, INR, Mental status, Systolic BP, age ≥ 65) και ο κλινικός Rockall καθορίζουν ΠΟΥ νοσηλεύεται (θάλαμος ή ΜΕΘ).</b> Ο AIMS65 (λευκωματίνη, INR [διεθνής κανονικοποιημένη σχέση, international normalized ratio], διαταραχή συνείδησης) και ο κλινικός Rockall (ηλικία ≥ 80, βαριές οργανικές ανεπάρκειες) εκτιμούν καλύτερα τον κίνδυνο θανάτου προ-ενδοσκοπικά — ιδίως όταν συνυπάρχει ηπατική νόσος ή κίρρωση."
   },
   {
    "type": "subheading",
    "text": "Β. Στάδιο 2 — κατά την ενδοσκόπηση: η Forrest τροφοδοτεί τον πλήρη Rockall"
   },
   {
    "type": "paragraph",
    "html": "<div>Η ταξινόμηση Forrest είναι στην πράξη η 5η παράμετρος (μείζονα στίγματα) του πλήρους Rockall:</div><ul><li><b>Forrest Ia, Ib, IIa ή IIb</b> → +2 βαθμοί και υποχρεωτικά συνδυαστική ενδοσκοπική αιμόσταση + IV (ενδοφλέβια, intravenous) PPI (αναστολείς της αντλίας πρωτονίων, proton pump inhibitors) × 72 ώρες.</li><li><b>Forrest IIc ή III</b> → 0 βαθμοί και καμία ενδοσκοπική θεραπεία.</li></ul>"
   },
   {
    "type": "subheading",
    "text": "Γ. Στάδιο 3 — μετά την ενδοσκόπηση: πλήρης Rockall + Forrest"
   },
   {
    "type": "paragraph",
    "html": "<b>Για πρώιμο εξιτήριο</b> χρειάζεται χαμηλή βαθμολογία και στα δύο: πλήρης Rockall 0–1 (θνητότητα 0%) <b>και</b> Forrest IIc/III (ή ρήξη Mallory–Weiss χωρίς στίγματα), με σταθερή αιμοσφαιρίνη και ζωτικά σημεία."
   },
   {
    "type": "paragraph",
    "html": "<b>Για πρόβλεψη υποτροπής και χειρουργική ετοιμότητα</b>, ο συνδυασμός υψηλού Rockall (≥ 6–8) με Forrest I–IIa — και έλκους &gt; 2 cm στο οπίσθιο τοίχωμα του δωδεκαδακτύλου ή στο έλασσον τόξο — είναι ο ισχυρότερος προγνωστικός δείκτης αποτυχίας της ενδοσκοπικής θεραπείας: νοσηλεία ≥ 72 ωρών σε ΜΕΘ/ΜΑΦ (μονάδα αυξημένης φροντίδας) και έγκαιρη χειρουργική ετοιμότητα."
   },
   {
    "type": "redFlags",
    "title": "Red flags — σημεία κινδύνου",
    "html": "<ul><li><b>Πλήρης Rockall ≥ 8</b> → θνητότητα ~41%: ΜΕΘ και ειδοποίηση χειρουργικής ομάδας.</li><li><b>ΣΑΠ &lt; 100 mmHg</b> ή <b>ενεργός αιματέμεση</b> → EGD σε &lt; 12 h.</li><li><b>Forrest Ia–IIb</b> (αίμα, θρόμβος, ορατό/σφύζον αγγείο) → αιμόσταση + IV PPI × 72 h.</li><li><b>Έλκος &gt; 2 cm</b> στο οπίσθιο δωδεκαδάκτυλο ή στο έλασσον τόξο → υψηλός κίνδυνος αποτυχίας της ενδοσκόπησης.</li><li><b>Επαναιμορραγία ή &gt; 6 μονάδες αίματος σε ηλικιωμένο</b> → χωρίς καθυστέρηση χειρουργείο.</li></ul>"
   },
   {
    "type": "keyPoints",
    "title": "Κλινικά σημεία-κλειδιά",
    "html": "<ul><li><b>GBS = ποιος/πότε · AIMS65 + κλινικός Rockall = πού · Forrest = τι θεραπεία · πλήρης Rockall = πρόγνωση/εξιτήριο.</b></li><li>Rockall <b>0–1</b> + Forrest <b>IIc/III</b> → πρώιμο εξιτήριο.</li><li>Ο Rockall προβλέπει <b>θνητότητα</b> καλύτερα από την επαναιμορραγία.</li></ul>"
   }
  ],
  "verification": [
   {
    "type": "ok",
    "text": "Μεταβλητές, βαθμοί και όρια κατηγοριών: σύμφωνα με Rockall και συν., Gut 1996, και Textbook of Surgical Gastroenterology (Table 4)."
   },
   {
    "type": "ok",
    "text": "Ποσοστά επαναιμορραγίας και θνητότητας ανά βαθμολογία: σύμφωνα με τη μελέτη επικύρωσης (Rockall 1996)."
   },
   {
    "type": "fix",
    "text": "Το κείμενο έδινε όριο μετάγγισης «Hb (αιμοσφαιρίνη) &lt; 9 g/dL σε καρδιοπάθεια»· οι οδηγίες ESGE (Ευρωπαϊκή Εταιρεία Γαστρεντερικής Ενδοσκόπησης, European Society of Gastrointestinal Endoscopy) 2021 προτείνουν μετάγγιση σε Hb ≤ 8 g/dL σε καρδιαγγειακή νόσο (στόχος ≥ 10 g/dL). Διορθώθηκε στον αλγόριθμο."
   },
   {
    "type": "note",
    "text": "Η στήλη «Συχνότητα» του Πίνακα 3 αποδίδεται όπως στην πηγή· δεν επαληθεύτηκε ανεξάρτητα."
   },
   {
    "type": "note",
    "text": "Αφαιρέθηκαν από το κείμενο του NotebookLM οι κενές γραμμές-παραπομπές («.») και η τελική ερώτηση «Θέλεις να προχωρήσουμε…»."
   }
  ],
  "abbreviations": [
   {
    "abbr": "AIMS65",
    "full": "δείκτης AIMS65 (Albumin, INR, Mental status, Systolic BP, age ≥ 65)"
   },
   {
    "abbr": "BP",
    "full": "αρτηριακή πίεση"
   },
   {
    "abbr": "BUN",
    "full": "άζωτο ουρίας αίματος (blood urea nitrogen)"
   },
   {
    "abbr": "COPD",
    "full": "χρόνια αποφρακτική πνευμονοπάθεια (chronic obstructive pulmonary disease)"
   },
   {
    "abbr": "EGD",
    "full": "οισοφαγογαστροδωδεκαδακτυλοσκόπηση (esophagogastroduodenoscopy)"
   },
   {
    "abbr": "ESGE",
    "full": "Ευρωπαϊκή Εταιρεία Γαστρεντερικής Ενδοσκόπησης (European Society of Gastrointestinal Endoscopy)"
   },
   {
    "abbr": "GBS",
    "full": "δείκτης Glasgow-Blatchford (Glasgow-Blatchford score)"
   },
   {
    "abbr": "GEJ",
    "full": "γαστροοισοφαγική συμβολή (gastroesophageal junction)"
   },
   {
    "abbr": "GI",
    "full": "γαστρεντερικός (gastrointestinal)"
   },
   {
    "abbr": "H. pylori",
    "full": "ελικοβακτηρίδιο του πυλωρού (Helicobacter pylori)"
   },
   {
    "abbr": "Hb",
    "full": "αιμοσφαιρίνη"
   },
   {
    "abbr": "INR",
    "full": "διεθνής κανονικοποιημένη σχέση (international normalized ratio)"
   },
   {
    "abbr": "IV",
    "full": "ενδοφλέβια (intravenous)"
   },
   {
    "abbr": "OR",
    "full": "λόγος πιθανοτήτων (odds ratio)"
   },
   {
    "abbr": "PO",
    "full": "από του στόματος"
   },
   {
    "abbr": "PPI",
    "full": "αναστολείς της αντλίας πρωτονίων (proton pump inhibitors)"
   },
   {
    "abbr": "RCSI",
    "full": "Βασιλικό Κολέγιο Χειρουργών της Ιρλανδίας (Royal College of Surgeons in Ireland)"
   },
   {
    "abbr": "SRH",
    "full": "στίγματα πρόσφατης αιμορραγίας (stigmata of recent haemorrhage)"
   },
   {
    "abbr": "TAE",
    "full": "διαρτηριακός εμβολισμός (transcatheter arterial embolisation)"
   },
   {
    "abbr": "UGIB",
    "full": "αιμορραγία ανώτερου πεπτικού (upper gastrointestinal bleeding)"
   },
   {
    "abbr": "ΜΑΦ",
    "full": "μονάδα αυξημένης φροντίδας"
   },
   {
    "abbr": "ΜΕΘ",
    "full": "Μονάδα Εντατικής Θεραπείας"
   },
   {
    "abbr": "ΜΣΑΦ",
    "full": "μη στεροειδή αντιφλεγμονώδη φάρμακα"
   },
   {
    "abbr": "ΣΑΠ",
    "full": "συστολική αρτηριακή πίεση"
   },
   {
    "abbr": "ΤΕΠ",
    "full": "Τμήμα Επειγόντων Περιστατικών"
   }
  ],
  "sources": [
   "Rockall TA, Logan RF, Devlin HB, Northfield TC. Risk assessment after acute upper gastrointestinal haemorrhage. Gut 1996;38:316–21.",
   "Blatchford O, Murray WR, Blatchford M. A risk score to predict need for treatment for upper-gastrointestinal haemorrhage. Lancet 2000;356:1318–21.",
   "Saltzman JR, et al. A simple risk score accurately predicts in-hospital mortality, length of stay, and cost in acute upper GI bleeding (AIMS65). Gastrointest Endosc 2011;74:1215–24.",
   "Gralnek IM, et al. Endoscopic diagnosis and management of nonvariceal upper gastrointestinal hemorrhage (NVUGIH): ESGE Guideline – Update 2021. Endoscopy 2021;53:300–32.",
   "Cameron JL, Cameron AM. Current Surgical Therapy, 14η έκδ. Elsevier 2023 — Upper gastrointestinal bleeding.",
   "Textbook of Surgical Gastroenterology. Jaypee 2016 — Bleeding peptic ulcer.",
   "Ralston SH, et al. Davidson’s Principles and Practice of Medicine, 22η έκδ. Elsevier 2014, κεφ. 22.",
   "Huether SE, McCance KL. Understanding Pathophysiology, 5η έκδ. Elsevier 2012, κεφ. 34."
  ],
  "pdf": "AP03_Rockall_Risk_Score.pdf"
 },
 {
  "id": "AP04",
  "order": 4,
  "kicker": "Πεπτικό · Αιμορραγία ανώτερου πεπτικού · Διαστρωμάτωση κινδύνου · Σύστημα 04",
  "title": "Δείκτης Glasgow-Blatchford (GBS)",
  "subtitle": "Προ-ενδοσκοπική κλίμακα (0–23) για την πρόβλεψη της ανάγκης παρέμβασης στην οξεία αιμορραγία ανώτερου πεπτικού: ποιος νοσηλεύεται και πόσο επείγουσα είναι η ενδοσκόπηση",
  "tags": [
   "Αιμορραγία ανώτερου πεπτικού",
   "UGIB",
   "GBS",
   "Διαλογή",
   "Rockall",
   "AIMS65"
  ],
  "summary": "<ul><li><b>Τι κάνει:</b> στο ΤΕΠ (Τμήμα Επειγόντων Περιστατικών), πριν από την ενδοσκόπηση, αποφασίζει <b>ποιος νοσηλεύεται</b> και <b>πόσο επείγει</b> η EGD (οισοφαγογαστροδωδεκαδακτυλοσκόπηση, esophagogastroduodenoscopy).</li><li><b>8 μεταβλητές (0–23):</b> ουρία · Hb (αιμοσφαιρίνη) κατά φύλο · ΣΑΠ (συστολική αρτηριακή πίεση) · σφύξεις · μέλαινα · συγκοπή · ηπατική νόσος · καρδιακή ανεπάρκεια.</li><li><b>GBS (δείκτης Glasgow-Blatchford, Glasgow-Blatchford score) 0 (≤ 1)</b> → σπίτι (&lt; 1% ανάγκη παρέμβασης).</li><li><b>GBS 1–3</b> → εισαγωγή, EGD &lt; 24 h.</li><li><b>GBS ≥ 4</b> → επείγουσα EGD και ειδοποίηση χειρουργού· <b>≥ 6</b> → ≥ 50% χρειάζονται αιμόσταση.</li><li><b>Γιατί σκόπιμα «αυστηρός»:</b> ευαισθησία 99%–100% — στο ΤΕΠ δεν επιτρέπεται να χαθεί σοβαρή αιμορραγία.</li></ul>",
  "intro": [
   {
    "title": "(α) Ανάγκη που εξυπηρετεί",
    "html": "<div>Στην οξεία αιμορραγία του ανώτερου πεπτικού (UGIB [αιμορραγία ανώτερου πεπτικού, upper gastrointestinal bleeding], εγγύς του συνδέσμου του Treitz):</div><ul><li>το <b>75%–80%</b> των μη κιρσικών επεισοδίων υποχωρεί αυτόματα με βασική συντηρητική αγωγή·</li><li>ένα κρίσιμο <b>20%–25%</b> συνεχίζει να αιμορραγεί ή επαναιμορραγεί και χρειάζεται επείγουσα παρέμβαση: μετάγγιση, ενδοσκοπική αιμόσταση, αγγειογραφικό εμβολισμό ή χειρουργείο.</li></ul><div>Πριν από τον GBS (Blatchford και συν., Lancet 2000), τα προγνωστικά συστήματα — όπως ο πλήρης Rockall — στηρίζονταν σε ενδοσκοπικά ευρήματα και προέβλεπαν κυρίως τη θνητότητα. Έμενε έτσι κενό στην <b>αρχική διαλογή (triage)</b> στο Τμήμα Επειγόντων Περιστατικών (ΤΕΠ).</div><div>Ο GBS καλύπτει αυτό το κενό: εντοπίζει <b>πριν από την ενδοσκόπηση</b>, με μέγιστη ευαισθησία, ποιοι χρειάζονται νοσηλεία και επείγουσα παρέμβαση και ποιοι έχουν ελάχιστο κίνδυνο και αντιμετωπίζονται με ασφάλεια εξωνοσοκομειακά.</div>"
   },
   {
    "title": "(β) Πότε εφαρμόζεται",
    "html": "<div>Αμέσως κατά την προσέλευση, παρά την κλίνη και <b>αυστηρά προ-ενδοσκοπικά</b>, σε κάθε ασθενή με κλινική υποψία UGIB: αιματέμεση, έμετο «δίκην κατακαθιού καφέ», μέλαινα ή αιματοχεσία με υποψία ανώτερης εστίας.</div><div>Είναι το εργαλείο αναφοράς για δύο άμεσες αποφάσεις πριν από την ανώτερη ενδοσκόπηση (EGD):</div><ul><li><b>εισαγωγή ή εξωνοσοκομειακή διερεύνηση</b>·</li><li><b>χρονισμός της ενδοσκόπησης</b> (τακτική εντός ωραρίου μέσα σε 24 ώρες ή επείγουσα εκτός ωραρίου) και πρώιμη ειδοποίηση της χειρουργικής ομάδας.</li></ul>"
   },
   {
    "title": "(γ) Πώς λειτουργεί",
    "html": "<div>Αμιγώς προ-ενδοσκοπική αθροιστική κλίμακα <b>0–23 βαθμών</b> με <b>8 παραμέτρους</b>:</div><ul><li><b>Δύο εργαστηριακές:</b> ουρία αίματος (0–6 βαθμοί) και αιμοσφαιρίνη (Hb), με διαφορετικά όρια σε άνδρες και γυναίκες (0–6 βαθμοί).</li><li><b>Δύο αιμοδυναμικές:</b> συστολική αρτηριακή πίεση (ΣΑΠ, 0–3 βαθμοί) και καρδιακή συχνότητα (≥ 100/min = 1 βαθμός).</li><li><b>Τέσσερις κλινικές/ιστορικού:</b> μέλαινα (1), συγκοπή κατά την προσέλευση (2), ηπατική νόσος (2), καρδιακή ανεπάρκεια (2).</li></ul><div>Σε αντίθεση με τον Rockall, <b>δεν περιλαμβάνει ηλικία ούτε ενδοσκοπικά ευρήματα</b>. Ερμηνεία:</div><ul><li><b>0</b> (σε ορισμένα πρωτόκολλα ≤ 1): εξαιρετικά χαμηλός κίνδυνος, &lt; 1% πιθανότητα ανάγκης παρέμβασης.</li><li><b>≥ 4:</b> υψηλός κίνδυνος, ανάγκη για επείγουσα ενδοσκόπηση.</li><li><b>≥ 6:</b> πιθανότητα <b>≥ 50%</b> να χρειαστεί ενδοσκοπική αιμοστατική θεραπεία.</li></ul>"
   },
   {
    "title": "(δ) Παθοφυσιολογικοί παράγοντες που εξετάζει",
    "html": "<div>Οι παράμετροι αντανακλούν τη βιολογική βαρύτητα της απώλειας αίματος και την αντοχή του κυκλοφορικού, πριν φανεί η εστία στην ενδοσκόπηση.</div><ul><li><b>Ουρία — πέψη του αίματος και προνεφρική αζωθαιμία:</b> το αίμα στον αυλό του ανώτερου πεπτικού διασπάται από τα πεπτικά ένζυμα και τα βακτήρια· οι πρωτεΐνες του απορροφώνται και μεταβολίζονται στο ήπαρ σε ουρία. Ταυτόχρονα η υποογκαιμία μειώνει την αιμάτωση των νεφρών και προκαλεί προνεφρική αζωθαιμία. Το αποτέλεσμα είναι αυξημένη ουρία με φυσιολογική κρεατινίνη (↑ λόγος ουρίας/κρεατινίνης), πρώιμος δείκτης σοβαρής αιμορραγίας — γι’ αυτό η ουρία παίρνει έως 6 βαθμούς.<div class=\"chain\"><b>Αίμα στον αυλό → πέψη πρωτεϊνών → ↑ ουρία · υποογκαιμία → προνεφρική αζωθαιμία → ↑ ουρία</b></div></li><li><b>Αιμοσφαιρίνη κατά φύλο — έλλειμμα ερυθροκυτταρικής μάζας:</b> Hb &lt; 100 g/L δίνει 6 βαθμούς· τα όρια λαμβάνουν υπόψη τη φυσιολογικά χαμηλότερη Hb στις γυναίκες (&gt; 120 g/L) από τους άνδρες (&gt; 130 g/L). Επειδή στην υπεροξεία αιμορραγία η Hb μένει αρχικά φυσιολογική μέχρι να γίνει αιμοαραίωση, ο GBS δεν στηρίζεται μόνο σε αυτήν.</li><li><b>ΣΑΠ, σφύξεις, συγκοπή — οξεία αιμοδυναμική αστάθεια:</b> η απώλεια όγκου ρίχνει τη συστολική πίεση (&lt; 110 mmHg) και ο οργανισμός απαντά με αντιρροπιστική ταχυκαρδία (≥ 100/min). Όταν η μείωση του όγκου είναι απότομη, ο εγκέφαλος υποαρδεύεται παροδικά και ο ασθενής παθαίνει συγκοπή. Αυτά τα σημεία ανιχνεύουν την απειλητική αιμορραγία πριν πέσει η Hb.<div class=\"chain\"><b>Απώλεια όγκου → ↓ ΣΑΠ → ταχυκαρδία → (απότομη απώλεια) εγκεφαλική υποάρδευση → συγκοπή</b></div></li><li><b>Ηπατική νόσος και καρδιακή ανεπάρκεια — ευάλωτα όργανα:</b> η ηπατική νόσος σημαίνει κίνδυνο κιρσικής αιμορραγίας (θνητότητα 25%–50% στο πρώτο επεισόδιο), διαταραχή της πήξης και ευπάθεια σε εγκεφαλοπάθεια και σήψη. Η καρδιακή ανεπάρκεια περιορίζει την καρδιακή εφεδρεία → μυοκαρδιακή ισχαιμία και οξεία απορρύθμιση κατά την αναζωογόνηση.</li></ul>"
   }
  ],
  "blocks": [
   {
    "type": "heading",
    "number": 2,
    "text": "Ενσωματωμένες εικόνες βιβλιογραφίας και αναλυτική επεξήγηση"
   },
   {
    "type": "photo",
    "code": "AP04_IMG_01"
   },
   {
    "type": "photo",
    "code": "AP04_IMG_02"
   },
   {
    "type": "photo",
    "code": "AP04_IMG_03"
   },
   {
    "type": "photo",
    "code": "AP04_IMG_04"
   },
   {
    "type": "photo",
    "code": "AP04_IMG_05"
   },
   {
    "type": "photo",
    "code": "AP04_IMG_06"
   },
   {
    "type": "photo",
    "code": "AP04_IMG_07"
   },
   {
    "type": "photo",
    "code": "AP04_IMG_08"
   },
   {
    "type": "heading",
    "number": 3,
    "text": "Αναλυτικός πίνακας βαθμολόγησης Glasgow-Blatchford (GBS)"
   },
   {
    "type": "paragraph",
    "html": "Σύμφωνα με Oxford Handbook of Gastroenterology (Table 6.3), Oxford Handbook of Acute Medicine (Table 3.2· Blatchford και συν., Lancet 2000) και Davidson’s (Box 22.16). Μέγιστη βαθμολογία <b>23</b> = 6 (ουρία) + 6 (Hb) + 3 (ΣΑΠ) + 1 (σφύξεις) + 1 (μέλαινα) + 2 (συγκοπή) + 2 (ηπατική νόσος) + 2 (καρδιακή ανεπάρκεια). Ο Πίνακας 1 μένει χωρίς χρώμα, γιατί κάθε γραμμή του είναι κλίμακα βαθμών· τα χρώματα κινδύνου είναι στον Πίνακα 2."
   },
   {
    "type": "table",
    "code": "AP04_TAB_01",
    "image": "images/AP04_TAB_01.png",
    "title": "Πίνακας 1. Βαθμολόγηση του δείκτη Glasgow-Blatchford",
    "head": [
     "Παράμετρος",
     "Τιμή (μονάδες SI)",
     "Ισοδύναμη τιμή (μονάδες ΗΠΑ)",
     "Βαθμοί",
     "Σημειώσεις"
    ],
    "rows": [
     [
      "Ουρία αίματος",
      "&lt; 6,5 mmol/L",
      "BUN &lt; 18,2 mg/dL",
      "0",
      "Προνεφρική αζωθαιμία + πέψη του αίματος στον αυλό."
     ],
     [
      "",
      "6,5 – &lt; 8,0 mmol/L",
      "18,2 – 22,3 mg/dL",
      "2",
      "Δεν υπάρχει βαθμός 1: το 6,5–8 δίνει απευθείας 2."
     ],
     [
      "",
      "8,0 – &lt; 10,0 mmol/L",
      "22,4 – 28,0 mg/dL",
      "3",
      ""
     ],
     [
      "",
      "10,0 – &lt; 25,0 mmol/L",
      "28,0 – 70,0 mg/dL",
      "4",
      ""
     ],
     [
      "",
      "≥ 25,0 mmol/L",
      "&gt; 70,0 mg/dL",
      "6",
      "Μέγιστη επιβάρυνση."
     ],
     [
      "Αιμοσφαιρίνη — άνδρες",
      "≥ 130 g/L",
      "≥ 13,0 g/dL",
      "0",
      "Στην οξεία αιμορραγία μπορεί αρχικά να είναι φυσιολογική (πριν από την αιμοαραίωση)."
     ],
     [
      "",
      "120 – &lt; 130 g/L",
      "12,0 – 12,9 g/dL",
      "1",
      ""
     ],
     [
      "",
      "100 – &lt; 120 g/L",
      "10,0 – 11,9 g/dL",
      "3",
      ""
     ],
     [
      "",
      "&lt; 100 g/L",
      "&lt; 10,0 g/dL",
      "6",
      ""
     ],
     [
      "Αιμοσφαιρίνη — γυναίκες",
      "≥ 120 g/L",
      "≥ 12,0 g/dL",
      "0",
      ""
     ],
     [
      "",
      "100 – &lt; 120 g/L",
      "10,0 – 11,9 g/dL",
      "1",
      "Οι γυναίκες παίρνουν 1 βαθμό στο 100–119 g/L (οι άνδρες 3)."
     ],
     [
      "",
      "&lt; 100 g/L",
      "&lt; 10,0 g/dL",
      "6",
      ""
     ],
     [
      "Συστολική ΑΠ (ΣΑΠ)",
      "≥ 110 mmHg",
      "≥ 110 mmHg",
      "0",
      ""
     ],
     [
      "",
      "100–109 mmHg",
      "100–109 mmHg",
      "1",
      "Πιο ευαίσθητο όριο από το &lt; 100 mmHg του Rockall."
     ],
     [
      "",
      "90–99 mmHg",
      "90–99 mmHg",
      "2",
      ""
     ],
     [
      "",
      "&lt; 90 mmHg",
      "&lt; 90 mmHg",
      "3",
      "Βαριά υπόταση / καταπληξία."
     ],
     [
      "Καρδιακή συχνότητα",
      "≥ 100/min",
      "≥ 100/min",
      "1",
      "&lt; 100/min = 0."
     ],
     [
      "Μέλαινα",
      "Παρούσα",
      "—",
      "1",
      "Επιβεβαίωση με δακτυλική εξέταση (αποκλεισμός ψευδομέλαινας από σίδηρο)."
     ],
     [
      "Συγκοπή",
      "Παρούσα",
      "—",
      "2",
      "Δείκτης οξείας υποογκαιμίας / εγκεφαλικής υποάρδευσης."
     ],
     [
      "Ηπατική νόσος",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Γνωστή ηπατοπάθεια</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>κίρρωση ή στίγματα</span></div>",
      "—",
      "2",
      "Έμμεσος δείκτης κιρσών και πηξιοπάθειας."
     ],
     [
      "Καρδιακή ανεπάρκεια",
      "Γνωστή ή κλινική",
      "—",
      "2",
      "Περιορισμένη καρδιαγγειακή εφεδρεία."
     ]
    ],
    "risk": [
     null,
     null,
     null,
     null,
     null,
     null,
     null,
     null,
     null,
     null,
     null,
     null,
     null,
     null,
     null,
     null,
     null,
     null,
     null,
     null,
     null
    ],
    "tableHtml": "<div class=\"tblock\"><div class=\"tcap\">Πίνακας 1. Βαθμολόγηση του δείκτη Glasgow-Blatchford</div><table class=\"\"><colgroup><col style=\"width:20%\"><col style=\"width:20%\"><col style=\"width:20%\"><col style=\"width:9%\"><col style=\"width:31%\"></colgroup><thead><tr><th>Παράμετρος</th><th>Τιμή (μονάδες SI)</th><th>Ισοδύναμη τιμή (μονάδες ΗΠΑ)</th><th>Βαθμοί</th><th>Σημειώσεις</th></tr></thead><tbody><tr><td>Ουρία αίματος</td><td>&lt; 6,5 mmol/L</td><td>BUN &lt; 18,2 mg/dL</td><td>0</td><td>Προνεφρική αζωθαιμία + πέψη του αίματος στον αυλό.</td></tr><tr><td></td><td>6,5 – &lt; 8,0 mmol/L</td><td>18,2 – 22,3 mg/dL</td><td>2</td><td>Δεν υπάρχει βαθμός 1: το 6,5–8 δίνει απευθείας 2.</td></tr><tr><td></td><td>8,0 – &lt; 10,0 mmol/L</td><td>22,4 – 28,0 mg/dL</td><td>3</td><td></td></tr><tr><td></td><td>10,0 – &lt; 25,0 mmol/L</td><td>28,0 – 70,0 mg/dL</td><td>4</td><td></td></tr><tr><td></td><td>≥ 25,0 mmol/L</td><td>&gt; 70,0 mg/dL</td><td>6</td><td>Μέγιστη επιβάρυνση.</td></tr><tr><td>Αιμοσφαιρίνη — άνδρες</td><td>≥ 130 g/L</td><td>≥ 13,0 g/dL</td><td>0</td><td>Στην οξεία αιμορραγία μπορεί αρχικά να είναι φυσιολογική (πριν από την αιμοαραίωση).</td></tr><tr><td></td><td>120 – &lt; 130 g/L</td><td>12,0 – 12,9 g/dL</td><td>1</td><td></td></tr><tr><td></td><td>100 – &lt; 120 g/L</td><td>10,0 – 11,9 g/dL</td><td>3</td><td></td></tr><tr><td></td><td>&lt; 100 g/L</td><td>&lt; 10,0 g/dL</td><td>6</td><td></td></tr><tr><td>Αιμοσφαιρίνη — γυναίκες</td><td>≥ 120 g/L</td><td>≥ 12,0 g/dL</td><td>0</td><td></td></tr><tr><td></td><td>100 – &lt; 120 g/L</td><td>10,0 – 11,9 g/dL</td><td>1</td><td>Οι γυναίκες παίρνουν 1 βαθμό στο 100–119 g/L (οι άνδρες 3).</td></tr><tr><td></td><td>&lt; 100 g/L</td><td>&lt; 10,0 g/dL</td><td>6</td><td></td></tr><tr><td>Συστολική ΑΠ (ΣΑΠ)</td><td>≥ 110 mmHg</td><td>≥ 110 mmHg</td><td>0</td><td></td></tr><tr><td></td><td>100–109 mmHg</td><td>100–109 mmHg</td><td>1</td><td>Πιο ευαίσθητο όριο από το &lt; 100 mmHg του Rockall.</td></tr><tr><td></td><td>90–99 mmHg</td><td>90–99 mmHg</td><td>2</td><td></td></tr><tr><td></td><td>&lt; 90 mmHg</td><td>&lt; 90 mmHg</td><td>3</td><td>Βαριά υπόταση / καταπληξία.</td></tr><tr><td>Καρδιακή συχνότητα</td><td>≥ 100/min</td><td>≥ 100/min</td><td>1</td><td>&lt; 100/min = 0.</td></tr><tr><td>Μέλαινα</td><td>Παρούσα</td><td>—</td><td>1</td><td>Επιβεβαίωση με δακτυλική εξέταση (αποκλεισμός ψευδομέλαινας από σίδηρο).</td></tr><tr><td>Συγκοπή</td><td>Παρούσα</td><td>—</td><td>2</td><td>Δείκτης οξείας υποογκαιμίας / εγκεφαλικής υποάρδευσης.</td></tr><tr><td>Ηπατική νόσος</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Γνωστή ηπατοπάθεια</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>κίρρωση ή στίγματα</span></div></td><td>—</td><td>2</td><td>Έμμεσος δείκτης κιρσών και πηξιοπάθειας.</td></tr><tr><td>Καρδιακή ανεπάρκεια</td><td>Γνωστή ή κλινική</td><td>—</td><td>2</td><td>Περιορισμένη καρδιαγγειακή εφεδρεία.</td></tr></tbody></table><div class=\"abl\"><b>Συντομογραφίες:</b> <b>BUN:</b> άζωτο ουρίας αίματος (blood urea nitrogen) · <b>SI:</b> Διεθνές Σύστημα Μονάδων (Système International d’unités) · <b>ΑΠ:</b> αρτηριακή πίεση · <b>ΣΑΠ:</b> συστολική αρτηριακή πίεση</div></div>",
    "abbreviationsLegend": "Πίνακας 1. Βαθμολόγηση του δείκτη Glasgow-Blatchford"
   },
   {
    "type": "table",
    "code": "AP04_TAB_02",
    "image": "images/AP04_TAB_02.png",
    "title": "Πίνακας 2. Κατηγορίες κινδύνου",
    "head": [
     "Κατηγορία",
     "GBS",
     "Σημασία"
    ],
    "rows": [
     [
      "Πολύ χαμηλός κίνδυνος",
      "0 (≤ 1)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>&lt; 1% ανάγκη μετάγγισης</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ενδοσκοπικής αιμόστασης ή χειρουργείου → εξωνοσοκομειακή διαχείριση</span></div>"
     ],
     [
      "Χαμηλός–ενδιάμεσος",
      "1–3",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Μικρή αλλά μη μηδενική ανάγκη αιμόστασης → εισαγωγή</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>EGD εντός ωραρίου &lt; 24 h</span></div>"
     ],
     [
      "Υψηλός κίνδυνος",
      "≥ 4 (ιδίως ≥ 6)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Επείγουσα EGD και ειδοποίηση χειρουργού</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>στο ≥ 6, ≥ 50% πιθανότητα ενδοσκοπικής αιμόστασης.</span></div>"
     ]
    ],
    "risk": [
     "lo",
     "mid",
     "hi"
    ],
    "tableHtml": "<div class=\"tblock\"><div class=\"tcap\">Πίνακας 2. Κατηγορίες κινδύνου</div><table class=\"\"><colgroup><col style=\"width:24%\"><col style=\"width:14%\"><col style=\"width:62%\"></colgroup><thead><tr><th>Κατηγορία</th><th>GBS</th><th>Σημασία</th></tr></thead><tbody><tr class=\"lo\"><td>Πολύ χαμηλός κίνδυνος</td><td>0 (≤ 1)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>&lt; 1% ανάγκη μετάγγισης</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ενδοσκοπικής αιμόστασης ή χειρουργείου → εξωνοσοκομειακή διαχείριση</span></div></td></tr><tr class=\"mid\"><td>Χαμηλός–ενδιάμεσος</td><td>1–3</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Μικρή αλλά μη μηδενική ανάγκη αιμόστασης → εισαγωγή</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>EGD εντός ωραρίου &lt; 24 h</span></div></td></tr><tr class=\"hi\"><td>Υψηλός κίνδυνος</td><td>≥ 4 (ιδίως ≥ 6)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Επείγουσα EGD και ειδοποίηση χειρουργού</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>στο ≥ 6, ≥ 50% πιθανότητα ενδοσκοπικής αιμόστασης.</span></div></td></tr></tbody></table><div class=\"abl\"><b>Συντομογραφίες:</b> <b>EGD:</b> οισοφαγογαστροδωδεκαδακτυλοσκόπηση (esophagogastroduodenoscopy) · <b>GBS:</b> δείκτης Glasgow-Blatchford (Glasgow-Blatchford score)</div></div>",
    "abbreviationsLegend": "Πίνακας 2. Κατηγορίες κινδύνου"
   },
   {
    "type": "heading",
    "number": 4,
    "text": "Αλγόριθμος διαχείρισης βάσει GBS"
   },
   {
    "type": "algorithm",
    "code": "AP04_DIAG_01",
    "image": "images/AP04_DIAG_01.png",
    "caption": "<b>Αλγόριθμος 1.</b> Διαλογή στο ΤΕΠ με τον GBS: εξωνοσοκομειακή διαχείριση, εισαγωγή με προγραμματισμένη ενδοσκόπηση ή επείγουσα ενδοσκόπηση.",
    "abbreviationsLegend": "Αλγόριθμος 1. Διαλογή στο ΤΕΠ με τον GBS: εξωνοσοκομειακή διαχείριση, εισαγωγή με προγραμματισμένη ενδοσκόπηση ή επείγουσα ενδοσκόπηση."
   },
   {
    "type": "heading",
    "number": 5,
    "text": "Πίνακας αποτελεσμάτων και κλινικού χειρισμού"
   },
   {
    "type": "paragraph",
    "html": "Τα όρια και οι πιθανότητες προέρχονται από Cameron (BOX 2), Oxford Handbook of Gastroenterology και Davidson’s."
   },
   {
    "type": "table",
    "code": "AP04_TAB_03",
    "image": "images/AP04_TAB_03.png",
    "title": "Πίνακας 3. Όρια GBS, ακρίβεια και χειρισμός",
    "head": [
     "Όριο GBS",
     "Διαγνωστική ακρίβεια",
     "Κλινική έκβαση",
     "Συνιστώμενος χειρισμός"
    ],
    "rows": [
     [
      "GBS = 0 (ή ≤ 1)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Ευαισθησία 99%–100% για σοβαρή UGIB (όριο &gt; 0)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ειδικότητα 4%–44%</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>&lt; 1% πιθανότητα ανάγκης μετάγγισης</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ενδοσκοπικής αιμόστασης ή χειρουργείου</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Εξωνοσοκομειακή διαχείριση και EGD στα εξωτερικά ιατρεία</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>με σαφείς οδηγίες επιστροφής (safety netting)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>αν δεν υπάρχουν άλλα προβλήματα</span></div>"
     ],
     [
      "GBS ≤ 2",
      "Κατώφλι χαμηλού κινδύνου κατά Davidson’s",
      "Πολύ χαμηλός κίνδυνος δυσμενούς έκβασης",
      "<div class=\"cl\"><b>Αν εισαχθεί (GBS 1–2):</b></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ταχεία σταθεροποίηση και πρώιμη διερεύνηση</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>χωρίς εντατική παρακολούθηση</span></div>"
     ],
     [
      "GBS 1–3",
      "Χαμηλή πιθανότητα ανάγκης επείγουσας ενδοσκοπικής θεραπείας",
      "Μικρή αλλά μη μηδενική ανάγκη αιμόστασης",
      "Εισαγωγή και EGD στην επόμενη λίστα εντός ωραρίου (&lt; 24 h)"
     ],
     [
      "GBS ≥ 4",
      "Κατώφλι υψηλού κινδύνου (Oxford)",
      "Υψηλός κίνδυνος συνεχιζόμενης αιμορραγίας και ανάγκης ενδοσκοπικής θεραπείας",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Επείγουσα EGD εκτός ωραρίου</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Πρώιμη ενημέρωση της εφημερεύουσας χειρουργικής ομάδας (ιδανικά παρούσα στην EGD)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>2 μεγάλες IV γραμμές, διασταύρωση αίματος</span></div>"
     ],
     [
      "GBS ≥ 6",
      "Κατώφλι υψηλής ανάγκης θεραπείας (Cameron)",
      "≥ 50% πιθανότητα ανάγκης επείγουσας ενδοσκοπικής αιμόστασης",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>ΜΕΘ / ΜΑΦ, συνεχής αιμοδυναμική παρακολούθηση</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Προ-ενδοσκοπικά ερυθρομυκίνη και IV PPI</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Άμεση ετοιμότητα για αιμόσταση, εμβολισμό ή χειρουργείο</span></div>"
     ]
    ],
    "risk": [
     "lo",
     "lo",
     "mid",
     "hi",
     "hi"
    ],
    "tableHtml": "<div class=\"tblock\"><div class=\"tcap\">Πίνακας 3. Όρια GBS, ακρίβεια και χειρισμός</div><table class=\"\"><colgroup><col style=\"width:14%\"><col style=\"width:26%\"><col style=\"width:26%\"><col style=\"width:34%\"></colgroup><thead><tr><th>Όριο GBS</th><th>Διαγνωστική ακρίβεια</th><th>Κλινική έκβαση</th><th>Συνιστώμενος χειρισμός</th></tr></thead><tbody><tr class=\"lo\"><td>GBS = 0 (ή ≤ 1)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Ευαισθησία 99%–100% για σοβαρή UGIB (όριο &gt; 0)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ειδικότητα 4%–44%</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>&lt; 1% πιθανότητα ανάγκης μετάγγισης</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ενδοσκοπικής αιμόστασης ή χειρουργείου</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Εξωνοσοκομειακή διαχείριση και EGD στα εξωτερικά ιατρεία</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>με σαφείς οδηγίες επιστροφής (safety netting)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>αν δεν υπάρχουν άλλα προβλήματα</span></div></td></tr><tr class=\"lo\"><td>GBS ≤ 2</td><td>Κατώφλι χαμηλού κινδύνου κατά Davidson’s</td><td>Πολύ χαμηλός κίνδυνος δυσμενούς έκβασης</td><td><div class=\"cl\"><b>Αν εισαχθεί (GBS 1–2):</b></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ταχεία σταθεροποίηση και πρώιμη διερεύνηση</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>χωρίς εντατική παρακολούθηση</span></div></td></tr><tr class=\"mid\"><td>GBS 1–3</td><td>Χαμηλή πιθανότητα ανάγκης επείγουσας ενδοσκοπικής θεραπείας</td><td>Μικρή αλλά μη μηδενική ανάγκη αιμόστασης</td><td>Εισαγωγή και EGD στην επόμενη λίστα εντός ωραρίου (&lt; 24 h)</td></tr><tr class=\"hi\"><td>GBS ≥ 4</td><td>Κατώφλι υψηλού κινδύνου (Oxford)</td><td>Υψηλός κίνδυνος συνεχιζόμενης αιμορραγίας και ανάγκης ενδοσκοπικής θεραπείας</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Επείγουσα EGD εκτός ωραρίου</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Πρώιμη ενημέρωση της εφημερεύουσας χειρουργικής ομάδας (ιδανικά παρούσα στην EGD)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>2 μεγάλες IV γραμμές, διασταύρωση αίματος</span></div></td></tr><tr class=\"hi\"><td>GBS ≥ 6</td><td>Κατώφλι υψηλής ανάγκης θεραπείας (Cameron)</td><td>≥ 50% πιθανότητα ανάγκης επείγουσας ενδοσκοπικής αιμόστασης</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>ΜΕΘ / ΜΑΦ, συνεχής αιμοδυναμική παρακολούθηση</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Προ-ενδοσκοπικά ερυθρομυκίνη και IV PPI</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Άμεση ετοιμότητα για αιμόσταση, εμβολισμό ή χειρουργείο</span></div></td></tr></tbody></table><div class=\"abl\"><b>Συντομογραφίες:</b> <b>EGD:</b> οισοφαγογαστροδωδεκαδακτυλοσκόπηση (esophagogastroduodenoscopy) · <b>GBS:</b> δείκτης Glasgow-Blatchford (Glasgow-Blatchford score) · <b>IV:</b> ενδοφλέβια (intravenous) · <b>PPI:</b> αναστολείς της αντλίας πρωτονίων (proton pump inhibitors) · <b>UGIB:</b> αιμορραγία ανώτερου πεπτικού (upper gastrointestinal bleeding) · <b>ΜΑΦ:</b> μονάδα αυξημένης φροντίδας · <b>ΜΕΘ:</b> Μονάδα Εντατικής Θεραπείας</div></div>",
    "abbreviationsLegend": "Πίνακας 3. Όρια GBS, ακρίβεια και χειρισμός"
   },
   {
    "type": "chart",
    "code": "AP04_CHART_01",
    "image": "images/AP04_CHART_01.png",
    "caption": "<b>Γράφημα 1.</b> Ευαισθησία και ειδικότητα του GBS με όριο &gt; 0: κατώτερη και ανώτερη τιμή του εύρους που δίνουν οι πηγές.",
    "abbreviationsLegend": "Γράφημα 1. Ευαισθησία και ειδικότητα του GBS με όριο &gt; 0: κατώτερη και ανώτερη τιμή του εύρους που δίνουν οι πηγές."
   },
   {
    "type": "chart",
    "code": "AP04_CHART_02",
    "image": "images/AP04_CHART_02.png",
    "caption": "<b>Γράφημα 2.</b> Μέγιστοι βαθμοί κάθε παραμέτρου στο σύνολο των 23: η ουρία και η αιμοσφαιρίνη συγκεντρώνουν τα 12.",
    "abbreviationsLegend": "Γράφημα 2. Μέγιστοι βαθμοί κάθε παραμέτρου στο σύνολο των 23: η ουρία και η αιμοσφαιρίνη συγκεντρώνουν τα 12."
   },
   {
    "type": "heading",
    "number": 6,
    "text": "Σχολιασμός αποτελεσμάτων και χειρισμός του ασθενούς"
   },
   {
    "type": "paragraph",
    "html": "<b>Υψηλή ευαισθησία, χαμηλή ειδικότητα: η φιλοσοφία του ΤΕΠ.</b> Με όριο &gt; 0 ο GBS έχει εξαιρετικά υψηλή ευαισθησία (99%–100%) με χαμηλή ειδικότητα (4%–44%). Η ανισορροπία είναι σκόπιμη: είναι πολύ ασφαλέστερο να εισαχθούν μερικοί ασθενείς με τελικά ήπια αιμορραγία, παρά να πάρει εξιτήριο έστω ένας με σοβαρή UGIB που θα αιμορραγήσει στο σπίτι.<br>Επειδή το όριο «0» περιορίζει τα εξιτήρια, ορισμένα κέντρα χρησιμοποιούν όριο <b>≤ 1</b> (Cameron, Oxford), πάντα με αυστηρή κλινική κρίση."
   },
   {
    "type": "paragraph",
    "html": "<div><b>Γιατί ΔΕΝ μετράει την ηλικία και τι σημαίνει αυτό.</b> Σε αντίθεση με τον Rockall και τον AIMS65 (δείκτης AIMS65, Albumin, INR, Mental status, Systolic BP, age ≥ 65), ο GBS δεν περιέχει ηλικία.</div><ul><li>Ένας <b>νέος</b> με έντονα αιμορραγούν έλκος μπορεί να έχει υψηλό GBS (π.χ. 8–10 από ουρία, Hb και συγκοπή) και να χρειάζεται επείγουσα ενδοσκόπηση, παρότι ο Rockall δείχνει χαμηλή θνητότητα.</li><li>Αντίστροφα, ένας <b>ηλικιωμένος</b> (&gt; 70 ετών) κατά κανόνα εισάγεται για παρακολούθηση από κλινική σύνεση, ακόμη κι αν έχει χαμηλό GBS.</li></ul>"
   },
   {
    "type": "paragraph",
    "html": "<div><b>Κλινικές παγίδες στον υπολογισμό.</b></div><ul><li><b>Ψευδώς φυσιολογική αρχική Hb:</b> στην υπεροξεία αιμορραγία η Hb μένει φυσιολογική τις πρώτες ώρες, μέχρι την αιμοαραίωση· η ταχυκαρδία, η συγκοπή ή η αυξημένη ουρία θα ανιχνεύσουν έγκαιρα τον κίνδυνο.</li><li><b>Ψευδομέλαινα και «κατακάθι καφέ»:</b> τα μαύρα κόπρανα από σκευάσματα σιδήρου ξεχωρίζουν με δακτυλική εξέταση· ο έμετος «δίκην κατακαθιού καφέ» επιβεβαιώνεται οπτικά (οι ταινίες ανίχνευσης αίματος στον έμετο είναι σχεδόν πάντα θετικές και άχρηστες).</li><li><b>Ο GBS δεν είναι αυτόματος «διακόπτης» ενδοσκόπησης (Oxford, Box 6.3):</b> ένας 80χρονος με πνευμονία — αυξημένη ουρία από αφυδάτωση, χαμηλή Hb χρόνιας νόσου, ταχυκαρδία από πυρετό — και αμφίβολο σκούρο έμετο έχει υψηλό GBS, αλλά η επείγουσα νυχτερινή ενδοσκόπηση μπορεί να είναι άχρηστη και επικίνδυνη· η κλινική κρίση υπερισχύει.</li></ul>"
   },
   {
    "type": "heading",
    "number": 7,
    "text": "Πώς συνδυάζεται ο GBS με τα άλλα συστήματα (Rockall, AIMS65, Forrest)"
   },
   {
    "type": "paragraph",
    "html": "Ο GBS δεν ανταγωνίζεται τους Rockall, AIMS65 και Forrest· είναι το πρώτο βήμα («πύλη εισόδου», gatekeeper) μιας ενιαίας διαγνωστικής και θεραπευτικής αλυσίδας."
   },
   {
    "type": "subheading",
    "text": "Α. GBS + κλινικός Rockall + AIMS65 (ΤΕΠ, πριν από την ενδοσκόπηση)"
   },
   {
    "type": "paragraph",
    "html": "<b>Ο GBS απαντά: «νοσηλεία ή εξιτήριο; και πόσο επείγουσα EGD;».</b> Λόγω της ευαισθησίας 99%–100%, το GBS = 0 (ιδανικά μαζί με κλινικό Rockall = 0) είναι το ασφαλέστερο κριτήριο για εξωνοσοκομειακή διαχείριση. Με GBS ≥ 4–6 ενεργοποιούνται η επείγουσα ενδοσκόπηση εκτός ωραρίου και η ειδοποίηση του χειρουργού."
   },
   {
    "type": "paragraph",
    "html": "<b>Ο AIMS65 και ο κλινικός Rockall καλύπτουν το «κενό θνητότητας» του GBS.</b> Ο GBS δεν μετρά τη συνθετική ηπατική λειτουργία (λευκωματίνη, INR [διεθνής κανονικοποιημένη σχέση, international normalized ratio]), τη διαταραχή συνείδησης ή την ηλικία. Ένας ασθενής με GBS ≥ 4 εκτιμάται παράλληλα με τον AIMS65 (≥ 2 = υψηλός κίνδυνος θανάτου) και τον κλινικό Rockall (ηλικία ≥ 80, σοβαρές συννοσηρότητες), για να αποφασιστεί αν χρειάζεται ΜΕΘ (Μονάδα Εντατικής Θεραπείας) και διασωλήνωση πριν από την ενδοσκόπηση (π.χ. σε ηπατική εγκεφαλοπάθεια)."
   },
   {
    "type": "subheading",
    "text": "Β. GBS → ενδοσκοπική ταξινόμηση Forrest (κατά την EGD)"
   },
   {
    "type": "paragraph",
    "html": "<div>Μόλις ο GBS οδηγήσει τον ασθενή στην EGD (εντός 24 h για GBS 1–3, επειγόντως για GBS ≥ 4), η σκυτάλη περνά στη Forrest:</div><ul><li><b>Forrest Ia, Ib, IIa ή IIb</b> → συνδυαστική ενδοσκοπική αιμόσταση (στον IIb μετά την αφαίρεση του θρόμβου) + IV (ενδοφλέβια, intravenous) PPI (αναστολείς της αντλίας πρωτονίων, proton pump inhibitors) × 72 h.</li><li><b>Forrest IIc ή III</b> → καμία αιμόσταση.</li></ul>"
   },
   {
    "type": "subheading",
    "text": "Γ. GBS + πλήρης Rockall + Forrest (μετά την ενδοσκόπηση: εξιτήριο ή παρακολούθηση)"
   },
   {
    "type": "paragraph",
    "html": "<ul><li>Ασθενής με <b>μέτριο GBS</b> στην είσοδο (π.χ. 3–4 από αναιμία ή ουρία) μπορεί να πάρει <b>πρώιμο εξιτήριο</b> αν η EGD δείξει εύρημα χαμηλού κινδύνου (Forrest IIc/III ή ρήξη Mallory–Weiss) και ο πλήρης Rockall είναι &lt; 2 (0–1).</li><li>Ο συνδυασμός <b>GBS ≥ 6</b> στην είσοδο, <b>Forrest I–IIa</b> στην EGD και <b>πλήρους Rockall ≥ 6–8</b> ορίζει την ομάδα με τον μέγιστο κίνδυνο αποτυχίας της 1ης ενδοσκόπησης: νοσηλεία ≥ 72 ωρών σε ΜΕΘ/ΜΑΦ (μονάδα αυξημένης φροντίδας) και ετοιμότητα για 2η ενδοσκόπηση, αγγειογραφικό εμβολισμό ή χειρουργείο.</li></ul>"
   },
   {
    "type": "redFlags",
    "title": "Red flags — σημεία κινδύνου",
    "html": "<ul><li><b>GBS ≥ 6</b> → ≥ 50% ανάγκη ενδοσκοπικής αιμόστασης: ΜΕΘ/ΜΑΦ, επείγουσα EGD, ειδοποίηση χειρουργού.</li><li><b>Συγκοπή ή ΣΑΠ &lt; 90 mmHg</b> → απειλητική υποογκαιμία, ακόμη και με φυσιολογική αρχική Hb.</li><li><b>Ηπατική νόσος</b> → σκέψη κιρσικής αιμορραγίας: τερλιπρεσίνη + αντιβιοτικά πριν από την ενδοσκόπηση.</li><li><b>Χαμηλός GBS σε ηλικιωμένο</b> δεν σημαίνει αυτόματα εξιτήριο: κλινική κρίση.</li></ul>"
   },
   {
    "type": "keyPoints",
    "title": "Κλινικά σημεία-κλειδιά",
    "html": "<ul><li><b>GBS = ΠΟΙΟΣ νοσηλεύεται και ΠΟΤΕ ενδοσκοπείται · AIMS65/Rockall = ΠΟΙΟΣ κινδυνεύει να πεθάνει · Forrest = ΤΙ θεραπεία.</b></li><li><b>0 = σπίτι · 1–3 = θάλαμος, EGD &lt; 24 h · ≥ 4 = επείγουσα EGD.</b></li><li>Η <b>ουρία</b> ανεβαίνει πριν πέσει η αιμοσφαιρίνη: πέψη αίματος + προνεφρική αζωθαιμία.</li></ul>"
   }
  ],
  "verification": [
   {
    "type": "ok",
    "text": "Παράμετροι, όρια και βαθμοί (ουρία 2/3/4/6, Hb ανδρών 1/3/6, γυναικών 1/6, ΣΑΠ 1/2/3, σφύξεις 1, μέλαινα 1, συγκοπή 2, ηπατική νόσος 2, καρδιακή ανεπάρκεια 2· μέγιστο 23): σύμφωνα με Blatchford και συν., Lancet 2000."
   },
   {
    "type": "ok",
    "text": "Όριο εξωνοσοκομειακής διαχείρισης GBS ≤ 1: σύμφωνα με τις οδηγίες ESGE (Ευρωπαϊκή Εταιρεία Γαστρεντερικής Ενδοσκόπησης, European Society of Gastrointestinal Endoscopy) 2021."
   },
   {
    "type": "fix",
    "text": "Ο αλγόριθμος του κειμένου έγραφε επείγουσα EGD «&lt; 6 h επί κιρσών». Οι οδηγίες Baveno VII και ESGE συνιστούν ενδοσκόπηση εντός 12 ωρών από την προσέλευση στην υποψία κιρσικής αιμορραγίας (μετά την αιμοδυναμική σταθεροποίηση)· διορθώθηκε σε «&lt; 12 h». Πηγή: de Franchis R και συν., J Hepatol 2022;76:959–74."
   },
   {
    "type": "fix",
    "text": "Η αντιστοιχία ουρίας 6,5–8 mmol/L σε BUN (άζωτο ουρίας αίματος, blood urea nitrogen) δόθηκε «18,2–22,4 mg/dL» και για τη διπλανή κατηγορία «22,4–28,0»· διορθώθηκε η επικάλυψη σε 18,2–22,3 και 22,4–28,0 mg/dL (όπως στον αρχικό πίνακα)."
   },
   {
    "type": "note",
    "text": "Η θνητότητα 25%–50% στο πρώτο επεισόδιο κιρσικής αιμορραγίας είναι η ιστορική τιμή του κειμένου· στις σύγχρονες σειρές η θνητότητα 6 εβδομάδων είναι περίπου 15%–20%."
   },
   {
    "type": "note",
    "text": "Οι «Εικόνες Βιβλίου» 1–3 ανέφεραν η καθεμία 2–3 στοιχεία· έγιναν 7 θέσεις + 1 για το Sabiston (σύνολο 8). Οι εικόνες του Cameron (FIG. 6, BOX 2) και του Davidson’s (Figure 22.18) εμφανίζονται και στην ενότητα AP03 (Rockall)."
   },
   {
    "type": "note",
    "text": "Αφαιρέθηκαν οι αριθμοί παραπομπών και η τελική ερώτηση του NotebookLM."
   }
  ],
  "abbreviations": [
   {
    "abbr": "AIMS65",
    "full": "δείκτης AIMS65 (Albumin, INR, Mental status, Systolic BP, age ≥ 65)"
   },
   {
    "abbr": "BUN",
    "full": "άζωτο ουρίας αίματος (blood urea nitrogen)"
   },
   {
    "abbr": "EGD",
    "full": "οισοφαγογαστροδωδεκαδακτυλοσκόπηση (esophagogastroduodenoscopy)"
   },
   {
    "abbr": "ESGE",
    "full": "Ευρωπαϊκή Εταιρεία Γαστρεντερικής Ενδοσκόπησης (European Society of Gastrointestinal Endoscopy)"
   },
   {
    "abbr": "GBS",
    "full": "δείκτης Glasgow-Blatchford (Glasgow-Blatchford score)"
   },
   {
    "abbr": "GEJ",
    "full": "γαστροοισοφαγική συμβολή (gastroesophageal junction)"
   },
   {
    "abbr": "GI",
    "full": "γαστρεντερικός (gastrointestinal)"
   },
   {
    "abbr": "H. pylori",
    "full": "ελικοβακτηρίδιο του πυλωρού (Helicobacter pylori)"
   },
   {
    "abbr": "Hb",
    "full": "αιμοσφαιρίνη"
   },
   {
    "abbr": "INR",
    "full": "διεθνής κανονικοποιημένη σχέση (international normalized ratio)"
   },
   {
    "abbr": "IV",
    "full": "ενδοφλέβια (intravenous)"
   },
   {
    "abbr": "PPI",
    "full": "αναστολείς της αντλίας πρωτονίων (proton pump inhibitors)"
   },
   {
    "abbr": "SI",
    "full": "Διεθνές Σύστημα Μονάδων (Système International d’unités)"
   },
   {
    "abbr": "TIPS",
    "full": "διασφαγιτιδική ενδοηπατική πυλαιοσυστηματική αναστόμωση (transjugular intrahepatic portosystemic shunt)"
   },
   {
    "abbr": "UGIB",
    "full": "αιμορραγία ανώτερου πεπτικού (upper gastrointestinal bleeding)"
   },
   {
    "abbr": "ΑΠ",
    "full": "αρτηριακή πίεση"
   },
   {
    "abbr": "ΜΑΦ",
    "full": "μονάδα αυξημένης φροντίδας"
   },
   {
    "abbr": "ΜΕΘ",
    "full": "Μονάδα Εντατικής Θεραπείας"
   },
   {
    "abbr": "ΜΣΑΦ",
    "full": "μη στεροειδή αντιφλεγμονώδη φάρμακα"
   },
   {
    "abbr": "ΣΑΠ",
    "full": "συστολική αρτηριακή πίεση"
   },
   {
    "abbr": "ΤΕΠ",
    "full": "Τμήμα Επειγόντων Περιστατικών"
   }
  ],
  "sources": [
   "Blatchford O, Murray WR, Blatchford M. A risk score to predict need for treatment for upper-gastrointestinal haemorrhage. Lancet 2000;356:1318–21.",
   "Gralnek IM, et al. Endoscopic diagnosis and management of nonvariceal upper gastrointestinal hemorrhage (NVUGIH): ESGE Guideline – Update 2021. Endoscopy 2021;53:300–32.",
   "de Franchis R, et al. Baveno VII – Renewing consensus in portal hypertension. J Hepatol 2022;76:959–74.",
   "Cameron JL, Cameron AM. Current Surgical Therapy, 14η έκδ. Elsevier 2023 — Upper gastrointestinal bleeding.",
   "Bloom S, Webster G, Marks D (eds). Oxford Handbook of Gastroenterology and Hepatology, 3η έκδ. Oxford University Press 2022.",
   "Ralston SH, et al. Davidson’s Principles and Practice of Medicine, 22η έκδ. Elsevier 2014, κεφ. 22.",
   "Townsend CM, et al. Sabiston Textbook of Surgery, 21η έκδ. Elsevier 2022, κεφ. 47."
  ],
  "pdf": "AP04_Glasgow_Blatchford_GBS.pdf"
 },
 {
  "id": "AP05",
  "order": 5,
  "kicker": "Πεπτικό · Αιμορραγία ανώτερου πεπτικού · Διαστρωμάτωση κινδύνου · Σύστημα 05",
  "title": "Δείκτης AIMS65",
  "subtitle": "Απλή προ-ενδοσκοπική κλίμακα 5 μεταβλητών (0–5) για την πρόβλεψη της ενδονοσοκομειακής θνητότητας και της ανάγκης για ΜΕΘ στην οξεία αιμορραγία ανώτερου πεπτικού",
  "tags": [
   "Αιμορραγία ανώτερου πεπτικού",
   "UGIB",
   "AIMS65",
   "Θνητότητα",
   "GBS",
   "Rockall"
  ],
  "summary": "<ul><li><b>Τι κάνει:</b> προβλέπει τον <b>κίνδυνο θανάτου</b> και την ανάγκη για <b>ΜΕΘ</b> (Μονάδα Εντατικής Θεραπείας), πριν από την ενδοσκόπηση.</li><li><b>A</b> λευκωματίνη &lt; 3,0 g/dL · <b>I</b> INR (διεθνής κανονικοποιημένη σχέση, international normalized ratio) &gt; 1,5 · <b>M</b> διαταραγμένη συνείδηση · <b>S</b> ΣΑΠ (συστολική αρτηριακή πίεση) ≤ 90 mmHg · <b>65</b> ηλικία &gt; 65 → 1 βαθμός ο καθένας (0–5).</li><li><b>&lt; 2</b> → χαμηλός κίνδυνος · <b>≥ 2</b> → υψηλός: ΜΕΘ, προστασία αεραγωγού, διόρθωση πήξης, επείγουσα EGD (οισοφαγογαστροδωδεκαδακτυλοσκόπηση, esophagogastroduodenoscopy).</li><li><b>Τι προσθέτει στον GBS (δείκτης Glasgow-Blatchford, Glasgow-Blatchford score):</b> μετρά το <b>ήπαρ</b> (λευκωματίνη, INR) και τον <b>εγκέφαλο</b> (συνείδηση).</li><li><b>Προσοχή:</b> δεν αποφασίζει εξιτήριο — αυτό το κάνει ο <b>GBS = 0</b>.</li></ul>",
  "intro": [
   {
    "title": "(α) Ανάγκη που εξυπηρετεί",
    "html": "<div>Η οξεία αιμορραγία του ανώτερου πεπτικού (UGIB [αιμορραγία ανώτερου πεπτικού, upper gastrointestinal bleeding], εγγύς του συνδέσμου του Treitz) έχει συνολική θνητότητα σταθερά <b>6%–10%</b> (~7% στο αιμορραγούν πεπτικό έλκος), παρά την πρόοδο της φαρμακευτικής και ενδοσκοπικής θεραπείας. Περίπου το <b>80%</b> αυτής της θνητότητας οφείλεται στην απορρύθμιση υποκείμενων νοσημάτων και σε οργανικές ανεπάρκειες, σε έναν γηράσκοντα πληθυσμό με πολλές συννοσηρότητες και συχνή λήψη αντιπηκτικών.</div><div>Οι καθιερωμένοι δείκτες άφηναν κενό:</div><ul><li>ο <b>Rockall</b> χρειάζεται τα ενδοσκοπικά ευρήματα για την πλήρη μορφή του·</li><li>ο <b>Glasgow-Blatchford (GBS)</b> προβλέπει κυρίως την ανάγκη παρέμβασης ή μετάγγισης και όχι τη συστηματική (ηπατική, νευρολογική) απορρύθμιση.</li></ul><div>Χρειαζόταν ένα <b>ταχύ, απλό, αμιγώς προ-ενδοσκοπικό</b> εργαλείο παρά την κλίνη, που να ξεχωρίζει αμέσως τους ασθενείς με υψηλό κίνδυνο θανάτου και ανάγκη για ΜΕΘ. Ο AIMS65 (δείκτης AIMS65, Albumin, INR, Mental status, Systolic BP, age ≥ 65) το πετυχαίνει με αντικειμενικές βιοχημικές και κλινικές παραμέτρους.</div>"
   },
   {
    "title": "(β) Πότε εφαρμόζεται",
    "html": "<div>Αμέσως κατά την προσέλευση στο ΤΕΠ (Τμήμα Επειγόντων Περιστατικών), πριν από την ανώτερη ενδοσκόπηση (EGD), σε ασθενείς με οξεία UGIB (αιματέμεση, έμετος «δίκην κατακαθιού καφέ», μέλαινα ή αιματοχεσία με υποψία ανώτερης εστίας). Είναι ιδιαίτερα χρήσιμος στην αρχική διαλογή για:</div><ul><li>την απόφαση εισαγωγής σε ΜΕΘ ή σε μονάδα αυξημένης φροντίδας·</li><li>την εκτίμηση της ανάγκης για προστασία του αεραγωγού (ενδοτραχειακή διασωλήνωση όταν το επίπεδο συνείδησης είναι διαταραγμένο)·</li><li>την αναστροφή της πηξιοπάθειας πριν από την EGD.</li></ul>"
   },
   {
    "title": "(γ) Πώς λειτουργεί",
    "html": "<div>Ακρωνυμικό, αθροιστικό σύστημα <b>5 δυαδικών παραμέτρων</b> (0 = φυσιολογική, 1 = παθολογική)· σύνολο <b>0–5</b>:</div><ul><li><b>A — Albumin:</b> λευκωματίνη ορού &lt; 3,0 g/dL.</li><li><b>I — INR:</b> &gt; 1,5.</li><li><b>M — Mental status:</b> διαταραγμένο επίπεδο συνείδησης.</li><li><b>S — Systolic BP:</b> συστολική αρτηριακή πίεση ≤ 90 mmHg.</li><li><b>65 — Age:</b> ηλικία &gt; 65 ετών.</li></ul><div>Δύο κατηγορίες κινδύνου:</div><ul><li><b>Χαμηλός κίνδυνος:</b> &lt; 2 (0 ή 1 βαθμός).</li><li><b>Υψηλός κίνδυνος:</b> ≥ 2 (2–5 βαθμοί).</li></ul>"
   },
   {
    "title": "(δ) Παθοφυσιολογικοί παράγοντες που εξετάζει",
    "html": "<div>Σε αντίθεση με τον GBS (ουρία, αιμοσφαιρίνη) και τον Rockall (συννοσηρότητες, ενδοσκοπικά στίγματα), ο AIMS65 συνδυάζει ηπατική συνθετική εφεδρεία, πήξη, νευρολογική βαρύτητα, κυκλοφορική καταπληξία και ηλικία.</div><ul><li><b>Υπολευκωματιναιμία:</b> η λευκωματίνη συντίθεται μόνο στο ήπαρ και έχει μακρύ χρόνο ημιζωής (18–20 ημέρες, αποδόμηση ~4% την ημέρα). Γι’ αυτό η χαμηλή τιμή <b>δεν</b> δείχνει οξεία απώλεια, αλλά χρόνια ηπατική ανεπάρκεια/κίρρωση, πρωτεϊνική υποθρεψία ή χρόνια φλεγμονή/σήψη (οι κυτοκίνες IL-1 [ιντερλευκίνη 1] και TNF [παράγοντας νέκρωσης όγκων, tumor necrosis factor] αναστέλλουν τη σύνθεσή της). Είναι ισχυρός δείκτης νοσηρότητας και θνητότητας.<div class=\"chain\"><b>Χρόνια νόσος ήπατος / υποθρεψία / φλεγμονή → ↓ σύνθεση λευκωματίνης → ↑ θνητότητα</b></div></li><li><b>Πηξιοπάθεια (INR &gt; 1,5):</b> οφείλεται σε απώλεια της ηπατικής σύνθεσης των παραγόντων πήξης ή σε αντιπηκτική αγωγή (π.χ. βαρφαρίνη). Ο ινώδης θρόμβος στη βάση του έλκους δεν σταθεροποιείται, οπότε η αιμορραγία επιμένει και η θνητότητα αυξάνεται.<div class=\"chain\"><b>↓ παράγοντες πήξης → ασταθής θρόμβος → επίμονη αιμορραγία → ↑ θνητότητα</b></div></li><li><b>Διαταραχή της συνείδησης:</b> οφείλεται είτε σε εγκεφαλική υποάρδευση από αιμορραγική καταπληξία (shock) είτε σε ηπατική εγκεφαλοπάθεια· στον κιρρωτικό, η πέψη του αίματος στον αυλό παράγει αμμωνία. Ο ασθενής χάνει τα αντανακλαστικά του αεραγωγού και κινδυνεύει από εισρόφηση κατά την αιματέμεση.<div class=\"chain\"><b>Καταπληξία ή αμμωνία (κίρρωση) → διαταραχή συνείδησης → απώλεια αντανακλαστικών → εισρόφηση</b></div></li><li><b>Συστολική υπόταση (≤ 90 mmHg):</b> απορρυθμισμένη υποογκαιμική καταπληξία· έχουν αποτύχει οι αντιρροπιστικοί μηχανισμοί → ισχαιμία νεφρών, μυοκαρδίου και σπλάχνων.</li><li><b>Ηλικία &gt; 65 ετών:</b> η καρδιοαναπνευστική εφεδρεία είναι μειωμένη, οπότε ο ασθενής ανέχεται άσχημα την υπόταση και την υποτροπιάζουσα αιμορραγία και η θνητότητα αυξάνεται.<div class=\"chain\"><b>↓ εφεδρεία → κακή ανοχή στην υπόταση → ↑ θνητότητα</b></div></li></ul>"
   }
  ],
  "blocks": [
   {
    "type": "heading",
    "number": 2,
    "text": "Ενσωματωμένες εικόνες βιβλιογραφίας και αναλυτική επεξήγηση"
   },
   {
    "type": "photo",
    "code": "AP05_IMG_01"
   },
   {
    "type": "photo",
    "code": "AP05_IMG_02"
   },
   {
    "type": "photo",
    "code": "AP05_IMG_03"
   },
   {
    "type": "photo",
    "code": "AP05_IMG_04"
   },
   {
    "type": "photo",
    "code": "AP05_IMG_05"
   },
   {
    "type": "heading",
    "number": 3,
    "text": "Αναλυτικός πίνακας βαθμολόγησης του δείκτη AIMS65"
   },
   {
    "type": "paragraph",
    "html": "Βάσει του Table 4 του Textbook of Surgical Gastroenterology (2016). Μέγιστο <b>5</b> (1 βαθμός ανά παθολογική μεταβλητή)."
   },
   {
    "type": "table",
    "code": "AP05_TAB_01",
    "image": "images/AP05_TAB_01.png",
    "title": "Πίνακας 1. Βαθμολόγηση του δείκτη AIMS65",
    "head": [
     "Γράμμα",
     "Παράμετρος",
     "0 βαθμοί",
     "1 βαθμός",
     "Παθοφυσιολογική και κλινική σημασία"
    ],
    "rows": [
     [
      "A",
      "Λευκωματίνη ορού (albumin)",
      "≥ 3,0 g/dL",
      "&lt; 3,0 g/dL",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Χρόνια ηπατική νόσος, υποθρεψία ή βαριά φλεγμονή/σήψη</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>αυξημένη νοσηρότητα και θνητότητα.</span></div>"
     ],
     [
      "I",
      "INR",
      "≤ 1,5",
      "&gt; 1,5",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Ηπατική ανεπάρκεια ή αντιπηκτικά</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>άμεση διόρθωση (βιταμίνη K, FFP ή 4F-PCC).</span></div>"
     ],
     [
      "M",
      "Επίπεδο συνείδησης (mental status)",
      "Φυσιολογικό",
      "Διαταραγμένο",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Καταπληξία/εγκεφαλική υποάρδευση ή ηπατική εγκεφαλοπάθεια</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>εκτίμηση για προφυλακτική διασωλήνωση πριν από την EGD.</span></div>"
     ],
     [
      "S",
      "Συστολική ΑΠ (systolic BP)",
      "&gt; 90 mmHg",
      "≤ 90 mmHg",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Αιμοδυναμική αστάθεια</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>2 μεγάλες IV γραμμές, κρυσταλλοειδή/συμπυκνωμένα ερυθρά, ΜΕΘ.</span></div>"
     ],
     [
      "65",
      "Ηλικία (age)",
      "≤ 65 έτη",
      "&gt; 65 έτη",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Αυξημένη θνητότητα, πτωχή ανοχή στην επαναιμορραγία και την υπόταση</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>χαμηλότερο κατώφλι για πρώιμη χειρουργική παρέμβαση.</span></div>"
     ]
    ],
    "risk": [
     null,
     null,
     null,
     null,
     null
    ],
    "tableHtml": "<div class=\"tblock\"><div class=\"tcap\">Πίνακας 1. Βαθμολόγηση του δείκτη AIMS65</div><table class=\"\"><colgroup><col style=\"width:9%\"><col style=\"width:19%\"><col style=\"width:15%\"><col style=\"width:15%\"><col style=\"width:42%\"></colgroup><thead><tr><th>Γράμμα</th><th>Παράμετρος</th><th>0 βαθμοί</th><th>1 βαθμός</th><th>Παθοφυσιολογική και κλινική σημασία</th></tr></thead><tbody><tr><td>A</td><td>Λευκωματίνη ορού (albumin)</td><td>≥ 3,0 g/dL</td><td>&lt; 3,0 g/dL</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Χρόνια ηπατική νόσος, υποθρεψία ή βαριά φλεγμονή/σήψη</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>αυξημένη νοσηρότητα και θνητότητα.</span></div></td></tr><tr><td>I</td><td>INR</td><td>≤ 1,5</td><td>&gt; 1,5</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Ηπατική ανεπάρκεια ή αντιπηκτικά</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>άμεση διόρθωση (βιταμίνη K, FFP ή 4F-PCC).</span></div></td></tr><tr><td>M</td><td>Επίπεδο συνείδησης (mental status)</td><td>Φυσιολογικό</td><td>Διαταραγμένο</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Καταπληξία/εγκεφαλική υποάρδευση ή ηπατική εγκεφαλοπάθεια</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>εκτίμηση για προφυλακτική διασωλήνωση πριν από την EGD.</span></div></td></tr><tr><td>S</td><td>Συστολική ΑΠ (systolic BP)</td><td>&gt; 90 mmHg</td><td>≤ 90 mmHg</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Αιμοδυναμική αστάθεια</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>2 μεγάλες IV γραμμές, κρυσταλλοειδή/συμπυκνωμένα ερυθρά, ΜΕΘ.</span></div></td></tr><tr><td>65</td><td>Ηλικία (age)</td><td>≤ 65 έτη</td><td>&gt; 65 έτη</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Αυξημένη θνητότητα, πτωχή ανοχή στην επαναιμορραγία και την υπόταση</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>χαμηλότερο κατώφλι για πρώιμη χειρουργική παρέμβαση.</span></div></td></tr></tbody></table><div class=\"abl\"><b>Συντομογραφίες:</b> <b>AIMS65:</b> δείκτης AIMS65 (Albumin, INR, Mental status, Systolic BP, age ≥ 65) · <b>EGD:</b> οισοφαγογαστροδωδεκαδακτυλοσκόπηση (esophagogastroduodenoscopy) · <b>FFP:</b> φρέσκο κατεψυγμένο πλάσμα (fresh frozen plasma) · <b>INR:</b> διεθνής κανονικοποιημένη σχέση (international normalized ratio) · <b>ΑΠ:</b> αρτηριακή πίεση · <b>ΜΕΘ:</b> Μονάδα Εντατικής Θεραπείας</div></div>",
    "abbreviationsLegend": "Πίνακας 1. Βαθμολόγηση του δείκτη AIMS65"
   },
   {
    "type": "table",
    "code": "AP05_TAB_02",
    "image": "images/AP05_TAB_02.png",
    "title": "Πίνακας 2. Κατηγορίες κινδύνου",
    "head": [
     "Κατηγορία",
     "AIMS65",
     "Σημασία"
    ],
    "rows": [
     [
      "Χαμηλός κίνδυνος",
      "&lt; 2 (0–1)",
      "Χαμηλή ενδονοσοκομειακή θνητότητα από συστηματική απορρύθμιση· <b>δεν</b> αποκλείει ανάγκη αιμόστασης ή μετάγγισης (ελέγχεται παράλληλα ο GBS)."
     ],
     [
      "Υψηλός κίνδυνος",
      "≥ 2 (2–5)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Υψηλή θνητότητα</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ανάγκη για ΜΕΘ και επιπλοκές κατά την EGD</span></div>"
     ]
    ],
    "risk": [
     "lo",
     "hi"
    ],
    "tableHtml": "<div class=\"tblock\"><div class=\"tcap\">Πίνακας 2. Κατηγορίες κινδύνου</div><table class=\"\"><colgroup><col style=\"width:22%\"><col style=\"width:14%\"><col style=\"width:64%\"></colgroup><thead><tr><th>Κατηγορία</th><th>AIMS65</th><th>Σημασία</th></tr></thead><tbody><tr class=\"lo\"><td>Χαμηλός κίνδυνος</td><td>&lt; 2 (0–1)</td><td>Χαμηλή ενδονοσοκομειακή θνητότητα από συστηματική απορρύθμιση· <b>δεν</b> αποκλείει ανάγκη αιμόστασης ή μετάγγισης (ελέγχεται παράλληλα ο GBS).</td></tr><tr class=\"hi\"><td>Υψηλός κίνδυνος</td><td>≥ 2 (2–5)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Υψηλή θνητότητα</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ανάγκη για ΜΕΘ και επιπλοκές κατά την EGD</span></div></td></tr></tbody></table><div class=\"abl\"><b>Συντομογραφίες:</b> <b>AIMS65:</b> δείκτης AIMS65 (Albumin, INR, Mental status, Systolic BP, age ≥ 65) · <b>EGD:</b> οισοφαγογαστροδωδεκαδακτυλοσκόπηση (esophagogastroduodenoscopy) · <b>GBS:</b> δείκτης Glasgow-Blatchford (Glasgow-Blatchford score) · <b>ΜΕΘ:</b> Μονάδα Εντατικής Θεραπείας</div></div>",
    "abbreviationsLegend": "Πίνακας 2. Κατηγορίες κινδύνου"
   },
   {
    "type": "heading",
    "number": 4,
    "text": "Αλγόριθμος διαχείρισης βάσει AIMS65"
   },
   {
    "type": "algorithm",
    "code": "AP05_DIAG_01",
    "image": "images/AP05_DIAG_01.png",
    "caption": "<b>Αλγόριθμος 1.</b> Διαχείριση της οξείας αιμορραγίας ανώτερου πεπτικού με βάση τον AIMS65, σε συνδυασμό με τον GBS και τη Forrest.",
    "abbreviationsLegend": "Αλγόριθμος 1. Διαχείριση της οξείας αιμορραγίας ανώτερου πεπτικού με βάση τον AIMS65, σε συνδυασμό με τον GBS και τη Forrest."
   },
   {
    "type": "heading",
    "number": 5,
    "text": "Πίνακας αποτελεσμάτων και κλινικού χειρισμού"
   },
   {
    "type": "paragraph",
    "html": "Τα θεραπευτικά όρια προέρχονται από τις πηγές του κειμένου (Textbook of Surgical Gastroenterology, Oxford, Cameron, Davidson’s). Τα ποσοστά θνητότητας ανά βαθμολογία του Γραφήματος 1 προστέθηκαν από τη μελέτη ανάπτυξης του δείκτη (Saltzman και συν., 2011)."
   },
   {
    "type": "table",
    "code": "AP05_TAB_03",
    "image": "images/AP05_TAB_03.png",
    "title": "Πίνακας 3. Πρόγνωση και κρίσιμες παρεμβάσεις",
    "head": [
     "Κατηγορία / παράμετρος",
     "Προγνωστική αξία και έκβαση",
     "Κρίσιμες παρεμβάσεις και όρια ασφαλείας"
    ],
    "rows": [
     [
      "AIMS65 &lt; 2 (0–1)",
      "Χαμηλός κίνδυνος ενδονοσοκομειακής θνητότητας",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Προσοχή: δεν αποκλείει μόνο του την ανάγκη ενδοσκοπικής αιμόστασης ή μετάγγισης (παράλληλα ο GBS)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>EGD εντός 24 h αν χρειάζεται νοσηλεία</span></div>"
     ],
     [
      "AIMS65 ≥ 2 (2–5)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Υψηλός κίνδυνος θανάτου</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ανάγκης για ΜΕΘ και επιπλοκών κατά την EGD</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Άμεση εισαγωγή σε ΜΕΘ</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>2 ευρείες IV γραμμές (14–16 G)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Περιοριστική μετάγγιση (Hb ≤ 7 g/dL· υψηλότερα σε καρδιοπάθεια)</span></div>"
     ],
     [
      "Μεμονωμένα INR &gt; 1,5",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Εμποδίζει τη σταθεροποίηση του θρόμβου</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>↑ επίμονη αιμορραγία και θνητότητα</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Σε βαρφαρίνη: 4F-PCC 25–50 U/kg + βιταμίνη K 5–10 mg IV (ή FFP 10–15 mL/kg)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Σε κίρρωση: προσοχή στην υπερφόρτωση όγκου</span></div>"
     ],
     [
      "Διαταραγμένη συνείδηση + υποψία κιρσών",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Πρώτο επεισόδιο κιρσικής αιμορραγίας: θνητότητα 25%–50%</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>υψηλός κίνδυνος εισρόφησης</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Πρώιμη διασωλήνωση πριν από την EGD</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>IV τερλιπρεσίνη + προφυλακτικά αντιβιοτικά (π.χ. κεφαλοσπορίνη 3ης γενιάς)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>EGD εντός 12 h</span></div>"
     ],
     [
      "Ηλικία &gt; 65 + υπόταση (ΣΑΠ ≤ 90 mmHg)",
      "Οι ηλικιωμένοι ανέχονται πολύ άσχημα τα επαναλαμβανόμενα επεισόδια υπότασης",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Αποτυχία 1ης EGD → 2η EGD (επιτυχία &gt; 70%–75%)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Υποτροπή σε &gt; 65 ετών → χαμηλότερο κατώφλι για αγγειογραφικό εμβολισμό (επιτυχία 60%–80%) ή πρώιμο χειρουργείο</span></div>"
     ]
    ],
    "risk": [
     "lo",
     "hi",
     "mid",
     "hi",
     "hi"
    ],
    "tableHtml": "<div class=\"tblock\"><div class=\"tcap\">Πίνακας 3. Πρόγνωση και κρίσιμες παρεμβάσεις</div><table class=\"\"><colgroup><col style=\"width:22%\"><col style=\"width:32%\"><col style=\"width:46%\"></colgroup><thead><tr><th>Κατηγορία / παράμετρος</th><th>Προγνωστική αξία και έκβαση</th><th>Κρίσιμες παρεμβάσεις και όρια ασφαλείας</th></tr></thead><tbody><tr class=\"lo\"><td>AIMS65 &lt; 2 (0–1)</td><td>Χαμηλός κίνδυνος ενδονοσοκομειακής θνητότητας</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Προσοχή: δεν αποκλείει μόνο του την ανάγκη ενδοσκοπικής αιμόστασης ή μετάγγισης (παράλληλα ο GBS)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>EGD εντός 24 h αν χρειάζεται νοσηλεία</span></div></td></tr><tr class=\"hi\"><td>AIMS65 ≥ 2 (2–5)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Υψηλός κίνδυνος θανάτου</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ανάγκης για ΜΕΘ και επιπλοκών κατά την EGD</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Άμεση εισαγωγή σε ΜΕΘ</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>2 ευρείες IV γραμμές (14–16 G)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Περιοριστική μετάγγιση (Hb ≤ 7 g/dL· υψηλότερα σε καρδιοπάθεια)</span></div></td></tr><tr class=\"mid\"><td>Μεμονωμένα INR &gt; 1,5</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Εμποδίζει τη σταθεροποίηση του θρόμβου</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>↑ επίμονη αιμορραγία και θνητότητα</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Σε βαρφαρίνη: 4F-PCC 25–50 U/kg + βιταμίνη K 5–10 mg IV (ή FFP 10–15 mL/kg)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Σε κίρρωση: προσοχή στην υπερφόρτωση όγκου</span></div></td></tr><tr class=\"hi\"><td>Διαταραγμένη συνείδηση + υποψία κιρσών</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Πρώτο επεισόδιο κιρσικής αιμορραγίας: θνητότητα 25%–50%</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>υψηλός κίνδυνος εισρόφησης</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Πρώιμη διασωλήνωση πριν από την EGD</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>IV τερλιπρεσίνη + προφυλακτικά αντιβιοτικά (π.χ. κεφαλοσπορίνη 3ης γενιάς)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>EGD εντός 12 h</span></div></td></tr><tr class=\"hi\"><td>Ηλικία &gt; 65 + υπόταση (ΣΑΠ ≤ 90 mmHg)</td><td>Οι ηλικιωμένοι ανέχονται πολύ άσχημα τα επαναλαμβανόμενα επεισόδια υπότασης</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Αποτυχία 1ης EGD → 2η EGD (επιτυχία &gt; 70%–75%)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Υποτροπή σε &gt; 65 ετών → χαμηλότερο κατώφλι για αγγειογραφικό εμβολισμό (επιτυχία 60%–80%) ή πρώιμο χειρουργείο</span></div></td></tr></tbody></table><div class=\"abl\"><b>Συντομογραφίες:</b> <b>AIMS65:</b> δείκτης AIMS65 (Albumin, INR, Mental status, Systolic BP, age ≥ 65) · <b>EGD:</b> οισοφαγογαστροδωδεκαδακτυλοσκόπηση (esophagogastroduodenoscopy) · <b>FFP:</b> φρέσκο κατεψυγμένο πλάσμα (fresh frozen plasma) · <b>GBS:</b> δείκτης Glasgow-Blatchford (Glasgow-Blatchford score) · <b>Hb:</b> αιμοσφαιρίνη · <b>INR:</b> διεθνής κανονικοποιημένη σχέση (international normalized ratio) · <b>ΜΕΘ:</b> Μονάδα Εντατικής Θεραπείας · <b>ΣΑΠ:</b> συστολική αρτηριακή πίεση</div></div>",
    "abbreviationsLegend": "Πίνακας 3. Πρόγνωση και κρίσιμες παρεμβάσεις"
   },
   {
    "type": "chart",
    "code": "AP05_CHART_01",
    "image": "images/AP05_CHART_01.png",
    "caption": "<b>Γράφημα 1.</b> Ενδονοσοκομειακή θνητότητα ανά βαθμολογία AIMS65 (Saltzman και συν., Gastrointest Endosc 2011· τιμές της μελέτης ανάπτυξης, όχι του κειμένου).",
    "abbreviationsLegend": "Γράφημα 1. Ενδονοσοκομειακή θνητότητα ανά βαθμολογία AIMS65 (Saltzman και συν., Gastrointest Endosc 2011· τιμές της μελέτης ανάπτυξης, όχι του κειμένου)."
   },
   {
    "type": "heading",
    "number": 6,
    "text": "Σχολιασμός αποτελεσμάτων και χειρισμός του ασθενούς"
   },
   {
    "type": "paragraph",
    "html": "<b>Πλεονεκτήματα και περιορισμοί.</b> Το μεγάλο πλεονέκτημα του AIMS65 είναι η απλότητα και η αντικειμενικότητα: 5 μεταβλητές ρουτίνας, χωρίς υποκειμενική εκτίμηση συννοσηροτήτων και χωρίς αναμονή για την ενδοσκόπηση. Σε αντίθεση με τον GBS, συλλαμβάνει τη συνθετική ηπατική ανεπάρκεια (λευκωματίνη, INR) και τη νευρολογική επιβάρυνση.<br>Ο περιορισμός του: <b>δεν σχεδιάστηκε για το ασφαλές εξιτήριο</b> από το ΤΕΠ. Ένας νέος ασθενής (&lt; 65 ετών) με φυσιολογική λευκωματίνη και INR, διαυγή συνείδηση και ΣΑΠ 95 mmHg έχει AIMS65 = 0 (χαμηλή θνητότητα), αλλά μπορεί να έχει βαθύ δωδεκαδακτυλικό έλκος με ορατό αγγείο που χρειάζεται επείγουσα αιμόσταση και μετάγγιση."
   },
   {
    "type": "paragraph",
    "html": "<b>Η αναζωογόνηση και η διόρθωση προηγούνται της βιασύνης.</b> Σε ασθενείς υψηλού κινδύνου με μη κιρσική UGIB, μεγάλη τυχαιοποιημένη μελέτη δεν βρήκε διαφορά στη θνητότητα 30 ημερών ανάμεσα σε EGD εντός 6 ωρών και σε EGD σε 6–24 ώρες, εφόσον προηγείται επαρκής αναζωογόνηση και διαχείριση των συννοσηροτήτων. Άρα, με AIMS65 ≥ 2, τα πρώτα λεπτά έχουν προτεραιότητα:<br>1. προστασία του αεραγωγού·<br>2. αποκατάσταση του όγκου με περιοριστική μετάγγιση (Hb [αιμοσφαιρίνη] ≤ 7 g/dL), ώστε να μην αυξηθεί η πυλαία πίεση από υπερπλήρωση·<br>3. αναστροφή της πηκτικότητας όταν INR &gt; 1,5·<br>4. IV (ενδοφλέβια, intravenous) PPI (αναστολείς της αντλίας πρωτονίων, proton pump inhibitors · και τερλιπρεσίνη + αντιβιοτικά όταν υπάρχει υποψία κίρρωσης)·<br>5. IV ερυθρομυκίνη 1–2 ώρες πριν από την EGD για τον καθαρισμό του στομάχου."
   },
   {
    "type": "paragraph",
    "html": "<b>Περιεγχειρητική σημασία της υπολευκωματιναιμίας και του INR.</b> Αν ο ασθενής με AIMS65 ≥ 2 χρειαστεί τελικά χειρουργείο (αποτυχία ενδοσκόπησης/εμβολισμού ή &gt; 6 μονάδες αίματος), η χαμηλή λευκωματίνη (&lt; 3,0–3,3 g/dL) και το αυξημένο INR προμηνύουν διαφυγή αναστομώσεων ή του δωδεκαδακτυλικού κολοβώματος, ιστικό οίδημα και κακή επούλωση. Σε αυτούς τους βαρείς ασθενείς σώζει ζωές η <b>συντηρητικότερη</b> τακτική: απλή υπερραφή/απολίνωση της GDA (γαστροδωδεκαδακτυλική αρτηρία, gastroduodenal artery) στον βολβό αντί για εκτεταμένη γαστρεκτομή, με προσεκτική διόρθωση της πήξης."
   },
   {
    "type": "heading",
    "number": 7,
    "text": "Πώς συνδυάζεται ο AIMS65 με τα άλλα συστήματα (GBS, Rockall, Forrest)"
   },
   {
    "type": "paragraph",
    "html": "Ο AIMS65 είναι ο τρίτος πυλώνας της ολιστικής εκτίμησης στην οξεία UGIB και λειτουργεί συμπληρωματικά με τους GBS, Rockall και Forrest."
   },
   {
    "type": "subheading",
    "text": "Α. AIMS65 + GBS στο ΤΕΠ (πλήρης προ-ενδοσκοπική κάλυψη)"
   },
   {
    "type": "paragraph",
    "html": "<div>Οι δύο δείκτες μετρούν διαφορετικές διαστάσεις του κινδύνου:</div><ul><li><b>GBS</b> (ουρία, Hb, ΣΑΠ, σφύξεις, μέλαινα, συγκοπή, ηπατική/καρδιακή νόσος): ευαισθησία 99%–100% για την ανάγκη παρέμβασης· το μόνο ασφαλές εργαλείο για εξωνοσοκομειακό εξιτήριο (GBS = 0).</li><li><b>AIMS65</b> (λευκωματίνη, INR, συνείδηση, ΣΑΠ, ηλικία): προβλέπει την ενδονοσοκομειακή θνητότητα και την ανάγκη για ΜΕΘ (≥ 2).</li></ul><div><b>Πρακτικός κανόνας:</b> για εξιτήριο χρειάζεται GBS = 0 (και ιδανικά AIMS65 = 0). Με <b>GBS ≥ 4–6 ΚΑΙ AIMS65 ≥ 2</b>, ο ασθενής εισάγεται απευθείας σε ΜΕΘ, με αναισθησιολογική κάλυψη, διόρθωση του INR και πρώιμη χειρουργική ειδοποίηση.</div>"
   },
   {
    "type": "subheading",
    "text": "Β. AIMS65 + κλινικός και πλήρης Rockall (πρόβλεψη θνητότητας πριν και μετά την ενδοσκόπηση)"
   },
   {
    "type": "paragraph",
    "html": "<ul><li><b>Πριν από την ενδοσκόπηση</b> ο AIMS65 υπερέχει σε ταχύτητα και αντικειμενικότητα του προ-ενδοσκοπικού Rockall όταν υπάρχουν ηπατοπάθεια, υποθρεψία ή αντιπηκτικά, γιατί περιλαμβάνει λευκωματίνη και INR.</li><li><b>Μετά την ενδοσκόπηση</b> ο πλήρης Rockall προσθέτει τη διάγνωση (π.χ. κακοήθεια) και τα στίγματα, με ποσοστιαία πρόγνωση από 0% (σκορ 0–1) έως 41,1% (σκορ ≥ 8). Όταν συνυπάρχουν <b>AIMS65 ≥ 2 και πλήρης Rockall ≥ 6–8</b>, ο ασθενής ανήκει στην ομάδα μέγιστου περιεγχειρητικού κινδύνου.</li></ul>"
   },
   {
    "type": "subheading",
    "text": "Γ. AIMS65 → ταξινόμηση Forrest (κατά και μετά την EGD)"
   },
   {
    "type": "paragraph",
    "html": "Ο AIMS65 σταθεροποιεί τον ασθενή και τον οδηγεί με ασφάλεια στην ενδοσκόπηση (διασωλήνωση σε διαταραχή συνείδησης, αναστροφή INR &gt; 1,5)· εκεί η Forrest αποφασίζει την τοπική αιμόσταση (Ia, Ib, IIa, IIb → συνδυαστική αιμόσταση + IV PPI × 72 h· IIc, III → συντηρητικά).<br>Έλκος υψηλού κινδύνου (Forrest Ia/IIa, &gt; 2 cm, οπίσθιο δωδεκαδάκτυλο/GDA) σε ασθενή με AIMS65 ≥ 2 → παρακολούθηση σε ΜΕΘ τουλάχιστον 72 ώρες (το 94% των υποτροπών γίνεται σε 72 ώρες), με ετοιμότητα για 2η ενδοσκόπηση, εμβολισμό ή χειρουργείο."
   },
   {
    "type": "redFlags",
    "title": "Red flags — σημεία κινδύνου",
    "html": "<ul><li><b>AIMS65 ≥ 2</b> → ΜΕΘ/ΜΑΦ (μονάδα αυξημένης φροντίδας), επείγουσα EGD, ενημέρωση χειρουργού.</li><li><b>Διαταραχή συνείδησης</b> → προστασία του αεραγωγού (διασωλήνωση) πριν από την EGD.</li><li><b>INR &gt; 1,5</b> → αναστροφή (4F-PCC, βιταμίνη K, FFP [φρέσκο κατεψυγμένο πλάσμα, fresh frozen plasma]) πριν από την ενδοσκόπηση.</li><li><b>Υποψία κίρρωσης/κιρσών</b> → τερλιπρεσίνη + αντιβιοτικά, EGD &lt; 12 h.</li><li><b>AIMS65 = 0 δεν σημαίνει εξιτήριο:</b> για εξιτήριο χρειάζεται GBS = 0.</li></ul>"
   },
   {
    "type": "keyPoints",
    "title": "Κλινικά σημεία-κλειδιά",
    "html": "<ul><li><b>A-I-M-S-65 = λευκωματίνη &lt; 3 · INR &gt; 1,5 · συνείδηση · ΣΑΠ ≤ 90 · ηλικία &gt; 65.</b></li><li><b>GBS = ανάγκη παρέμβασης / εξιτήριο · AIMS65 = θνητότητα / ΜΕΘ.</b></li><li>Χαμηλή λευκωματίνη = χρόνιο πρόβλημα (ήπαρ, θρέψη, φλεγμονή), όχι οξεία απώλεια αίματος.</li></ul>"
   }
  ],
  "verification": [
   {
    "type": "ok",
    "text": "Μεταβλητές και όρια (λευκωματίνη &lt; 3,0 g/dL, INR &gt; 1,5, διαταραγμένη συνείδηση, ΣΑΠ ≤ 90 mmHg, ηλικία &gt; 65· υψηλός κίνδυνος ≥ 2): σύμφωνα με Saltzman JR και συν., Gastrointest Endosc 2011."
   },
   {
    "type": "ok",
    "text": "Χωρίς διαφορά στη θνητότητα 30 ημερών μεταξύ EGD &lt; 6 h και 6–24 h σε ασθενείς υψηλού κινδύνου: Lau JYW και συν., N Engl J Med 2020;382:1299–308."
   },
   {
    "type": "fix",
    "text": "Στον πίνακα βαθμολόγησης του κειμένου η λευκωματίνη είχε «Φυσιολογική / Χαμηλή» με το τυπογραφικό σφάλμα του βιβλίου (&lt; 60, 60–79). Γράφτηκε το σωστό κριτήριο του δείκτη: &lt; 3,0 g/dL (1 βαθμός), ≥ 3,0 g/dL (0 βαθμοί)· το σφάλμα του βιβλίου αναφέρεται μόνο στην επεξήγηση της εικόνας."
   },
   {
    "type": "add",
    "text": "Προστέθηκε γράφημα θνητότητας ανά βαθμολογία AIMS65 (0: 0,3% · 1: 1,2% · 2: 5,3% · 3: 10,3% · 4: 16,5% · 5: 24,5%) από τη μελέτη ανάπτυξης (Saltzman 2011), γιατί το κείμενο δεν είχε αριθμούς για γράφημα."
   },
   {
    "type": "note",
    "text": "Η θνητότητα 25%–50% στο πρώτο επεισόδιο κιρσικής αιμορραγίας είναι η ιστορική τιμή του κειμένου· στις σύγχρονες σειρές η θνητότητα 6 εβδομάδων είναι ~15%–20%."
   },
   {
    "type": "note",
    "text": "Οι εικόνες του Textbook of Surgical Gastroenterology (Table 4), του Davidson’s (Figure 22.18) και του Cameron (FIG. 6) εμφανίζονται και στις ενότητες AP03/AP04."
   },
   {
    "type": "note",
    "text": "Αφαιρέθηκαν οι αριθμοί παραπομπών και η τελική ερώτηση του NotebookLM."
   }
  ],
  "abbreviations": [
   {
    "abbr": "AIMS65",
    "full": "δείκτης AIMS65 (Albumin, INR, Mental status, Systolic BP, age ≥ 65)"
   },
   {
    "abbr": "EGD",
    "full": "οισοφαγογαστροδωδεκαδακτυλοσκόπηση (esophagogastroduodenoscopy)"
   },
   {
    "abbr": "EVL",
    "full": "ενδοσκοπική απολίνωση κιρσών με ελαστικούς δακτυλίους (endoscopic variceal ligation)"
   },
   {
    "abbr": "FFP",
    "full": "φρέσκο κατεψυγμένο πλάσμα (fresh frozen plasma)"
   },
   {
    "abbr": "GBS",
    "full": "δείκτης Glasgow-Blatchford (Glasgow-Blatchford score)"
   },
   {
    "abbr": "GDA",
    "full": "γαστροδωδεκαδακτυλική αρτηρία (gastroduodenal artery)"
   },
   {
    "abbr": "GEJ",
    "full": "γαστροοισοφαγική συμβολή (gastroesophageal junction)"
   },
   {
    "abbr": "GI",
    "full": "γαστρεντερικός (gastrointestinal)"
   },
   {
    "abbr": "H. pylori",
    "full": "ελικοβακτηρίδιο του πυλωρού (Helicobacter pylori)"
   },
   {
    "abbr": "Hb",
    "full": "αιμοσφαιρίνη"
   },
   {
    "abbr": "IL",
    "full": "ιντερλευκίνη"
   },
   {
    "abbr": "IL-1",
    "full": "ιντερλευκίνη 1"
   },
   {
    "abbr": "INR",
    "full": "διεθνής κανονικοποιημένη σχέση (international normalized ratio)"
   },
   {
    "abbr": "IV",
    "full": "ενδοφλέβια (intravenous)"
   },
   {
    "abbr": "PPI",
    "full": "αναστολείς της αντλίας πρωτονίων (proton pump inhibitors)"
   },
   {
    "abbr": "PRBC",
    "full": "συμπυκνωμένα ερυθρά αιμοσφαίρια"
   },
   {
    "abbr": "TAE",
    "full": "διαρτηριακός εμβολισμός (transcatheter arterial embolisation)"
   },
   {
    "abbr": "TIPS",
    "full": "διασφαγιτιδική ενδοηπατική πυλαιοσυστηματική αναστόμωση (transjugular intrahepatic portosystemic shunt)"
   },
   {
    "abbr": "TIPSS",
    "full": "διασφαγιτιδική ενδοηπατική πυλαιοσυστηματική παράκαμψη (transjugular intrahepatic portosystemic stent shunt)"
   },
   {
    "abbr": "TNF",
    "full": "παράγοντας νέκρωσης όγκων (tumor necrosis factor)"
   },
   {
    "abbr": "UGIB",
    "full": "αιμορραγία ανώτερου πεπτικού (upper gastrointestinal bleeding)"
   },
   {
    "abbr": "ΑΠ",
    "full": "αρτηριακή πίεση"
   },
   {
    "abbr": "ΜΑΦ",
    "full": "μονάδα αυξημένης φροντίδας"
   },
   {
    "abbr": "ΜΕΘ",
    "full": "Μονάδα Εντατικής Θεραπείας"
   },
   {
    "abbr": "ΜΣΑΦ",
    "full": "μη στεροειδή αντιφλεγμονώδη φάρμακα"
   },
   {
    "abbr": "ΣΑΠ",
    "full": "συστολική αρτηριακή πίεση"
   },
   {
    "abbr": "ΤΕΠ",
    "full": "Τμήμα Επειγόντων Περιστατικών"
   }
  ],
  "sources": [
   "Saltzman JR, Tabak YP, Hyett BH, et al. A simple risk score accurately predicts in-hospital mortality, length of stay, and cost in acute upper GI bleeding. Gastrointest Endosc 2011;74:1215–24.",
   "Lau JYW, Yu Y, Tang RSY, et al. Timing of endoscopy for acute upper gastrointestinal bleeding. N Engl J Med 2020;382:1299–308.",
   "Gralnek IM, et al. ESGE Guideline – Update 2021 (NVUGIH). Endoscopy 2021;53:300–32.",
   "Textbook of Surgical Gastroenterology. Jaypee 2016 — Bleeding peptic ulcer.",
   "Ralston SH, et al. Davidson’s Principles and Practice of Medicine, 22η έκδ. Elsevier 2014, κεφ. 22–23.",
   "Townsend CM, et al. Sabiston Textbook of Surgery, 21η έκδ. Elsevier 2022, κεφ. 47.",
   "Cameron JL, Cameron AM. Current Surgical Therapy, 14η έκδ. Elsevier 2023 — Upper gastrointestinal bleeding."
  ],
  "pdf": "AP05_AIMS65.pdf"
 },
 {
  "id": "AP06",
  "order": 6,
  "kicker": "Πεπτικό · Στόμαχος/δωδεκαδάκτυλο · Διάτρηση πεπτικού έλκους · Σύστημα 06",
  "title": "Δείκτης κινδύνου Boey",
  "subtitle": "Τρεις κλινικοί παράγοντες (0–3) για την πρόβλεψη της θνητότητας στη διάτρηση πεπτικού έλκους και την επιλογή χειρουργικής στρατηγικής",
  "tags": [
   "Διάτρηση πεπτικού έλκους",
   "Boey",
   "Εμβάλωμα Graham",
   "Περιτονίτιδα",
   "Johnson"
  ],
  "summary": "<ul><li><b>Τι κάνει:</b> προβλέπει τη θνητότητα στη <b>διάτρηση πεπτικού έλκους</b> και καθορίζει πόσο «μεγάλη» επέμβαση αντέχει ο ασθενής.</li><li><b>3 παράγοντες, 1 βαθμός ο καθένας:</b> καταπληξία (ΣΑΠ [συστολική αρτηριακή πίεση] &lt; 100 mmHg) · καθυστέρηση &gt; 24 h · σοβαρή συννοσηρότητα.</li><li><b>Θνητότητα:</b> 0 → ~0% · 1 → ~10% · 2 → ~45% · 3 → έως 100%.</li><li><b>Boey 0</b> → λαπαροσκοπικό εμβάλωμα Graham· επιτρέπεται και οριστική αντιελκωτική προσθήκη.</li><li><b>Boey ≥ 2</b> → γρήγορο (συνήθως ανοικτό) εμβάλωμα + πλύση, <b>χωρίς οριστική επέμβαση</b>.</li><li><b>Ο χρόνος σκοτώνει:</b> καθυστέρηση &gt; 24 h = <b>επταπλάσια</b> θνητότητα.</li></ul>",
  "intro": [
   {
    "title": "(α) Ανάγκη που εξυπηρετεί",
    "html": "<div>Η διάτρηση επιπλέκει περίπου το <b>2%–10%</b> των ασθενών με πεπτικό έλκος (&lt; 5% στις νεότερες σειρές). Η αιμορραγία είναι συχνότερη, αλλά η διάτρηση έχει την <b>υψηλότερη θνητότητα</b> από όλες τις επιπλοκές: <b>6%–30%</b> (~10% στις σύγχρονες νοσοκομειακές σειρές, έως 25%–30% σε ηλικιωμένους ή επιβαρυμένους).</div><div>Ο δείκτης των <b>Boey, Wong και Ong</b> καλύπτει την ανάγκη για ένα ταχύτατο, απλό, κλινικό προεγχειρητικό εργαλείο που:</div><ul><li>προβλέπει τη μετεγχειρητική νοσηρότητα και θνητότητα·</li><li>καθοδηγεί τη χειρουργική στρατηγική — από την καταλληλότητα για λαπαροσκοπική συρραφή (εμβάλωμα Graham) έως την ανάγκη να αποφευχθούν χρονοβόρες οριστικές αντιελκωτικές επεμβάσεις στους ασθενείς υψηλού κινδύνου.</li></ul>"
   },
   {
    "title": "(β) Πότε εφαρμόζεται",
    "html": "Προεγχειρητικά, στην αρχική εκτίμηση στο ΤΕΠ (Τμήμα Επειγόντων Περιστατικών), μόλις τεθεί η κλινική και απεικονιστική διάγνωση οξείας διάτρησης γαστρικού ή δωδεκαδακτυλικού έλκους.<br>Επειδή η καθυστέρηση της επέμβασης πέρα από τις <b>12–24 ώρες</b> πολλαπλασιάζει τη θνητότητα, ο Boey υπολογίζεται παρά την κλίνη μέσα σε δευτερόλεπτα, χωρίς σύνθετες βιοχημικές εξετάσεις, ώστε να ξεκινήσουν αμέσως η αναζωογόνηση και η μεταφορά στο χειρουργείο."
   },
   {
    "title": "(γ) Πώς λειτουργεί",
    "html": "<div><b>3 ανεξάρτητοι προγνωστικοί παράγοντες</b>, 1 βαθμός ο καθένας (0–3):</div><ul><li><b>Προεγχειρητική καταπληξία (shock):</b> ΣΑΠ &lt; 100 mmHg κατά την προσέλευση (σε νεότερες τροποποιήσεις και &lt; 90 mmHg).</li><li><b>Καθυστέρηση θεραπείας / διάρκεια διάτρησης:</b> &gt; 24 ώρες στην κλασική κλινική εφαρμογή (Fischer) ή &gt; 48 ώρες στην αρχική πολυπαραγοντική ανάλυση που αναφέρει το Sabiston.</li><li><b>Συνυπάρχον σοβαρό νόσημα:</b> καρδιαγγειακή νόσος, ΧΑΠ (χρόνια αποφρακτική πνευμονοπάθεια)/αναπνευστική ανεπάρκεια, νεφρική ανεπάρκεια, κίρρωση, σακχαρώδης διαβήτης, ανοσοκαταστολή.</li></ul><div>Αξιοσημείωτο: στην πολυπαραγοντική ανάλυση η <b>ηλικία μόνη της</b>, η <b>έκταση της περιτοναϊκής ρύπανσης</b> και η <b>διάρκεια της ελκωτικής νόσου</b> δεν ήταν ανεξάρτητοι προγνωστικοί παράγοντες — αν και στην πράξη η ηλικία &gt; 70 ετών συνδέεται στενά με συννοσηρότητες.</div>"
   },
   {
    "title": "(δ) Παθοφυσιολογικοί παράγοντες που εξετάζει",
    "html": "<div>Ο Boey συνοψίζει τη μετάβαση από τη χημική περιτονίτιδα στη βακτηριακή περιτονίτιδα, τη σήψη και την πολυοργανική ανεπάρκεια.</div><ul><li><b>Φάση χημικής περιτονίτιδας (&lt; 12–24 h):</b> με τη ρήξη του πρόσθιου τοιχώματος του βολβού (92% των περιπτώσεων) ή του στομάχου, το όξινο περιεχόμενο, η χολή και τα παγκρεατικά ένζυμα χύνονται στο περιτόναιο. Ο ασθενής έχει αιφνίδιο επιγαστρικό άλγος «σαν μαχαιριά» και σανιδώδη κοιλιά, ενώ υγρά μετακινούνται στον τρίτο χώρο και προκαλούν υποογκαιμία.<div class=\"chain\"><b>Ρήξη → οξύ, χολή, ένζυμα στο περιτόναιο → χημική περιτονίτιδα → τρίτος χώρος → υποογκαιμία</b></div></li><li><b>Καθυστέρηση &gt; 24–48 h (βακτηριακή περιτονίτιδα και σήψη):</b> το περιτοναϊκό εξίδρωμα αραιώνει το οξύ και ο πόνος παροδικά «βελτιώνεται» — μια παραπλανητική ψευδοβελτίωση. Στο μεταξύ αναπτύσσεται πυώδης περιτονίτιδα, η ενδοκοιλιακή πίεση ανεβαίνει, τα βακτήρια μετατίθενται και εγκαθίσταται σηπτική καταπληξία. Η καθυστέρηση της διάγνωσης &gt; 24 h <b>επταπλασιάζει</b> τη θνητότητα και <b>τριπλασιάζει</b> τη νοσηρότητα.<div class=\"chain\"><b>Αραίωση οξέος → ψευδοβελτίωση → πυώδης περιτονίτιδα → βακτηριακή μετάθεση → σηπτική καταπληξία</b></div></li><li><b>Προεγχειρητική καταπληξία:</b> δείχνει απορρυθμισμένη υποογκαιμική ή σηπτική καταπληξία — ή ταυτόχρονη αιμορραγία από οπίσθιο έλκος («kissing ulcer», ~10%). Στους ηλικιωμένους και σε όσους λαμβάνουν κορτικοειδή τα σημεία της περιτονίτιδας είναι αμβλυμένα → καθυστερημένη προσέλευση, ήδη σε σήψη και καταπληξία.</li><li><b>Συνυπάρχοντα νοσήματα:</b> με καρδιοαναπνευστική ανεπάρκεια, κίρρωση, διαβήτη ή ανοσοκαταστολή, ο οργανισμός δεν μπορεί να αντιρροπήσει τη σήψη, το χειρουργικό στρες και την αναισθησία. Το αποτέλεσμα είναι πολυοργανική ανεπάρκεια και διαφυγή του συρραμμένου έλκους.<div class=\"chain\"><b>Συννοσηρότητα → αδυναμία αντιρρόπησης → πολυοργανική ανεπάρκεια · διαφυγή</b></div></li></ul>"
   }
  ],
  "blocks": [
   {
    "type": "heading",
    "number": 2,
    "text": "Ενσωματωμένες εικόνες βιβλιογραφίας και αναλυτική επεξήγηση"
   },
   {
    "type": "paragraph",
    "html": "Η επιβεβαίωση του πνευμοπεριτοναίου είναι το πρώτο βήμα που ενεργοποιεί τον δείκτη Boey."
   },
   {
    "type": "photo",
    "code": "AP06_IMG_01"
   },
   {
    "type": "photo",
    "code": "AP06_IMG_02"
   },
   {
    "type": "photo",
    "code": "AP06_IMG_03"
   },
   {
    "type": "photo",
    "code": "AP06_IMG_04"
   },
   {
    "type": "photo",
    "code": "AP06_IMG_05"
   },
   {
    "type": "photo",
    "code": "AP06_IMG_06"
   },
   {
    "type": "photo",
    "code": "AP06_IMG_07"
   },
   {
    "type": "photo",
    "code": "AP06_IMG_08"
   },
   {
    "type": "photo",
    "code": "AP06_IMG_09"
   },
   {
    "type": "photo",
    "code": "AP06_IMG_10"
   },
   {
    "type": "heading",
    "number": 3,
    "text": "Αναλυτικός πίνακας βαθμολόγησης του δείκτη Boey"
   },
   {
    "type": "paragraph",
    "html": "Σύμφωνα με Fischer’s Mastery of Surgery και Sabiston Textbook of Surgery. Σύνολο 0–3 (απλό άθροισμα των παρόντων παραγόντων)."
   },
   {
    "type": "table",
    "code": "AP06_TAB_01",
    "image": "images/AP06_TAB_01.png",
    "title": "Πίνακας 1. Βαθμολόγηση του δείκτη Boey",
    "head": [
     "Παράγοντας",
     "Παθολογικό κριτήριο",
     "Βαθμός",
     "Παραλλαγές και κλινικές σημειώσεις"
    ],
    "rows": [
     [
      "1. Προεγχειρητική καταπληξία",
      "ΣΑΠ &lt; 100 mmHg κατά την προσέλευση (συχνά με ταχυκαρδία, ολιγουρία)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Όχι = 0</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Ναι = 1</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Σε σύγχρονα πρωτόκολλα και όριο &lt; 90 mmHg</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>η υπόταση είναι όψιμο εύρημα (αρχικά κυριαρχεί η ταχυκαρδία).</span></div>"
     ],
     [
      "2. Καθυστέρηση θεραπείας / διάρκεια διάτρησης",
      "&gt; 24 ώρες από την έναρξη των συμπτωμάτων ως τη θεραπεία",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>≤ 24 h = 0</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>&gt; 24 h = 1</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Στην κλασική ανάλυση που αναφέρει το Sabiston το όριο είναι &gt; 48 h</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>το Fischer’s υιοθετεί το αυστηρότερο &gt; 24 h (η θνητότητα αρχίζει να ανεβαίνει ήδη μετά τις 12 h).</span></div>"
     ],
     [
      "3. Σοβαρό συστηματικό νόσημα",
      "Μείζων συννοσηρότητα: καρδιοπάθεια, ΧΑΠ, νεφρική ανεπάρκεια, κίρρωση, ΣΔ, ανοσοκαταστολή",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Όχι = 0</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Ναι = 1</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Η ηλικία μόνη της δεν είναι παράμετρος</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>αλλά η ηλικία &gt; 70 ετών αυξάνει σημαντικά την ευαλωτότητα</span></div>"
     ]
    ],
    "risk": [
     null,
     null,
     null
    ],
    "tableHtml": "<div class=\"tblock\"><div class=\"tcap\">Πίνακας 1. Βαθμολόγηση του δείκτη Boey</div><table class=\"\"><colgroup><col style=\"width:20%\"><col style=\"width:28%\"><col style=\"width:12%\"><col style=\"width:40%\"></colgroup><thead><tr><th>Παράγοντας</th><th>Παθολογικό κριτήριο</th><th>Βαθμός</th><th>Παραλλαγές και κλινικές σημειώσεις</th></tr></thead><tbody><tr><td>1. Προεγχειρητική καταπληξία</td><td>ΣΑΠ &lt; 100 mmHg κατά την προσέλευση (συχνά με ταχυκαρδία, ολιγουρία)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Όχι = 0</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Ναι = 1</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Σε σύγχρονα πρωτόκολλα και όριο &lt; 90 mmHg</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>η υπόταση είναι όψιμο εύρημα (αρχικά κυριαρχεί η ταχυκαρδία).</span></div></td></tr><tr><td>2. Καθυστέρηση θεραπείας / διάρκεια διάτρησης</td><td>&gt; 24 ώρες από την έναρξη των συμπτωμάτων ως τη θεραπεία</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>≤ 24 h = 0</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>&gt; 24 h = 1</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Στην κλασική ανάλυση που αναφέρει το Sabiston το όριο είναι &gt; 48 h</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>το Fischer’s υιοθετεί το αυστηρότερο &gt; 24 h (η θνητότητα αρχίζει να ανεβαίνει ήδη μετά τις 12 h).</span></div></td></tr><tr><td>3. Σοβαρό συστηματικό νόσημα</td><td>Μείζων συννοσηρότητα: καρδιοπάθεια, ΧΑΠ, νεφρική ανεπάρκεια, κίρρωση, ΣΔ, ανοσοκαταστολή</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Όχι = 0</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Ναι = 1</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Η ηλικία μόνη της δεν είναι παράμετρος</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>αλλά η ηλικία &gt; 70 ετών αυξάνει σημαντικά την ευαλωτότητα</span></div></td></tr></tbody></table><div class=\"abl\"><b>Συντομογραφίες:</b> <b>ΣΑΠ:</b> συστολική αρτηριακή πίεση · <b>ΣΔ:</b> σακχαρώδης διαβήτης · <b>ΧΑΠ:</b> χρόνια αποφρακτική πνευμονοπάθεια</div></div>",
    "abbreviationsLegend": "Πίνακας 1. Βαθμολόγηση του δείκτη Boey"
   },
   {
    "type": "table",
    "code": "AP06_TAB_02",
    "image": "images/AP06_TAB_02.png",
    "title": "Πίνακας 2. Κατηγορίες κινδύνου",
    "head": [
     "Boey",
     "Κίνδυνος",
     "Χειρουργική στρατηγική"
    ],
    "rows": [
     [
      "0",
      "Χαμηλός",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Λαπαροσκοπικό εμβάλωμα Graham</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>επιτρέπεται οριστική προσθήκη (PCV) αν υπάρχει ένδειξη.</span></div>"
     ],
     [
      "1",
      "Ενδιάμεσος",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Επείγον εμβάλωμα Graham (λαπαροσκοπικά ή ανοικτά)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>αποφυγή εκτεταμένων εκτομών.</span></div>"
     ],
     [
      "2–3",
      "Υψηλός έως κρίσιμος",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Ταχύ ανοικτό εμβάλωμα + πλύση, έλεγχος της βλάβης (damage control), ΜΕΘ</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>καμία οριστική επέμβαση.</span></div>"
     ]
    ],
    "risk": [
     "lo",
     "mid",
     "hi"
    ],
    "tableHtml": "<div class=\"tblock\"><div class=\"tcap\">Πίνακας 2. Κατηγορίες κινδύνου</div><table class=\"\"><colgroup><col style=\"width:12%\"><col style=\"width:28%\"><col style=\"width:60%\"></colgroup><thead><tr><th>Boey</th><th>Κίνδυνος</th><th>Χειρουργική στρατηγική</th></tr></thead><tbody><tr class=\"lo\"><td>0</td><td>Χαμηλός</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Λαπαροσκοπικό εμβάλωμα Graham</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>επιτρέπεται οριστική προσθήκη (PCV) αν υπάρχει ένδειξη.</span></div></td></tr><tr class=\"mid\"><td>1</td><td>Ενδιάμεσος</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Επείγον εμβάλωμα Graham (λαπαροσκοπικά ή ανοικτά)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>αποφυγή εκτεταμένων εκτομών.</span></div></td></tr><tr class=\"hi\"><td>2–3</td><td>Υψηλός έως κρίσιμος</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Ταχύ ανοικτό εμβάλωμα + πλύση, έλεγχος της βλάβης (damage control), ΜΕΘ</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>καμία οριστική επέμβαση.</span></div></td></tr></tbody></table><div class=\"abl\"><b>Συντομογραφίες:</b> <b>PCV:</b> βαγοτομή τοιχωματικών κυττάρων (parietal cell vagotomy) · <b>ΜΕΘ:</b> Μονάδα Εντατικής Θεραπείας</div></div>",
    "abbreviationsLegend": "Πίνακας 2. Κατηγορίες κινδύνου"
   },
   {
    "type": "heading",
    "number": 4,
    "text": "Αλγόριθμος διαχείρισης βάσει Boey"
   },
   {
    "type": "algorithm",
    "code": "AP06_DIAG_01",
    "image": "images/AP06_DIAG_01.png",
    "caption": "<b>Αλγόριθμος 1.</b> Από τη διάγνωση της διάτρησης στη χειρουργική στρατηγική ανάλογα με τη βαθμολογία Boey.",
    "abbreviationsLegend": "Αλγόριθμος 1. Από τη διάγνωση της διάτρησης στη χειρουργική στρατηγική ανάλογα με τη βαθμολογία Boey."
   },
   {
    "type": "heading",
    "number": 5,
    "text": "Πίνακας αποτελεσμάτων και κλινικού χειρισμού"
   },
   {
    "type": "paragraph",
    "html": "Τα ποσοστά προέρχονται από Fischer’s Mastery of Surgery, Sabiston και Cameron, όπως τα αποδίδει το κείμενο. Το Γράφημα 1 δείχνει τη θνητότητα της αρχικής επικύρωσης του δείκτη (Boey και συν., 1987)."
   },
   {
    "type": "table",
    "code": "AP06_TAB_03",
    "image": "images/AP06_TAB_03.png",
    "title": "Πίνακας 3. Έκβαση και χειρισμός ανά βαθμολογία",
    "head": [
     "Boey",
     "Συνδυασμός παραγόντων",
     "Θνητότητα και νοσηρότητα",
     "Μετατροπή λαπαροσκόπησης σε ανοικτή",
     "Κλινικός και χειρουργικός χειρισμός"
    ],
    "rows": [
     [
      "0",
      "Κανένας (σταθερός, &lt; 24 h, χωρίς συννοσηρότητα)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Ελάχιστος κίνδυνος (θνητότητα &lt; 5%–10%</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>~5% με άμεση διάγνωση)</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Χαμηλή (~8%)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ιδανικός για λαπαροσκόπηση</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Λαπαροσκοπικό εμβάλωμα Graham + πλύση 3 L</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Επιλεκτικά PCV (χρόνιο έλκος, αρνητικό H. pylori)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Ή συντηρητικά σε αυστηρά σφραγισμένη διάτρηση</span></div>"
     ],
     [
      "1",
      "1 παράγοντας (συνήθως &gt; 24 h ή συννοσηρότητα)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Αυξημένος</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>η καθυστέρηση &gt; 24 h ανεβάζει τη θνητότητα σε ~14%–20% (επταπλάσιος κίνδυνος)</span></div>",
      "Μέτρια (αυξάνεται σε &gt; 24 h ή διάτρηση &gt; 10 mm)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Επείγον απλό εμβάλωμα Graham (λαπαροσκοπικά ή ανοικτά)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Αποφυγή εκτεταμένων εκτομών</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>IV αντιβιοτικά + IV PPI + εκρίζωση H. pylori</span></div>"
     ],
     [
      "2",
      "2 παράγοντες (π.χ. &gt; 24 h + καταπληξία)",
      "Υψηλός (θνητότητα ≥ 40% σε ηλικιωμένους με συννοσηρότητες και περιτονίτιδα &gt; 48 h)",
      "Υψηλή (έως 50% με καταπληξία στην είσοδο)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Ανοικτή προσπέλαση (άνω μέση τομή)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Ταχύτατο εμβάλωμα + πλύση</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Γαστρικό έλκος: υποχρεωτική βιοψία (κακοήθεια 5%–10%)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ΜΑΦ / ΜΕΘ</span></div>"
     ],
     [
      "3",
      "Και οι 3 (καταπληξία + &gt; 24 h + συννοσηρότητα)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Κρίσιμος</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>θνητότητα έως 100% στην κλασική σειρά (Fischer’s)</span></div>",
      "<div class=\"cl\"><b>Μέγιστη (≥ 50%):</b></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>αποτυχία λαπαροσκόπησης</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>επιβάρυνση από το πνευμοπεριτόναιο</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Χειρουργείο διάσωσης (damage control): ταχεία ανοικτή σύγκλειση με εμβάλωμα (ή τεχνική τριών σωλήνων σε μεγάλο έλλειμμα)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Καμία οριστική επέμβαση</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Άμεσα ΜΕΘ</span></div>"
     ]
    ],
    "risk": [
     "lo",
     "mid",
     "hi",
     "hi"
    ],
    "tableHtml": "<div class=\"tblock\"><div class=\"tcap\">Πίνακας 3. Έκβαση και χειρισμός ανά βαθμολογία</div><table class=\"\"><colgroup><col style=\"width:8%\"><col style=\"width:17%\"><col style=\"width:23%\"><col style=\"width:17%\"><col style=\"width:35%\"></colgroup><thead><tr><th>Boey</th><th>Συνδυασμός παραγόντων</th><th>Θνητότητα και νοσηρότητα</th><th>Μετατροπή λαπαροσκόπησης σε ανοικτή</th><th>Κλινικός και χειρουργικός χειρισμός</th></tr></thead><tbody><tr class=\"lo\"><td>0</td><td>Κανένας (σταθερός, &lt; 24 h, χωρίς συννοσηρότητα)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Ελάχιστος κίνδυνος (θνητότητα &lt; 5%–10%</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>~5% με άμεση διάγνωση)</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Χαμηλή (~8%)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ιδανικός για λαπαροσκόπηση</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Λαπαροσκοπικό εμβάλωμα Graham + πλύση 3 L</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Επιλεκτικά PCV (χρόνιο έλκος, αρνητικό H. pylori)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Ή συντηρητικά σε αυστηρά σφραγισμένη διάτρηση</span></div></td></tr><tr class=\"mid\"><td>1</td><td>1 παράγοντας (συνήθως &gt; 24 h ή συννοσηρότητα)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Αυξημένος</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>η καθυστέρηση &gt; 24 h ανεβάζει τη θνητότητα σε ~14%–20% (επταπλάσιος κίνδυνος)</span></div></td><td>Μέτρια (αυξάνεται σε &gt; 24 h ή διάτρηση &gt; 10 mm)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Επείγον απλό εμβάλωμα Graham (λαπαροσκοπικά ή ανοικτά)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Αποφυγή εκτεταμένων εκτομών</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>IV αντιβιοτικά + IV PPI + εκρίζωση H. pylori</span></div></td></tr><tr class=\"hi\"><td>2</td><td>2 παράγοντες (π.χ. &gt; 24 h + καταπληξία)</td><td>Υψηλός (θνητότητα ≥ 40% σε ηλικιωμένους με συννοσηρότητες και περιτονίτιδα &gt; 48 h)</td><td>Υψηλή (έως 50% με καταπληξία στην είσοδο)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Ανοικτή προσπέλαση (άνω μέση τομή)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Ταχύτατο εμβάλωμα + πλύση</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Γαστρικό έλκος: υποχρεωτική βιοψία (κακοήθεια 5%–10%)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ΜΑΦ / ΜΕΘ</span></div></td></tr><tr class=\"hi\"><td>3</td><td>Και οι 3 (καταπληξία + &gt; 24 h + συννοσηρότητα)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Κρίσιμος</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>θνητότητα έως 100% στην κλασική σειρά (Fischer’s)</span></div></td><td><div class=\"cl\"><b>Μέγιστη (≥ 50%):</b></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>αποτυχία λαπαροσκόπησης</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>επιβάρυνση από το πνευμοπεριτόναιο</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Χειρουργείο διάσωσης (damage control): ταχεία ανοικτή σύγκλειση με εμβάλωμα (ή τεχνική τριών σωλήνων σε μεγάλο έλλειμμα)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Καμία οριστική επέμβαση</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Άμεσα ΜΕΘ</span></div></td></tr></tbody></table><div class=\"abl\"><b>Συντομογραφίες:</b> <b>H. pylori:</b> ελικοβακτηρίδιο του πυλωρού (Helicobacter pylori) · <b>PCV:</b> βαγοτομή τοιχωματικών κυττάρων (parietal cell vagotomy) · <b>PPI:</b> αναστολείς της αντλίας πρωτονίων (proton pump inhibitors) · <b>ΜΑΦ:</b> μονάδα αυξημένης φροντίδας · <b>ΜΕΘ:</b> Μονάδα Εντατικής Θεραπείας</div></div>",
    "abbreviationsLegend": "Πίνακας 3. Έκβαση και χειρισμός ανά βαθμολογία"
   },
   {
    "type": "chart",
    "code": "AP06_CHART_01",
    "image": "images/AP06_CHART_01.png",
    "caption": "<b>Γράφημα 1.</b> Θνητότητα ανά βαθμολογία Boey στην προοπτική επικύρωση του δείκτη (Boey J και συν., Ann Surg 1987).",
    "abbreviationsLegend": "Γράφημα 1. Θνητότητα ανά βαθμολογία Boey στην προοπτική επικύρωση του δείκτη (Boey J και συν., Ann Surg 1987)."
   },
   {
    "type": "heading",
    "number": 6,
    "text": "Σχολιασμός αποτελεσμάτων και χειρισμός του ασθενούς"
   },
   {
    "type": "paragraph",
    "html": "<b>Η καταστροφική επίδραση της καθυστέρησης (χρυσός κανόνας &lt; 12–24 ωρών).</b> Ο χρόνος είναι ο πιο τροποποιήσιμος παράγοντας επιβίωσης. Η καθυστέρηση του χειρουργείου &gt; 12 ώρες από την προσέλευση αυξάνει ραγδαία τον κίνδυνο· η καθυστέρηση της διάγνωσης &gt; 24 ώρες επταπλασιάζει τη θνητότητα, τριπλασιάζει τη νοσηρότητα και διπλασιάζει τη νοσηλεία.<br>Γι’ αυτό η μη χειρουργική αντιμετώπιση (Taylor) εφαρμόζεται με μεγάλη φειδώ — μόνο σε σταθερούς ασθενείς, χωρίς γενικευμένη περιτονίτιδα και με ακτινολογική επιβεβαίωση (υδατοδιαλυτό σκιαγραφικό) ότι η διαρροή έχει σφραγιστεί. Αν αποτύχει και ο ασθενής χειρουργηθεί καθυστερημένα, η θνητότητα εκτοξεύεται."
   },
   {
    "type": "paragraph",
    "html": "<div><b>Λαπαροσκόπηση ή ανοικτή λαπαροτομία.</b> Το λαπαροσκοπικό εμβάλωμα μειώνει τη νοσηρότητα και τον πόνο σε επιλεγμένους ασθενείς με Boey 0–1, αλλά ο Boey προβλέπει την αποτυχία του:</div><ul><li>καταπληξία στην εισαγωγή → μετατροπή σε ανοικτή στο <b>50%</b> (έναντι 8% χωρίς καταπληξία)·</li><li>διάρκεια &gt; 24 h και διάτρηση &gt; 10–12,4 mm → οι συχνότερες αιτίες μετατροπής.</li></ul><div>Σε ασταθή σηπτικό ασθενή (Boey 2–3), το πνευμοπεριτόναιο μειώνει τη φλεβική επαναφορά και επιβαρύνει την αναπνευστική οξέωση· γι’ αυτό μέθοδος εκλογής είναι η ταχεία άνω μέση λαπαροτομία.</div><div class=\"chain\"><b>Πνευμοπεριτόναιο → ↓ φλεβική επαναφορά + οξέωση → ανοικτή λαπαροτομία</b></div>"
   },
   {
    "type": "paragraph",
    "html": "<div><b>Ανατομικές και τεχνικές ιδιαιτερότητες.</b></div><ul><li><b>Μικρή δωδεκαδακτυλική διάτρηση (&lt; 1 cm):</b> μισχωτό εμβάλωμα επιπλόου (τροποποιημένο Graham), χωρίς πρωτογενή συρραφή των εύθρυπτων χειλέων (που σχίζονται και στενεύουν τον πυλωρό).</li><li><b>Μεγάλη διάτρηση (&gt; 2–3 cm):</b> υψηλός κίνδυνος διαφυγής. Σε Boey 1–3 προτιμάται εμβάλωμα (plug) από επίπλουν ή δρεπανοειδή σύνδεσμο, ορομυϊκό εμβάλωμα νήστιδας (Thal), πυλωρικός αποκλεισμός με γαστρονηστιδοαναστόμωση ή η ταχύτατη τεχνική τριών σωλήνων (γαστροστομία, ορθόδρομη νηστιδοστομία σίτισης, παλίνδρομη αποσυμπιεστική νηστιδοστομία προς το δωδεκαδάκτυλο).</li><li><b>Διάτρηση γαστρικού έλκους:</b> διπλάσια θνητότητα από τη δωδεκαδακτυλική και 5%–10% κίνδυνος κακοήθειας → υποχρεωτική βιοψία των χειλέων (αν γίνει απλό εμβάλωμα) ή σφηνοειδής εκτομή· σε ασταθείς ασθενείς υψηλού Boey αποφεύγεται η γαστρεκτομή.</li></ul>"
   },
   {
    "type": "paragraph",
    "html": "<b>Μετεγχειρητική διαχείριση και αιτία υποτροπής.</b> Πάνω από 90% των διατρηθέντων δωδεκαδακτυλικών ελκών σχετίζονται με H. pylori (ελικοβακτηρίδιο του πυλωρού, Helicobacter pylori · συχνά και με ΜΣΑΦ). Αναπόσπαστο μέρος της θεραπείας είναι η IV PPI (αναστολείς της αντλίας πρωτονίων, proton pump inhibitors), η εκρίζωση του H. pylori, η διακοπή ΜΣΑΦ (μη στεροειδή αντιφλεγμονώδη φάρμακα) και καπνίσματος και η επαναληπτική EGD (οισοφαγογαστροδωδεκαδακτυλοσκόπηση, esophagogastroduodenoscopy · ιδίως στα γαστρικά έλκη, για επιβεβαίωση της επούλωσης και αποκλεισμό κακοήθειας)."
   },
   {
    "type": "heading",
    "number": 7,
    "text": "Πώς συνδυάζεται ο Boey με τα άλλα συστήματα (Johnson, APACHE II και MPI, Forrest)"
   },
   {
    "type": "paragraph",
    "html": "Ο Boey μετρά μόνο τη φυσιολογική επιβάρυνση και τον χρόνο· στην πράξη συνδυάζεται με τρία άλλα συστήματα."
   },
   {
    "type": "subheading",
    "text": "Α. Boey + τροποποιημένη ταξινόμηση Johnson (επιλογή επέμβασης στο γαστρικό έλκος)"
   },
   {
    "type": "paragraph",
    "html": "<div>Η γενική βαρύτητα (Boey) μαζί με την εντόπιση και την έκκριση οξέος (Johnson I–V) καθορίζουν το είδος της επέμβασης στη γαστρική διάτρηση:</div><ul><li><b>Boey ≥ 2</b> (ασταθής): ανεξάρτητα από τον τύπο Johnson, μόνο απλό εμβάλωμα Graham ή συρραφή με υποχρεωτική βιοψία.</li><li><b>Boey = 0</b> (σταθερός): εξατομικευμένη επέμβαση κατά Johnson — σφηνοειδής εκτομή ή άπω γαστρεκτομή στους Τύπους I και V, προσθήκη βαγοτομής στους Τύπους II και III (υπερέκκριση), επέμβαση Csendes ή Kelling–Madlener στον Τύπο IV (κοντά στην καρδία/GEJ [γαστροοισοφαγική συμβολή, gastroesophageal junction]).</li></ul>"
   },
   {
    "type": "subheading",
    "text": "Β. Boey + APACHE II και MPI (βαρύτητα της περιτονίτιδας και ΜΕΘ)"
   },
   {
    "type": "paragraph",
    "html": "Ο Boey (0–3) είναι το ταχύ εργαλείο διαλογής στην είσοδο· ο APACHE II (κλίμακα οξείας φυσιολογίας και χρόνιας υγείας II, Acute Physiology and Chronic Health Evaluation II · 12 φυσιολογικές μεταβλητές, ηλικία, χρόνια υγεία) και ο δείκτης περιτονίτιδας Mannheim (MPI: ηλικία &gt; 50, γυναικείο φύλο, ανεπάρκεια οργάνων, κακοήθεια, περιτονίτιδα &gt; 24 h, διάχυτη περιτονίτιδα, χαρακτήρας εξιδρώματος) ποσοτικοποιούν διεξοδικά τη βαρύτητα της δευτερογενούς περιτονίτιδας διεγχειρητικά και στη ΜΕΘ (Μονάδα Εντατικής Θεραπείας).<br><b>Κλινικός κανόνας:</b> Boey ≥ 2 με διάχυτη πυώδη περιτονίτιδα (MPI &gt; 29, θνητότητα &gt; 50%) και υψηλό APACHE II → άμεσα ΜΕΘ μετεγχειρητικά, επιθετική αντιμικροβιακή κάλυψη (εντεροβακτηριακά, αναερόβια και μύκητες στη διάτρηση ανώτερου πεπτικού υπό καταστολή οξέος) και διατροφική υποστήριξη."
   },
   {
    "type": "subheading",
    "text": "Γ. Boey + Forrest/Rockall (ταυτόχρονη διάτρηση και αιμορραγία — «kissing ulcers»)"
   },
   {
    "type": "paragraph",
    "html": "Στο ~10% των ασθενών με πρόσθια διάτρηση του δωδεκαδακτύλου συνυπάρχει αιμορραγούν έλκος του οπίσθιου τοιχώματος (kissing ulcer)· το προδίδει η αναιμία κατά την είσοδο.<br>Σε αυτή τη θανατηφόρο συνδυασμένη επιπλοκή, ο Boey ≥ 2 (λόγω αιμορραγικής καταπληξίας) επιβάλλει να παρακαμφθεί η ενδοσκόπηση (που άλλωστε αντενδείκνυται στη διάτρηση) και να αντιμετωπιστούν και οι δύο βλάβες στο χειρουργείο: επιμήκης πυλωροδωδεκαδακτυλοτομή για τριπλή ραφή σχήματος U του οπίσθιου έλκους/GDA (γαστροδωδεκαδακτυλική αρτηρία, gastroduodenal artery · που θα αντιστοιχούσε σε Forrest Ia/IIa), με εκτομή ή πυλωροπλαστική και βαγοτομή."
   },
   {
    "type": "redFlags",
    "title": "Red flags — σημεία κινδύνου",
    "html": "<ul><li><b>Καθυστέρηση &gt; 24 h</b> → επταπλάσια θνητότητα: χειρουργείο χωρίς αναβολή.</li><li><b>Boey ≥ 2</b> → ταχύ ανοικτό εμβάλωμα + πλύση· <b>καμία οριστική επέμβαση</b>· ΜΕΘ.</li><li><b>Καταπληξία στην είσοδο</b> → μετατροπή λαπαροσκόπησης στο 50%: προτιμάται ανοικτή.</li><li><b>Αναιμία μαζί με διάτρηση</b> → σκέψη kissing ulcer (οπίσθιο αιμορραγούν έλκος).</li><li><b>Ηλικιωμένοι και ασθενείς σε κορτικοειδή:</b> αμβλυμένα σημεία περιτονίτιδας → αξονική χωρίς δισταγμό.</li><li><b>Διάτρηση γαστρικού έλκους</b> → πάντα βιοψία (κακοήθεια 5%–10%).</li></ul>"
   },
   {
    "type": "keyPoints",
    "title": "Κλινικά σημεία-κλειδιά",
    "html": "<ul><li><b>Boey = ΣΟΚ + ΧΡΟΝΟΣ (&gt; 24 h) + ΣΥΝΝΟΣΗΡΟΤΗΤΑ.</b> 0 → ~0% · 1 → ~10% · 2 → ~45% · 3 → έως 100%.</li><li><b>Boey = ΑΝ αντέχει · Johnson = ΠΟΙΑ επέμβαση</b> (στο γαστρικό έλκος).</li><li>Η ηλικία και η ρύπανση του περιτοναίου <b>δεν</b> είναι ανεξάρτητοι παράγοντες του Boey.</li></ul>"
   }
  ],
  "verification": [
   {
    "type": "ok",
    "text": "Οι 3 παράγοντες (καταπληξία ΣΑΠ &lt; 100 mmHg, διάρκεια &gt; 24 h, σοβαρή συννοσηρότητα) και η θνητότητα ανά βαθμολογία (0%, ~10%, ~45%, ~100%): σύμφωνα με Boey J και συν., Ann Surg 1987;205:22–6."
   },
   {
    "type": "ok",
    "text": "Επταπλάσια θνητότητα με καθυστέρηση της διάγνωσης &gt; 24 h: σύμφωνα με Svanes C και συν., Ann Surg 1994;220:168–75."
   },
   {
    "type": "add",
    "text": "Προστέθηκε γράφημα θνητότητας ανά βαθμολογία (0%, 10%, 45,5%, 100%) από τη μελέτη επικύρωσης του 1987, γιατί ο πίνακας του κειμένου έδινε κυρίως εύρη."
   },
   {
    "type": "note",
    "text": "Το όριο διάρκειας &gt; 48 h (Sabiston) αντιστοιχεί στην αρχική ανάλυση των Boey και συν. (1982)· η επικύρωση του 1987 και το Fischer’s χρησιμοποιούν &gt; 24 h. Κρατήθηκαν και τα δύο, όπως στο κείμενο."
   },
   {
    "type": "note",
    "text": "Το ψευδώς αρνητικό ποσοστό της όρθιας ακτινογραφίας θώρακος δίνεται 10%–15% «έως 50%»· στις περισσότερες σειρές είναι 15%–30%. Αποδόθηκε όπως στο κείμενο."
   },
   {
    "type": "note",
    "text": "Η «Εικόνα Βιβλίου 1» αναφέρει 3 σχήματα (Fig. 15.1, 15.2, 27.1) και οι «Εικόνες» 3–5 από 2 η καθεμία· έγιναν 10 θέσεις. Για το Fig. 27.1 (cupola sign) το κείμενο δεν είχε ξεχωριστή επεξήγηση· γράφτηκε σύντομη περιγραφή του σημείου."
   },
   {
    "type": "note",
    "text": "Αφαιρέθηκαν οι αριθμοί παραπομπών (και οι παραπομπές σε αγκύλες του αλγορίθμου, π.χ. «[13, 38]») και η τελική ερώτηση του NotebookLM."
   }
  ],
  "abbreviations": [
   {
    "abbr": "APACHE II",
    "full": "κλίμακα οξείας φυσιολογίας και χρόνιας υγείας II (Acute Physiology and Chronic Health Evaluation II)"
   },
   {
    "abbr": "EGD",
    "full": "οισοφαγογαστροδωδεκαδακτυλοσκόπηση (esophagogastroduodenoscopy)"
   },
   {
    "abbr": "GDA",
    "full": "γαστροδωδεκαδακτυλική αρτηρία (gastroduodenal artery)"
   },
   {
    "abbr": "GEJ",
    "full": "γαστροοισοφαγική συμβολή (gastroesophageal junction)"
   },
   {
    "abbr": "H. pylori",
    "full": "ελικοβακτηρίδιο του πυλωρού (Helicobacter pylori)"
   },
   {
    "abbr": "MPI",
    "full": "δείκτης περιτονίτιδας Mannheim (Mannheim Peritonitis Index)"
   },
   {
    "abbr": "PCV",
    "full": "βαγοτομή τοιχωματικών κυττάρων (parietal cell vagotomy)"
   },
   {
    "abbr": "PPI",
    "full": "αναστολείς της αντλίας πρωτονίων (proton pump inhibitors)"
   },
   {
    "abbr": "ΜΑΦ",
    "full": "μονάδα αυξημένης φροντίδας"
   },
   {
    "abbr": "ΜΕΘ",
    "full": "Μονάδα Εντατικής Θεραπείας"
   },
   {
    "abbr": "ΜΣΑΦ",
    "full": "μη στεροειδή αντιφλεγμονώδη φάρμακα"
   },
   {
    "abbr": "ΣΑΠ",
    "full": "συστολική αρτηριακή πίεση"
   },
   {
    "abbr": "ΣΔ",
    "full": "σακχαρώδης διαβήτης"
   },
   {
    "abbr": "ΤΕΠ",
    "full": "Τμήμα Επειγόντων Περιστατικών"
   },
   {
    "abbr": "ΧΑΠ",
    "full": "χρόνια αποφρακτική πνευμονοπάθεια"
   }
  ],
  "sources": [
   "Boey J, Choi SK, Alagaratnam TT, Poon A. Risk stratification in perforated duodenal ulcers. A prospective validation of predictive factors. Ann Surg 1987;205:22–6.",
   "Boey J, Wong J, Ong GB. A prospective study of operative risk factors in perforated duodenal ulcers. Ann Surg 1982;195:265–9.",
   "Svanes C, Lie RT, Svanes K, et al. Adverse effects of delayed treatment for perforated peptic ulcer. Ann Surg 1994;220:168–75.",
   "Fischer’s Mastery of Surgery, 6η (2012) και 7η (2019) έκδ. Wolters Kluwer — Perforated peptic ulcer.",
   "Townsend CM, et al. Sabiston Textbook of Surgery, 21η έκδ. Elsevier 2022, κεφ. 49.",
   "Cameron JL, Cameron AM. Current Surgical Therapy, 14η έκδ. Elsevier 2023 — Perforated duodenal ulcer.",
   "Herring W. Learning Radiology, 5η έκδ. Elsevier.",
   "An Internist’s Illustrated Guide to Gastrointestinal Surgery. Humana Press 2003."
  ],
  "pdf": "AP06_Boey_Diatrisi_Elkous.pdf"
 },
 {
  "id": "AP07",
  "order": 7,
  "kicker": "Πεπτικό · Στόμαχος · Καρκίνος γαστροοισοφαγικής συμβολής · Σύστημα 07",
  "title": "Ταξινόμηση Siewert–Stein",
  "subtitle": "Τοπογραφική ταξινόμηση (τύποι I, II, III) του αδενοκαρκινώματος της γαστροοισοφαγικής συμβολής: σταδιοποίηση, προσπέλαση, εκτομή και λεμφαδενεκτομή",
  "tags": [
   "Γαστροοισοφαγική συμβολή",
   "GEJ",
   "Siewert",
   "Οισοφαγογαστρεκτομή",
   "TNM",
   "JGCA"
  ],
  "summary": "<ul><li><b>Τι κάνει:</b> κατατάσσει τον καρκίνο της <b>γαστροοισοφαγικής συμβολής (GEJ)</b> με βάση τη θέση του <b>επικέντρου</b>.</li><li><b>Τύπος I:</b> 1–5 cm <b>πάνω</b> από τη GEJ (γαστροοισοφαγική συμβολή, gastroesophageal junction · άπω οισοφάγος, Barrett) → οισοφαγεκτομή, λεμφαδενεκτομή 2 πεδίων.</li><li><b>Τύπος II:</b> από 1 cm πάνω έως 2 cm κάτω (καρδία) → διήθηση οισοφάγου <b>≤ 3 cm: από την κοιλιά</b> · <b>&gt; 3 cm: από τον θώρακα</b>.</li><li><b>Τύπος III:</b> 2–5 cm <b>κάτω</b> (υποκαρδιακός στόμαχος) → ολική γαστρεκτομή + D2.</li><li><b>Σταδιοποίηση:</b> I και II με το TNM (όγκος – λεμφαδένες – μεταστάσεις, Tumour – Node – Metastasis) του <b>οισοφάγου</b>, III με του <b>στομάχου</b> (κανόνας των 2 cm).</li><li><b>Λογική:</b> όσο πιο χαμηλά ο όγκος, τόσο πιο <b>κοιλιακή</b> η λεμφική διασπορά (50% → 70% → 90%).</li></ul>",
  "intro": [
   {
    "title": "(α) Ανάγκη που εξυπηρετεί",
    "html": "<div>Τα αδενοκαρκινώματα της γαστροοισοφαγικής συμβολής (GEJ) αναπτύσσονται σε μια ανατομικά μεταβατική ζώνη 10 cm (5 cm πάνω έως 5 cm κάτω από την ανατομική συμβολή).</div><div>Ιστορικά, αυτή η «γκρίζα ζώνη» προκαλούσε σύγχυση ανάμεσα σε χειρουργούς ανώτερου πεπτικού και θωρακοχειρουργούς: οι όγκοι είχαν διαφορετική βιολογική συμπεριφορά, χειρότερη πρόγνωση από τον περιφερικό γαστρικό καρκίνο και αμφιλεγόμενη θεραπευτική στρατηγική.</div><div>Η ταξινόμηση <b>Siewert–Stein (1996)</b> δίνει ένα αντικειμενικό τοπογραφικό σύστημα που ξεχωρίζει ποιοι όγκοι αντιμετωπίζονται ως <b>αδενοκαρκίνωμα του άπω οισοφάγου</b> (Τύποι I και II) και ποιοι ως <b>υποκαρδιακός γαστρικός καρκίνος</b> (Τύπος III). Έτσι καθορίζει:</div><ul><li>τη χειρουργική προσπέλαση·</li><li>την έκταση της εκτομής (οισοφαγογαστρεκτομή ή ολική γαστρεκτομή)·</li><li>το πεδίο της λεμφαδενεκτομής.</li></ul>"
   },
   {
    "title": "(β) Πότε εφαρμόζεται",
    "html": "<div>Προθεραπευτικά, στην αρχική διαγνωστική ενδοσκόπηση (EGD [οισοφαγογαστροδωδεκαδακτυλοσκόπηση, esophagogastroduodenoscopy]) και στον ενδοσκοπικό υπερηχογράφο (EUS), μαζί με την αξονική τομογραφία, σε κάθε ασθενή με νεοδιαγνωσμένο αδενοκαρκίνωμα στην περιοχή της GEJ.</div><div>Ο τύπος πρέπει να οριστεί <b>πριν από κάθε θεραπεία</b>, γιατί υπαγορεύει στο ογκολογικό συμβούλιο:</div><ul><li>το πρωτόκολλο της προεγχειρητικής αγωγής (νεοεπικουρική χημειοακτινοθεραπεία ή περιεγχειρητική χημειοθεραπεία)·</li><li>τη χειρουργική προσπέλαση.</li></ul>"
   },
   {
    "title": "(γ) Πώς λειτουργεί",
    "html": "<div>Τρεις τύποι, με <b>μοναδικό κριτήριο τη θέση του επικέντρου</b> του όγκου ως προς την ανατομική GEJ (καρδία):</div><ul><li><b>Τύπος I:</b> όγκος του άπω οισοφάγου, με επίκεντρο <b>1–5 cm πάνω</b> από την ανατομική GEJ.</li><li><b>Τύπος II:</b> αληθές καρκίνωμα της καρδίας, με επίκεντρο από <b>1 cm πάνω έως 2 cm κάτω</b> από τη GEJ.</li><li><b>Τύπος III:</b> υποκαρδιακό γαστρικό καρκίνωμα, με επίκεντρο <b>2–5 cm κάτω</b> από τη GEJ, που διηθεί τη συμβολή και τον κατώτερο οισοφάγο από κάτω.</li></ul><div>Όταν ένας προχωρημένος όγκος ξεπερνά αυτά τα (αυθαίρετα) όρια, η κατάταξη γίνεται αυστηρά με βάση τη θέση του <b>επικέντρου</b> της μάζας.</div>"
   },
   {
    "title": "(δ) Παθοφυσιολογικοί παράγοντες που εξετάζει",
    "html": "<div>Η τοπογραφική διάκριση αντανακλά διαφορές στην αιτιοπαθογένεια και, κυρίως, στην κατεύθυνση της λεμφικής διασποράς.</div><ul><li><b>Αιτιοπαθογένεια:</b> ο <b>Τύπος I</b> αναπτύσσεται στον άπω οισοφάγο, σε έδαφος χρόνιας γαστροοισοφαγικής παλινδρόμησης (ΓΟΠΝ) και οισοφάγου Barrett, μέσω δυσπλασίας. Ο <b>Τύπος III</b> συμπεριφέρεται βιολογικά ως εγγύς γαστρικό αδενοκαρκίνωμα. Ο <b>Τύπος II</b>, στην ανατομική καρδία, βρίσκεται ενδιάμεσα.<div class=\"chain\"><b>ΓΟΠΝ (γαστροοισοφαγική παλινδρομική νόσος) → Barrett → δυσπλασία → αδενοκαρκίνωμα άπω οισοφάγου (Τύπος I)</b></div></li><li><b>Διπλή ή μονόδρομη λεμφική διασπορά:</b> το λεμφικό δίκτυο της GEJ αποχετεύεται και προς τα πάνω (οπίσθιο μεσοθωράκιο) και προς τα κάτω (κοιλιακός άξονας)· η αναλογία όμως αλλάζει με τον τύπο:<ul class=\"sublist\"><li><b>Τύπος I:</b> περίπου ισομερώς, ~50% μεσοθωράκιο και ~50% άνω κοιλία.</li><li><b>Τύπος II:</b> κυρίως κοιλιακοί λεμφαδένες (~70%: παρακαρδιακοί, ελάσσονος τόξου, αριστερής γαστρικής αρτηρίας) έναντι ~30% μεσοθωρακικών.</li><li><b>Τύπος III:</b> σχεδόν μόνο ενδοκοιλιακοί (~90%), σπάνια μεσοθωράκιο (~10%).</li></ul></li></ul><div>Άρα, όσο πιο περιφερικά βρίσκεται το επίκεντρο, τόσο πιο κοιλιακή είναι η διασπορά και τόσο πιο «γαστρική» πρέπει να είναι η εκτομή και η λεμφαδενεκτομή.</div><div class=\"chain\"><b>Περιφερικό επίκεντρο → κοιλιακή διασπορά → γαστρική εκτομή και D2</b></div>"
   }
  ],
  "blocks": [
   {
    "type": "heading",
    "number": 2,
    "text": "Ενσωματωμένες εικόνες βιβλιογραφίας και αναλυτική επεξήγηση"
   },
   {
    "type": "photo",
    "code": "AP07_IMG_01"
   },
   {
    "type": "photo",
    "code": "AP07_IMG_02"
   },
   {
    "type": "photo",
    "code": "AP07_IMG_03"
   },
   {
    "type": "photo",
    "code": "AP07_IMG_04"
   },
   {
    "type": "photo",
    "code": "AP07_IMG_05"
   },
   {
    "type": "photo",
    "code": "AP07_IMG_06"
   },
   {
    "type": "heading",
    "number": 3,
    "text": "Αναλυτικός πίνακας της ταξινόμησης Siewert–Stein (τύποι I, II, III)"
   },
   {
    "type": "paragraph",
    "html": "Σύνθεση από Textbook of Surgical Gastroenterology (Table 4), Cameron 14η έκδ. (Table 1), Sabiston 21η έκδ. και Fischer’s Mastery of Surgery 7η έκδ."
   },
   {
    "type": "table",
    "code": "AP07_TAB_01",
    "image": "images/AP07_TAB_01.png",
    "title": "Πίνακας 1. Οι τρεις τύποι Siewert",
    "head": [
     "Χαρακτηριστικό",
     "Τύπος I",
     "Τύπος II",
     "Τύπος III"
    ],
    "rows": [
     [
      "Θέση του επικέντρου",
      "1–5 cm πάνω από την ανατομική GEJ (άπω οισοφάγος)",
      "1 cm πάνω έως 2 cm κάτω από τη GEJ (αληθές καρκίνωμα της καρδίας)",
      "2–5 cm κάτω από τη GEJ (υποκαρδιακός στόμαχος)"
     ],
     [
      "Σταδιοποίηση (AJCC 8η έκδ.)",
      "Καρκίνος οισοφάγου",
      "Καρκίνος οισοφάγου (επίκεντρο ≤ 2 cm μέσα στον στόμαχο)",
      "Καρκίνος στομάχου (επίκεντρο &gt; 2 cm μέσα στον στόμαχο)"
     ],
     [
      "Κατανομή λεμφαδενικών μεταστάσεων",
      "~50% μεσοθωράκιο / ~50% άνω κοιλία",
      "~30% μεσοθωράκιο / ~70% άνω κοιλία (παρακαρδιακοί, έλασσον τόξο, LGA)",
      "~10% μεσοθωράκιο / ~90% ενδοκοιλιακοί"
     ],
     [
      "Εκτομή",
      "Υφολική οισοφαγεκτομή + γαστρικός σωλήνας",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Οισοφαγογαστρεκτομή (Ivor Lewis/THE)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ή εκτεταμένη ολική γαστρεκτομή + άπω οισοφαγεκτομή (διήθηση οισοφάγου ≤ 3 cm)</span></div>",
      "Ολική γαστρεκτομή + άπω οισοφαγεκτομή (αρνητικό εγγύς όριο) + Roux-en-Y"
     ],
     [
      "Προσπέλαση",
      "Διαθωρακική (Ivor Lewis / McKeown) για λεμφαδενεκτομή 2 πεδίων ή διαδιαφραγματική (Orringer)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Διαδιαφραγματική / διακοιλιακή (διάνοιξη του τρήματος)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>θωρακοτομή σε διήθηση οισοφάγου &gt; 1,5–3 cm</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Διακοιλιακή (διάνοιξη του διαφραγματικού τρήματος)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>σπανιότερα θωρακοτομή</span></div>"
     ],
     [
      "Λεμφαδενεκτομή",
      "2 πεδίων: κάτω/μέσο οπίσθιο μεσοθωράκιο + άνω κοιλία (παρακαρδιακοί, έλασσον τόξο, LGA)",
      "Κοιλιακή D2 (σταθμοί 7, 9, 11, 8, παρακαρδιακοί, έλασσον τόξο) + κάτω οπίσθιο μεσοθωράκιο",
      "Τυπική γαστρική D2 + κάτω οπίσθιο μεσοθωράκιο"
     ],
     [
      "Προεγχειρητική αγωγή (≥ T2 ή N+)",
      "NACRT (CROSS) ή περιεγχειρητική ΧΘ",
      "NACRT (CROSS) ή περιεγχειρητική ΧΘ (κατά το πρωτόκολλο του κέντρου)",
      "Περιεγχειρητική ΧΘ (όπως στον γαστρικό καρκίνο)"
     ]
    ],
    "risk": [
     null,
     null,
     null,
     null,
     null,
     null,
     null
    ],
    "tableHtml": "<div class=\"tblock\"><div class=\"tcap\">Πίνακας 1. Οι τρεις τύποι Siewert</div><table class=\"\"><colgroup><col style=\"width:19%\"><col style=\"width:27%\"><col style=\"width:27%\"><col style=\"width:27%\"></colgroup><thead><tr><th>Χαρακτηριστικό</th><th>Τύπος I</th><th>Τύπος II</th><th>Τύπος III</th></tr></thead><tbody><tr><td>Θέση του επικέντρου</td><td>1–5 cm πάνω από την ανατομική GEJ (άπω οισοφάγος)</td><td>1 cm πάνω έως 2 cm κάτω από τη GEJ (αληθές καρκίνωμα της καρδίας)</td><td>2–5 cm κάτω από τη GEJ (υποκαρδιακός στόμαχος)</td></tr><tr><td>Σταδιοποίηση (AJCC 8η έκδ.)</td><td>Καρκίνος οισοφάγου</td><td>Καρκίνος οισοφάγου (επίκεντρο ≤ 2 cm μέσα στον στόμαχο)</td><td>Καρκίνος στομάχου (επίκεντρο &gt; 2 cm μέσα στον στόμαχο)</td></tr><tr><td>Κατανομή λεμφαδενικών μεταστάσεων</td><td>~50% μεσοθωράκιο / ~50% άνω κοιλία</td><td>~30% μεσοθωράκιο / ~70% άνω κοιλία (παρακαρδιακοί, έλασσον τόξο, LGA)</td><td>~10% μεσοθωράκιο / ~90% ενδοκοιλιακοί</td></tr><tr><td>Εκτομή</td><td>Υφολική οισοφαγεκτομή + γαστρικός σωλήνας</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Οισοφαγογαστρεκτομή (Ivor Lewis/THE)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ή εκτεταμένη ολική γαστρεκτομή + άπω οισοφαγεκτομή (διήθηση οισοφάγου ≤ 3 cm)</span></div></td><td>Ολική γαστρεκτομή + άπω οισοφαγεκτομή (αρνητικό εγγύς όριο) + Roux-en-Y</td></tr><tr><td>Προσπέλαση</td><td>Διαθωρακική (Ivor Lewis / McKeown) για λεμφαδενεκτομή 2 πεδίων ή διαδιαφραγματική (Orringer)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Διαδιαφραγματική / διακοιλιακή (διάνοιξη του τρήματος)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>θωρακοτομή σε διήθηση οισοφάγου &gt; 1,5–3 cm</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Διακοιλιακή (διάνοιξη του διαφραγματικού τρήματος)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>σπανιότερα θωρακοτομή</span></div></td></tr><tr><td>Λεμφαδενεκτομή</td><td>2 πεδίων: κάτω/μέσο οπίσθιο μεσοθωράκιο + άνω κοιλία (παρακαρδιακοί, έλασσον τόξο, LGA)</td><td>Κοιλιακή D2 (σταθμοί 7, 9, 11, 8, παρακαρδιακοί, έλασσον τόξο) + κάτω οπίσθιο μεσοθωράκιο</td><td>Τυπική γαστρική D2 + κάτω οπίσθιο μεσοθωράκιο</td></tr><tr><td>Προεγχειρητική αγωγή (≥ T2 ή N+)</td><td>NACRT (CROSS) ή περιεγχειρητική ΧΘ</td><td>NACRT (CROSS) ή περιεγχειρητική ΧΘ (κατά το πρωτόκολλο του κέντρου)</td><td>Περιεγχειρητική ΧΘ (όπως στον γαστρικό καρκίνο)</td></tr></tbody></table><div class=\"abl\"><b>Συντομογραφίες:</b> <b>AJCC:</b> Αμερικανική Μικτή Επιτροπή για τον Καρκίνο (American Joint Committee on Cancer) · <b>CROSS:</b> μελέτη CROSS: προεγχειρητική χημειοακτινοθεραπεία στον καρκίνο οισοφάγου (ChemoRadiotherapy for Oesophageal cancer followed by Surgery Study) · <b>GEJ:</b> γαστροοισοφαγική συμβολή (gastroesophageal junction) · <b>LGA:</b> αριστερή γαστρική αρτηρία (left gastric artery) · <b>NACRT:</b> νεοεπικουρική χημειοακτινοθεραπεία (neoadjuvant chemoradiotherapy) · <b>THE:</b> διαδιαφραγματική οισοφαγεκτομή (transhiatal esophagectomy) · <b>ΧΘ:</b> χημειοθεραπεία</div></div>",
    "abbreviationsLegend": "Πίνακας 1. Οι τρεις τύποι Siewert"
   },
   {
    "type": "table",
    "code": "AP07_TAB_02",
    "image": "images/AP07_TAB_02.png",
    "title": "Πίνακας 2. Κατηγορίες ανά κατεύθυνση θεραπείας",
    "head": [
     "Τύπος",
     "Αντιμετωπίζεται ως",
     "Κύρια επέμβαση"
    ],
    "rows": [
     [
      "Τύπος I",
      "Καρκίνος οισοφάγου",
      "Οισοφαγεκτομή με λεμφαδενεκτομή 2 πεδίων"
     ],
     [
      "Τύπος II",
      "Καρκίνος οισοφάγου (επίκεντρο ≤ 2 cm στον στόμαχο)",
      "Ανάλογα με τη διήθηση του οισοφάγου: οισοφαγογαστρεκτομή ή διακοιλιακή ολική γαστρεκτομή + D2"
     ],
     [
      "Τύπος III",
      "Καρκίνος στομάχου",
      "Εκτεταμένη ολική γαστρεκτομή + D2"
     ]
    ],
    "risk": [
     "lo",
     "mid",
     "hi"
    ],
    "tableHtml": "<div class=\"tblock\"><div class=\"tcap\">Πίνακας 2. Κατηγορίες ανά κατεύθυνση θεραπείας</div><table class=\"\"><colgroup><col style=\"width:14%\"><col style=\"width:30%\"><col style=\"width:56%\"></colgroup><thead><tr><th>Τύπος</th><th>Αντιμετωπίζεται ως</th><th>Κύρια επέμβαση</th></tr></thead><tbody><tr class=\"lo\"><td>Τύπος I</td><td>Καρκίνος οισοφάγου</td><td>Οισοφαγεκτομή με λεμφαδενεκτομή 2 πεδίων</td></tr><tr class=\"mid\"><td>Τύπος II</td><td>Καρκίνος οισοφάγου (επίκεντρο ≤ 2 cm στον στόμαχο)</td><td>Ανάλογα με τη διήθηση του οισοφάγου: οισοφαγογαστρεκτομή ή διακοιλιακή ολική γαστρεκτομή + D2</td></tr><tr class=\"hi\"><td>Τύπος III</td><td>Καρκίνος στομάχου</td><td>Εκτεταμένη ολική γαστρεκτομή + D2</td></tr></tbody></table></div>",
    "abbreviationsLegend": "Πίνακας 2. Κατηγορίες ανά κατεύθυνση θεραπείας"
   },
   {
    "type": "paragraph",
    "html": "Στον Πίνακα 2 τα χρώματα δεν δείχνουν κίνδυνο αλλά την κατεύθυνση: <b>πράσινο</b> οισοφαγική, <b>κίτρινο</b> ενδιάμεση, <b>κόκκινο</b> γαστρική χειρουργική (ο Τύπος III έχει και τη βαρύτερη πρόγνωση)."
   },
   {
    "type": "chart",
    "code": "AP07_CHART_01",
    "image": "images/AP07_CHART_01.png",
    "caption": "<b>Γράφημα 1.</b> Κατανομή των λεμφαδενικών μεταστάσεων (μεσοθωράκιο έναντι κοιλίας) ανά τύπο Siewert, κατά προσέγγιση, όπως στο κείμενο.",
    "abbreviationsLegend": "Γράφημα 1. Κατανομή των λεμφαδενικών μεταστάσεων (μεσοθωράκιο έναντι κοιλίας) ανά τύπο Siewert, κατά προσέγγιση, όπως στο κείμενο."
   },
   {
    "type": "heading",
    "number": 4,
    "text": "Αλγόριθμος διαχείρισης βάσει της ταξινόμησης Siewert–Stein"
   },
   {
    "type": "algorithm",
    "code": "AP07_DIAG_01",
    "image": "images/AP07_DIAG_01.png",
    "caption": "<b>Αλγόριθμος 1.</b> Από την ενδοσκοπική και απεικονιστική σταδιοποίηση στον τύπο Siewert και στη θεραπευτική στρατηγική.",
    "abbreviationsLegend": "Αλγόριθμος 1. Από την ενδοσκοπική και απεικονιστική σταδιοποίηση στον τύπο Siewert και στη θεραπευτική στρατηγική."
   },
   {
    "type": "heading",
    "number": 5,
    "text": "Πίνακας αποτελεσμάτων και κλινικού χειρισμού"
   },
   {
    "type": "paragraph",
    "html": "Τα δεδομένα επιβίωσης και ορίων προέρχονται από τις σειρές και μελέτες που αναφέρει το κείμενο (Siewert 2000, Hasegawa 2010, CROSS [μελέτη CROSS: προεγχειρητική χημειοακτινοθεραπεία στον καρκίνο οισοφάγου, ChemoRadiotherapy for Oesophageal cancer followed by Surgery Study] 2012, Barbour 2007, Mine 2013–2014)."
   },
   {
    "type": "table",
    "code": "AP07_TAB_03",
    "image": "images/AP07_TAB_03.png",
    "title": "Πίνακας 3. Αποτελέσματα και χειρισμός",
    "head": [
     "Κλινικό / χειρουργικό δεδομένο",
     "Αναφερόμενα ποσοστά και ευρήματα",
     "Κλινικός και ογκολογικός χειρισμός"
    ],
    "rows": [
     [
      "Συνολική επιβίωση GEJ (Siewert 2000, n = 1.002)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>5ετής 32,3%</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>10ετής 24,3%</span></div>",
      "Πολυπαραγοντική θεραπεία (NACRT / περιεγχειρητική ΧΘ) σε όλα τα τοπικά προχωρημένα στάδια"
     ],
     [
      "Επιβίωση Τύπου II έναντι III (Hasegawa 2010)",
      "5ετής: Τύπος II 44,2% έναντι Τύπος III 31%",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Ο Τύπος III έχει βαρύτερη πρόγνωση</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>τυπική D2 και συστηματική περιεγχειρητική ΧΘ</span></div>"
     ],
     [
      "Νεοεπικουρική χημειοακτινοθεραπεία (CROSS, van Hagen 2012)",
      "Διάμεση συνολική επιβίωση 49,4 μήνες με NACRT (3ετής 57%–61%, Blom 2013)",
      "Πρότυπο φροντίδας στον τοπικά προχωρημένο (T3/N1) καρκίνο οισοφάγου και Τύπου I–II"
     ],
     [
      "Επάρκεια του εγγύς οισοφαγικού ορίου",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Barbour 2007:</span></div><div class=\"cb l1\"><span class=\"mk\">○</span><span>5 cm in vivo (3,8 cm ex vivo)</span></div><div class=\"cb l1\"><span class=\"mk\">○</span><span>ανεξάρτητος προγνωστικός παράγοντας</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Mine 2013: 28 mm in vivo (20 mm ex vivo) αρκούν στους Τύπους II και III</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Στους II/III όριο ~3 cm επιτυγχάνεται διακοιλιακά/διαδιαφραγματικά</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>με υποχρεωτική ταχεία βιοψία</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>χωρίς τη νοσηρότητα της θωρακοτομής</span></div>"
     ],
     [
      "Προσβολή άνω/μέσων θωρακικών λεμφαδένων (Mine 2014)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Εγγύς άκρο κάτω από το τρήμα της ΚΚΦ: 0%</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>πάνω από αυτό: &gt; 35%</span></div>",
      "Η σχέση με το τρήμα της ΚΚΦ στην αξονική καθορίζει αν χρειάζεται άνω/μέση μεσοθωρακική λεμφαδενεκτομή"
     ],
     [
      "Διακοιλιακή έναντι αριστερής θωρακοκοιλιακής (Τύποι II/III, ≤ 3 cm)",
      "Καμία διαφορά στη μακροπρόθεσμη επιβίωση (ιαπωνική τυχαιοποιημένη μελέτη)",
      "Σε διήθηση οισοφάγου ≤ 3 cm προτιμάται η διακοιλιακή προσπέλαση με διάνοιξη του τρήματος"
     ],
     [
      "Μικρή ενδοσκοπική νόσος (cT1a N0 ≤ 2 cm)",
      "Ελάχιστος κίνδυνος λεμφαδενικών μεταστάσεων στον T1a έναντι 30%–50% στον T1b",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>T1a: EMR + εκρίζωση του υπόλοιπου Barrett (RFA)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>T1b: χειρουργική εκτομή με λεμφαδενεκτομή</span></div>"
     ]
    ],
    "risk": [
     "mid",
     "hi",
     "lo",
     "mid",
     "hi",
     "lo",
     "lo"
    ],
    "tableHtml": "<div class=\"tblock\"><div class=\"tcap\">Πίνακας 3. Αποτελέσματα και χειρισμός</div><table class=\"\"><colgroup><col style=\"width:24%\"><col style=\"width:37%\"><col style=\"width:39%\"></colgroup><thead><tr><th>Κλινικό / χειρουργικό δεδομένο</th><th>Αναφερόμενα ποσοστά και ευρήματα</th><th>Κλινικός και ογκολογικός χειρισμός</th></tr></thead><tbody><tr class=\"mid\"><td>Συνολική επιβίωση GEJ (Siewert 2000, n = 1.002)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>5ετής 32,3%</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>10ετής 24,3%</span></div></td><td>Πολυπαραγοντική θεραπεία (NACRT / περιεγχειρητική ΧΘ) σε όλα τα τοπικά προχωρημένα στάδια</td></tr><tr class=\"hi\"><td>Επιβίωση Τύπου II έναντι III (Hasegawa 2010)</td><td>5ετής: Τύπος II 44,2% έναντι Τύπος III 31%</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Ο Τύπος III έχει βαρύτερη πρόγνωση</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>τυπική D2 και συστηματική περιεγχειρητική ΧΘ</span></div></td></tr><tr class=\"lo\"><td>Νεοεπικουρική χημειοακτινοθεραπεία (CROSS, van Hagen 2012)</td><td>Διάμεση συνολική επιβίωση 49,4 μήνες με NACRT (3ετής 57%–61%, Blom 2013)</td><td>Πρότυπο φροντίδας στον τοπικά προχωρημένο (T3/N1) καρκίνο οισοφάγου και Τύπου I–II</td></tr><tr class=\"mid\"><td>Επάρκεια του εγγύς οισοφαγικού ορίου</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Barbour 2007:</span></div><div class=\"cb l1\"><span class=\"mk\">○</span><span>5 cm in vivo (3,8 cm ex vivo)</span></div><div class=\"cb l1\"><span class=\"mk\">○</span><span>ανεξάρτητος προγνωστικός παράγοντας</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Mine 2013: 28 mm in vivo (20 mm ex vivo) αρκούν στους Τύπους II και III</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Στους II/III όριο ~3 cm επιτυγχάνεται διακοιλιακά/διαδιαφραγματικά</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>με υποχρεωτική ταχεία βιοψία</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>χωρίς τη νοσηρότητα της θωρακοτομής</span></div></td></tr><tr class=\"hi\"><td>Προσβολή άνω/μέσων θωρακικών λεμφαδένων (Mine 2014)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Εγγύς άκρο κάτω από το τρήμα της ΚΚΦ: 0%</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>πάνω από αυτό: &gt; 35%</span></div></td><td>Η σχέση με το τρήμα της ΚΚΦ στην αξονική καθορίζει αν χρειάζεται άνω/μέση μεσοθωρακική λεμφαδενεκτομή</td></tr><tr class=\"lo\"><td>Διακοιλιακή έναντι αριστερής θωρακοκοιλιακής (Τύποι II/III, ≤ 3 cm)</td><td>Καμία διαφορά στη μακροπρόθεσμη επιβίωση (ιαπωνική τυχαιοποιημένη μελέτη)</td><td>Σε διήθηση οισοφάγου ≤ 3 cm προτιμάται η διακοιλιακή προσπέλαση με διάνοιξη του τρήματος</td></tr><tr class=\"lo\"><td>Μικρή ενδοσκοπική νόσος (cT1a N0 ≤ 2 cm)</td><td>Ελάχιστος κίνδυνος λεμφαδενικών μεταστάσεων στον T1a έναντι 30%–50% στον T1b</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>T1a: EMR + εκρίζωση του υπόλοιπου Barrett (RFA)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>T1b: χειρουργική εκτομή με λεμφαδενεκτομή</span></div></td></tr></tbody></table><div class=\"abl\"><b>Συντομογραφίες:</b> <b>CROSS:</b> μελέτη CROSS: προεγχειρητική χημειοακτινοθεραπεία στον καρκίνο οισοφάγου (ChemoRadiotherapy for Oesophageal cancer followed by Surgery Study) · <b>EMR:</b> ενδοσκοπική βλεννογονεκτομή (endoscopic mucosal resection) · <b>GEJ:</b> γαστροοισοφαγική συμβολή (gastroesophageal junction) · <b>NACRT:</b> νεοεπικουρική χημειοακτινοθεραπεία (neoadjuvant chemoradiotherapy) · <b>RFA:</b> καυτηρίαση με ραδιοσυχνότητες (radiofrequency ablation) · <b>ΚΚΦ:</b> κάτω κοίλη φλέβα · <b>ΧΘ:</b> χημειοθεραπεία</div></div>",
    "abbreviationsLegend": "Πίνακας 3. Αποτελέσματα και χειρισμός"
   },
   {
    "type": "chart",
    "code": "AP07_CHART_02",
    "image": "images/AP07_CHART_02.png",
    "caption": "<b>Γράφημα 2.</b> Επιβίωση στο αδενοκαρκίνωμα της GEJ: συνολικά (Siewert 2000) και ανά τύπο (Hasegawa 2010).",
    "abbreviationsLegend": "Γράφημα 2. Επιβίωση στο αδενοκαρκίνωμα της GEJ: συνολικά (Siewert 2000) και ανά τύπο (Hasegawa 2010)."
   },
   {
    "type": "heading",
    "number": 6,
    "text": "Σχολιασμός αποτελεσμάτων και χειρισμός του ασθενούς"
   },
   {
    "type": "paragraph",
    "html": "<div><b>Η «μάχη» των προσπελάσεων στον Τύπο II.</b> Ο Τύπος II είναι το κύριο πεδίο συζήτησης θωρακοχειρουργών και χειρουργών πεπτικού. Το δίλημμα (οισοφαγογαστρεκτομή ή εκτεταμένη ολική γαστρεκτομή) λύνεται με την <b>έκταση της διήθησης του οισοφάγου</b>:</div><ul><li><b>&gt; 1,5–3 cm</b> (ή εγγύς άκρο πάνω από το τρήμα της ΚΚΦ [κάτω κοίλη φλέβα] στην αξονική): η διακοιλιακή παρασκευή δεν εξασφαλίζει ασφαλές όριο (2,8–5 cm) ούτε μεσοθωρακικό καθαρισμό → διαθωρακική οισοφαγογαστρεκτομή (Ivor Lewis).</li><li><b>≤ 3 cm:</b> η διακοιλιακή εκτεταμένη ολική γαστρεκτομή (ευρεία διάνοιξη των σκελών του διαφράγματος + ταχεία βιοψία του εγγύς ορίου) δίνει ισοδύναμη επιβίωση, χωρίς τη νοσηρότητα της θωρακοτομής (ιαπωνική τυχαιοποιημένη μελέτη).</li></ul>"
   },
   {
    "type": "paragraph",
    "html": "<b>Γιατί η D2 είναι κρίσιμη στους Τύπους II και III.</b> Οι Τύποι II (~70%) και III (~90%) αποχετεύονται κυρίως σε ενδοκοιλιακούς λεμφαδένες (παρακαρδιακοί, έλασσον τόξο, αριστερή γαστρική — σταθμός 7, κοιλιακός άξονας — 9, εγγύς σπληνική — 11). Αν παραλειφθεί η κοιλιακή D2 κατά την οισοφαγογαστρεκτομή, η ογκολογική εκτομή μένει ατελής."
   },
   {
    "type": "paragraph",
    "html": "<b>Ταξινόμηση πριν από τη νεοεπικουρική θεραπεία και ανακατασκευή.</b> Στην αρχική EGD καταγράφονται η ακριβής απόσταση του επικέντρου από τους τομείς και από τη GEJ και η έκταση του Barrett (κριτήρια Πράγας), γιατί μετά τη χημειοακτινοθεραπεία η ίνωση και η συρρίκνωση του όγκου κάνουν αδύνατη την αναδρομική ταξινόμηση. Σε κάθε γαστρεκτομή για Siewert II/III, η Roux-en-Y υπερέχει της απλής οισοφαγογαστροστομίας ή της Billroth II, γιατί αποτρέπει τη χολική παλινδρόμηση και την οισοφαγίτιδα."
   },
   {
    "type": "heading",
    "number": 7,
    "text": "Πώς συνδυάζεται η ταξινόμηση Siewert–Stein με τα άλλα συστήματα"
   },
   {
    "type": "paragraph",
    "html": "Η Siewert–Stein είναι ο τοπογραφικός «τροχονόμος» της γαστροοισοφαγικής συμβολής και συνδέεται άμεσα με τέσσερα συστήματα."
   },
   {
    "type": "subheading",
    "text": "Α. Siewert–Stein + TNM (AJCC 8η έκδοση, 2017)"
   },
   {
    "type": "paragraph",
    "html": "<div>Η 8η έκδοση ενσωμάτωσε τον κανόνα των 2 cm:</div><ul><li>Επίκεντρο <b>≤ 2 cm</b> μέσα στον εγγύς στόμαχο (Siewert I και II) → <b>TNM του οισοφάγου</b> (N1: 1–2, N2: 3–6, N3: ≥ 7 λεμφαδένες· περιοχικοί σταθμοί από τον κοιλιακό άξονα έως την παρατραχειακή χώρα).</li><li>Επίκεντρο <b>&gt; 2 cm</b> μέσα στον στόμαχο (Siewert III) → <b>TNM του στομάχου</b> (N3a: 7–15, N3b: ≥ 16 λεμφαδένες).</li></ul>"
   },
   {
    "type": "subheading",
    "text": "Β. Siewert–Stein + ιαπωνική ταξινόμηση JGCA (λεμφαδενεκτομή D1, D1+, D2)"
   },
   {
    "type": "paragraph",
    "html": "Καθορίζει το εύρος της κοιλιακής λεμφαδενεκτομής: στον Τύπο I αρκούν οι παρακαρδιακοί, το έλασσον τόξο και η αριστερή γαστρική (μαζί με τα 2 πεδία του μεσοθωρακίου)· στους Τύπους II και III απαιτείται πλήρης κοιλιακή D2 κατά JGCA (Ιαπωνική Εταιρεία Γαστρικού Καρκίνου, Japanese Gastric Cancer Association · σταθμοί 7, 8a, 9, 11p)."
   },
   {
    "type": "subheading",
    "text": "Γ. Siewert–Stein + ενδοσκοπική ταξινόμηση Παρίσι και κριτήρια Πράγας (Barrett)"
   },
   {
    "type": "paragraph",
    "html": "Στις πρώιμες επιφανειακές βλάβες (cT1a), η θέση κατά Siewert, η μορφολογία κατά Παρίσι (επηρμένες ή εμβυθισμένες) και η έκταση του Barrett καθορίζουν αν αρκεί η EMR (ενδοσκοπική βλεννογονεκτομή, endoscopic mucosal resection)/ESD (ενδοσκοπική υποβλεννογόνια διατομή, endoscopic submucosal dissection · με θερμοκαυτηρίαση RFA [καυτηρίαση με ραδιοσυχνότητες, radiofrequency ablation] του υπόλοιπου Barrett στον Τύπο I) ή αν χρειάζεται ριζική εκτομή (T1b, πτωχή διαφοροποίηση, LVI [λεμφαγγειακή διήθηση, lymphovascular invasion]+)."
   },
   {
    "type": "subheading",
    "text": "Δ. Siewert–Stein + επιλογή επέμβασης"
   },
   {
    "type": "paragraph",
    "html": "Οδηγεί απευθείας στην επιλογή ανάμεσα στις τεχνικές οισοφαγογαστρεκτομής — Ivor Lewis για τον Τύπο I και τον εκτεταμένο Τύπο II, διαδιαφραγματική (THE) σε ασθενείς με αναπνευστική επιβάρυνση — και στην εκτεταμένη ολική γαστρεκτομή με Roux-en-Y (Τύπος III και Τύπος II με διήθηση οισοφάγου ≤ 3 cm)."
   },
   {
    "type": "redFlags",
    "title": "Red flags — σημεία κινδύνου",
    "html": "<ul><li><b>Ο τύπος ορίζεται ΠΡΙΝ από τη νεοεπικουρική θεραπεία:</b> μετά η ίνωση κάνει την ταξινόμηση αδύνατη.</li><li><b>Διήθηση οισοφάγου &gt; 3 cm ή εγγύς άκρο πάνω από το τρήμα της ΚΚΦ</b> → διαθωρακική προσπέλαση (κίνδυνος θετικού ορίου και μεσοθωρακικών λεμφαδένων &gt; 35%).</li><li><b>Πάντα ταχεία βιοψία του εγγύς ορίου</b> στη διακοιλιακή εκτομή (στόχος ≥ 2,8 cm in vivo).</li><li><b>cT2+ ή N+ στους II/III</b> → διαγνωστική λαπαροσκόπηση για αποκλεισμό περιτοναϊκής διασποράς.</li></ul>"
   },
   {
    "type": "keyPoints",
    "title": "Κλινικά σημεία-κλειδιά",
    "html": "<ul><li><b>I = οισοφάγος · II = καρδία · III = στόμαχος</b> — κανόνας των <b>2 cm</b> για το TNM.</li><li>Διασπορά προς την κοιλιά: <b>50% → 70% → 90%</b>.</li><li>Τύπος II: <b>≤ 3 cm διήθηση → από την κοιλιά · &gt; 3 cm → από τον θώρακα</b>.</li></ul>"
   }
  ],
  "verification": [
   {
    "type": "ok",
    "text": "Όρια των τύπων (I: 1–5 cm πάνω, II: 1 cm πάνω έως 2 cm κάτω, III: 2–5 cm κάτω): σύμφωνα με Siewert JR, Stein HJ, Br J Surg 1998."
   },
   {
    "type": "ok",
    "text": "Κανόνας των 2 cm της AJCC (Αμερικανική Μικτή Επιτροπή για τον Καρκίνο, American Joint Committee on Cancer) 8ης έκδοσης και κατηγορίες N οισοφάγου (1–2 / 3–6 / ≥ 7) και στομάχου (N3a 7–15, N3b ≥ 16): σύμφωνα με AJCC Cancer Staging Manual, 8η έκδ., 2017."
   },
   {
    "type": "ok",
    "text": "CROSS: διάμεση επιβίωση 49,4 έναντι 24,0 μηνών (van Hagen P και συν., N Engl J Med 2012)."
   },
   {
    "type": "ok",
    "text": "Ιαπωνική τυχαιοποιημένη μελέτη (JCOG [Ιαπωνική Ομάδα Κλινικής Ογκολογίας, Japan Clinical Oncology Group] 9502, Sasako 2006): η αριστερή θωρακοκοιλιακή προσπέλαση δεν βελτίωσε την επιβίωση σε διήθηση οισοφάγου ≤ 3 cm και αύξησε τη νοσηρότητα."
   },
   {
    "type": "note",
    "text": "Τα ποσοστά κατανομής λεμφαδενικών μεταστάσεων (50/50, 30/70, 10/90) είναι κατά προσέγγιση, όπως στο κείμενο· οι σειρές διαφέρουν."
   },
   {
    "type": "note",
    "text": "Η «Εικόνα Βιβλίου» 2 και 4 ανέφεραν από 2 στοιχεία· έγιναν 6 θέσεις εικόνων."
   },
   {
    "type": "note",
    "text": "Το κείμενο αριθμούσε το σύστημα ως «7ο»· κρατήθηκε ο αριθμός 7 της λίστας του NotebookLM. Αφαιρέθηκαν οι αριθμοί παραπομπών και η τελική ερώτηση."
   }
  ],
  "abbreviations": [
   {
    "abbr": "AJCC",
    "full": "Αμερικανική Μικτή Επιτροπή για τον Καρκίνο (American Joint Committee on Cancer)"
   },
   {
    "abbr": "CROSS",
    "full": "μελέτη CROSS: προεγχειρητική χημειοακτινοθεραπεία στον καρκίνο οισοφάγου (ChemoRadiotherapy for Oesophageal cancer followed by Surgery Study)"
   },
   {
    "abbr": "ECF",
    "full": "σχήμα χημειοθεραπείας επιρουβικίνη, σισπλατίνη, 5-φθοριοουρακίλη"
   },
   {
    "abbr": "EGD",
    "full": "οισοφαγογαστροδωδεκαδακτυλοσκόπηση (esophagogastroduodenoscopy)"
   },
   {
    "abbr": "EMR",
    "full": "ενδοσκοπική βλεννογονεκτομή (endoscopic mucosal resection)"
   },
   {
    "abbr": "ESD",
    "full": "ενδοσκοπική υποβλεννογόνια διατομή (endoscopic submucosal dissection)"
   },
   {
    "abbr": "EUS",
    "full": "ενδοσκοπικός υπέρηχος (endoscopic ultrasound)"
   },
   {
    "abbr": "FLOT",
    "full": "σχήμα χημειοθεραπείας 5-φθοριοουρακίλη, λευκοβορίνη, οξαλιπλατίνη, δοσεταξέλη"
   },
   {
    "abbr": "GEJ",
    "full": "γαστροοισοφαγική συμβολή (gastroesophageal junction)"
   },
   {
    "abbr": "JCOG",
    "full": "Ιαπωνική Ομάδα Κλινικής Ογκολογίας (Japan Clinical Oncology Group)"
   },
   {
    "abbr": "JGCA",
    "full": "Ιαπωνική Εταιρεία Γαστρικού Καρκίνου (Japanese Gastric Cancer Association)"
   },
   {
    "abbr": "LGA",
    "full": "αριστερή γαστρική αρτηρία (left gastric artery)"
   },
   {
    "abbr": "LVI",
    "full": "λεμφαγγειακή διήθηση (lymphovascular invasion)"
   },
   {
    "abbr": "NACRT",
    "full": "νεοεπικουρική χημειοακτινοθεραπεία (neoadjuvant chemoradiotherapy)"
   },
   {
    "abbr": "PET",
    "full": "τομογραφία εκπομπής ποζιτρονίων"
   },
   {
    "abbr": "pTNM",
    "full": "παθολογοανατομική σταδιοποίηση TNM"
   },
   {
    "abbr": "RFA",
    "full": "καυτηρίαση με ραδιοσυχνότητες (radiofrequency ablation)"
   },
   {
    "abbr": "THE",
    "full": "διαδιαφραγματική οισοφαγεκτομή (transhiatal esophagectomy)"
   },
   {
    "abbr": "TNM",
    "full": "όγκος – λεμφαδένες – μεταστάσεις (Tumour – Node – Metastasis)"
   },
   {
    "abbr": "ΓΟΠΝ",
    "full": "γαστροοισοφαγική παλινδρομική νόσος"
   },
   {
    "abbr": "ΚΚΦ",
    "full": "κάτω κοίλη φλέβα"
   },
   {
    "abbr": "ΧΘ",
    "full": "χημειοθεραπεία"
   }
  ],
  "sources": [
   "Siewert JR, Stein HJ. Classification of adenocarcinoma of the oesophagogastric junction. Br J Surg 1998;85:1457–9.",
   "Siewert JR, Feith M, Werner M, Stein HJ. Adenocarcinoma of the esophagogastric junction: results of surgical therapy based on anatomical/topographic classification in 1,002 consecutive patients. Ann Surg 2000;232:353–61.",
   "van Hagen P, et al. Preoperative chemoradiotherapy for esophageal or junctional cancer (CROSS). N Engl J Med 2012;366:2074–84.",
   "Sasako M, et al. Left thoracoabdominal approach versus abdominal-transhiatal approach for gastric cancer of the cardia or subcardia (JCOG9502). Lancet Oncol 2006;7:644–51.",
   "Amin MB, et al. AJCC Cancer Staging Manual, 8η έκδ. Springer 2017.",
   "ΑΠΘ Γενική Χειρουργική, 2η έκδ. 2017, κεφ. 21.",
   "Fischer’s Mastery of Surgery, 6η και 7η έκδ. Wolters Kluwer.",
   "Textbook of Surgical Gastroenterology. Jaypee 2016.",
   "Cameron JL, Cameron AM. Current Surgical Therapy, 14η έκδ. Elsevier 2023."
  ],
  "pdf": "AP07_Siewert_Stein_GEJ.pdf"
 },
 {
  "id": "AP08",
  "order": 8,
  "kicker": "Πεπτικό · Στόμαχος · Γαστρικός καρκίνος · Σύστημα 08",
  "title": "Σύστημα σταδιοποίησης TNM (AJCC/UICC 8η έκδοση)",
  "subtitle": "Γαστρικός καρκίνος: βάθος διήθησης (T), αριθμός διηθημένων λεμφαδένων (N), απομακρυσμένες μεταστάσεις (M) — πρόγνωση και θεραπευτική στρατηγική",
  "tags": [
   "Γαστρικός καρκίνος",
   "TNM",
   "AJCC 8η έκδοση",
   "Λεμφαδενεκτομή",
   "Περιεγχειρητική ΧΘ"
  ],
  "summary": "<ul><li><b>Τι κάνει:</b> κοινή διεθνής «γλώσσα» για την <b>πρόγνωση</b> και τη <b>θεραπεία</b> του γαστρικού καρκίνου.</li><li><b>T = πόσο βαθιά:</b> T1a βλεννογόνος · T1b υποβλεννογόνιος · T2 μυϊκός · T3 υπορογόνιος · T4a ορογόνος · T4b γειτονικά όργανα.</li><li><b>N = πόσοι λεμφαδένες:</b> N1 1–2 · N2 3–6 · N3a 7–15 · N3b ≥ 16 → χρειάζεται εξέταση <b>≥ 16 λεμφαδένων</b>.</li><li><b>M = μεταστάσεις:</b> ήπαρ, πνεύμονες, περιτόναιο, <b>θετική κυτταρολογία</b>.</li><li><b>Θεραπεία:</b> T1a N0 → <b>ενδοσκοπική εκτομή</b> · ≥ T2 ή N+ → <b>περιεγχειρητική ΧΘ (χημειοθεραπεία) + R0 γαστρεκτομή + D2</b> · M1 → συστηματική ΧΘ.</li><li><b>Πρόγνωση:</b> 5ετής επιβίωση από <b>&gt; 90%</b> (πρώιμος) έως <b>3%–5%</b> (στάδιο IV).</li></ul>",
  "intro": [
   {
    "title": "(α) Ανάγκη που εξυπηρετεί",
    "html": "<div>Ο γαστρικός καρκίνος είναι από τις συχνότερες και θανατηφόρες κακοήθειες παγκοσμίως.</div><ul><li>Στον δυτικό κόσμο, περίπου <b>τα δύο τρίτα</b> των ασθενών προσέρχονται με συμπτωματική, τοπικά προχωρημένη νόσο· με χειρουργείο μόνο, η υποτροπή φτάνει ~50% και η 5ετής επιβίωση μόλις 20%–30%.</li><li>Περίπου <b>25%</b> όσων χειρουργούνται αποδεικνύονται διεγχειρητικά ανεγχείρητοι τοπικά ή με κρυφές περιτοναϊκές, ηπατικές ή απομακρυσμένες λεμφαδενικές μεταστάσεις.</li></ul><div>Το TNM (όγκος – λεμφαδένες – μεταστάσεις, Tumour – Node – Metastasis · 8η έκδοση AJCC [Αμερικανική Μικτή Επιτροπή για τον Καρκίνο, American Joint Committee on Cancer]/UICC [Διεθνής Ένωση κατά του Καρκίνου, Union for International Cancer Control], 2017) δίνει μια διεθνώς τυποποιημένη, αναπαραγώγιμη ογκολογική γλώσσα που:</div><ul><li>καθορίζει την <b>πρόγνωση</b> (5ετής επιβίωση από &gt; 90% στον πρώιμο έως 3%–5% στον μεταστατικό καρκίνο)·</li><li>ξεχωρίζει τους υποψήφιους για <b>ενδοσκοπική θεραπεία</b> (EMR [ενδοσκοπική βλεννογονεκτομή, endoscopic mucosal resection]/ESD [ενδοσκοπική υποβλεννογόνια διατομή, endoscopic submucosal dissection]), <b>άμεση εκτομή R0</b>, <b>πολυπαραγοντική/νεοεπικουρική θεραπεία</b> ή <b>παρηγορητική</b> αντιμετώπιση.</li></ul>"
   },
   {
    "title": "(β) Πότε εφαρμόζεται",
    "html": "<div>Σε τρεις χρονικές φάσεις, με αντίστοιχο πρόθεμα:</div><ul><li><b>Κλινική σταδιοποίηση (cTNM):</b> κατά τη διάγνωση — γαστροσκόπηση + βιοψία, ενδοσκοπικός υπερηχογράφος (EUS), αξονική θώρακος/κοιλίας/πυέλου, ± PET (τομογραφία εκπομπής ποζιτρονίων)/CT (αξονική τομογραφία, computed tomography) και διαγνωστική λαπαροσκόπηση — για τον σχεδιασμό της αρχικής θεραπείας από το ογκολογικό συμβούλιο.</li><li><b>Παθολογοανατομική σταδιοποίηση (pTNM):</b> στο παρασκεύασμα μετά την πρωτογενή εκτομή· καθορίζει την επικουρική θεραπεία και την τελική πρόγνωση.</li><li><b>Μετά από νεοεπικουρική θεραπεία (ypTNM):</b> νέα, ξεχωριστή ενότητα στην 8η έκδοση· καταγράφει την υπολειπόμενη νόσο και την ανταπόκριση μετά από προεγχειρητική χημειοθεραπεία ή χημειοακτινοθεραπεία.</li></ul>"
   },
   {
    "title": "(γ) Πώς λειτουργεί",
    "html": "<div>Τρεις ανατομικές παράμετροι:</div><ul><li><b>T (πρωτοπαθής όγκος):</b> βάθος διήθησης — Tis (in situ) · T1a (ίδιο χόριο/βλεννογόνια μυϊκή στιβάδα) · T1b (υποβλεννογόνιος) · T2 (ιδίως μυϊκός χιτώνας) · T3 (υπορογόνιος συνδετικός ιστός) · T4a (διάτρηση του ορογόνου) · T4b (διήθηση γειτονικών οργάνων).</li><li><b>N (περιοχικοί λεμφαδένες):</b> ο <b>απόλυτος αριθμός</b> των διηθημένων — N0: 0 · N1: 1–2 · N2: 3–6 · N3a: 7–15 · N3b: ≥ 16. Σε αντίθεση με τα συστήματα πριν από το 1997, μετρά <b>πόσοι</b> και όχι <b>πού</b> βρίσκονται → απαιτείται εκτομή και εξέταση τουλάχιστον 15–16 λεμφαδένων (≥ 16 για πλήρη σταδιοποίηση).</li><li><b>M (απομακρυσμένες μεταστάσεις):</b> M0 ή M1 (ήπαρ, πνεύμονες, περιτόναιο ή θετική περιτοναϊκή κυτταρολογία, απομακρυσμένοι λεμφαδένες).</li></ul><div>Ο συνδυασμός ομαδοποιείται στα στάδια <b>0, IA, IB, IIA, IIB, IIIA, IIIB, IIIC και IV</b>.</div>"
   },
   {
    "title": "(δ) Παθοφυσιολογικοί παράγοντες που εξετάζει",
    "html": "<div>Η λογική της 8ης έκδοσης ακολουθεί τις διαδοχικές οδούς διασποράς του γαστρικού αδενοκαρκινώματος.</div><ul><li><b>Κάθετη διήθηση και λεμφαδενικό δυναμικό (T1a, T1b, ≥ T2):</b> ο στόμαχος έχει πολύ πλούσιο λεμφικό δίκτυο. Όσο ο όγκος μένει στον βλεννογόνο (T1a), σχεδόν δεν έρχεται σε επαφή με λεμφαγγεία· ο κίνδυνος λεμφαδένων είναι ελάχιστος και, με ευνοϊκή ιστολογία, αρκεί η ενδοσκοπική εκτομή. Όταν διηθήσει τον υποβλεννογόνιο (T1b) και τον μυϊκό χιτώνα (T2), συναντά τα πλούσια λεμφαγγεία και οι λεμφαδενικές μεταστάσεις αυξάνονται ραγδαία (ιδίως με πτωχή διαφοροποίηση και λεμφαγγειακή διήθηση).<div class=\"chain\"><b>Βαθύτερη διήθηση (T1a → T1b → T2) → επαφή με λεμφαγγεία → ↑ λεμφαδενικές μεταστάσεις</b></div></li><li><b>Περιτοναϊκή διασπορά (T3, T4a):</b> όσο ο όγκος μένει στον υπορογόνιο ιστό ή στους συνδέσμους/επίπλουν χωρίς να τρυπήσει το σπλαγχνικό περιτόναιο, είναι T3. Μόλις διατρήσει τον ορογόνο (T4a), τα καρκινικά κύτταρα αποπίπτουν ελεύθερα στην περιτοναϊκή κοιλότητα και προκαλούν περιτοναϊκή καρκινωμάτωση και κακοήθη ασκίτη.<div class=\"chain\"><b>Διάτρηση ορογόνου (T4a) → απόπτωση κυττάρων → περιτοναϊκή καρκινωμάτωση → ασκίτης</b></div></li><li><b>Τοπική επέκταση (T4b):</b> διήθηση σπλήνα, εγκάρσιου κόλου, ήπατος, διαφράγματος, παγκρέατος, κοιλιακού τοιχώματος, επινεφριδίου, νεφρού, λεπτού εντέρου ή οπισθοπεριτοναίου → για R0 χρειάζεται en bloc πολυοργανική εκτομή.</li><li><b>Λεμφαδενικό φορτίο (N0–N3b):</b> ο αριθμός των θετικών λεμφαδένων είναι, μαζί με το βάθος διήθησης, ο ισχυρότερος προγνωστικός δείκτης.</li></ul>"
   }
  ],
  "blocks": [
   {
    "type": "heading",
    "number": 2,
    "text": "Ενσωματωμένες εικόνες βιβλιογραφίας και αναλυτική επεξήγηση"
   },
   {
    "type": "photo",
    "code": "AP08_IMG_01"
   },
   {
    "type": "photo",
    "code": "AP08_IMG_02"
   },
   {
    "type": "photo",
    "code": "AP08_IMG_03"
   },
   {
    "type": "photo",
    "code": "AP08_IMG_04"
   },
   {
    "type": "photo",
    "code": "AP08_IMG_05"
   },
   {
    "type": "heading",
    "number": 3,
    "text": "Αναλυτικός πίνακας σταδιοποίησης TNM (AJCC/UICC 8η έκδοση, 2017)"
   },
   {
    "type": "paragraph",
    "html": "Σύμφωνα με τον Table 49.6 του Sabiston Textbook of Surgery (21η έκδ., 2022). Ο Πίνακας 1 δίνει τους ορισμούς T, N, M· ο Πίνακας 2 την ομαδοποίηση σε στάδια."
   },
   {
    "type": "table",
    "code": "AP08_TAB_01",
    "image": "images/AP08_TAB_01.png",
    "title": "Πίνακας 1. Ορισμοί πρωτοπαθούς όγκου (T), λεμφαδένων (N) και μεταστάσεων (M)",
    "head": [
     "Κατηγορία",
     "Ορισμός (AJCC 8η έκδ.)",
     "Κρίσιμες διευκρινίσεις"
    ],
    "rows": [
     [
      "TX / T0",
      "Ο όγκος δεν εκτιμάται / καμία ένδειξη όγκου",
      "—"
     ],
     [
      "Tis",
      "Καρκίνωμα in situ: ενδοεπιθηλιακός όγκος χωρίς διήθηση του ιδίου χορίου (υψηλόβαθμη δυσπλασία)",
      "Υποψήφιο για ενδοσκοπική εκτομή (EMR/ESD)."
     ],
     [
      "T1a",
      "Διήθηση του ιδίου χορίου (lamina propria) ή της βλεννογόνιας μυϊκής στιβάδας (muscularis mucosae)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Όλο το T1 = πρώιμος γαστρικός καρκίνος (EGC), ανεξάρτητα από το N</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>EMR/ESD αν ≤ 2 cm, διαφοροποιημένος, χωρίς εξέλκωση.</span></div>"
     ],
     [
      "T1b",
      "Διήθηση του υποβλεννογόνιου (submucosa)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Μεγαλύτερος κίνδυνος N+</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>διαγνωστική λαπαροσκόπηση και ριζική γαστρεκτομή (εκτός από αυστηρά επιλεγμένες περιπτώσεις).</span></div>"
     ],
     [
      "T2",
      "Διήθηση του ιδίως μυϊκού χιτώνα (muscularis propria)",
      "Όριο έναρξης της πολυπαραγοντικής (περιεγχειρητικής) θεραπείας."
     ],
     [
      "T3",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Διήθηση του υπορογόνιου συνδετικού ιστού</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>χωρίς διήθηση του σπλαγχνικού περιτοναίου ή γειτονικών δομών</span></div>",
      "Περιλαμβάνει επέκταση στους γαστροκολικό/γαστροηπατικό συνδέσμους ή στο επίπλουν χωρίς διάτρηση του σπλαγχνικού περιτοναίου."
     ],
     [
      "T4a",
      "Διήθηση/διάτρηση του ορογόνου (σπλαγχνικού περιτοναίου)",
      "Και η διάτρηση του σπλαγχνικού περιτοναίου που καλύπτει συνδέσμους ή επίπλουν."
     ],
     [
      "T4b",
      "Άμεση διήθηση γειτονικών δομών",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Σπλήνας</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>εγκάρσιο κόλον</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ήπαρ</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>διάφραγμα</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>πάγκρεας</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>κοιλιακό τοίχωμα</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>επινεφρίδιο</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>νεφρός</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>λεπτό έντερο</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>οπισθοπεριτόναιο</span></div>"
     ],
     [
      "NX / N0",
      "Λεμφαδένες μη εκτιμήσιμοι / καμία μετάσταση",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>pN0 αν όλοι οι εξετασθέντες είναι αρνητικοί</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>για έγκυρη σταδιοποίηση χρειάζονται ≥ 15–16 λεμφαδένες.</span></div>"
     ],
     [
      "N1",
      "Μετάσταση σε 1–2 περιοχικούς λεμφαδένες",
      "—"
     ],
     [
      "N2",
      "Μετάσταση σε 3–6 περιοχικούς λεμφαδένες",
      "—"
     ],
     [
      "N3a",
      "Μετάσταση σε 7–15 περιοχικούς λεμφαδένες",
      "—"
     ],
     [
      "N3b",
      "Μετάσταση σε ≥ 16 περιοχικούς λεμφαδένες",
      "Η διάκριση N3a/N3b κάνει υποχρεωτική την εξέταση ≥ 16 λεμφαδένων."
     ],
     [
      "M0",
      "Καμία απομακρυσμένη μετάσταση",
      "—"
     ],
     [
      "M1",
      "Απομακρυσμένες μεταστάσεις",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Ήπαρ</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>πνεύμονες</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>περιτοναϊκή διασπορά</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>θετική περιτοναϊκή κυτταρολογία</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>απομακρυσμένοι λεμφαδένες</span></div>"
     ]
    ],
    "risk": [
     null,
     "lo",
     "lo",
     "mid",
     "mid",
     "hi",
     "hi",
     "hi",
     null,
     "mid",
     "mid",
     "hi",
     "hi",
     null,
     "hi"
    ],
    "tableHtml": "<div class=\"tblock\"><div class=\"tcap\">Πίνακας 1. Ορισμοί πρωτοπαθούς όγκου (T), λεμφαδένων (N) και μεταστάσεων (M)</div><table class=\"\"><colgroup><col style=\"width:12%\"><col style=\"width:45%\"><col style=\"width:43%\"></colgroup><thead><tr><th>Κατηγορία</th><th>Ορισμός (AJCC 8η έκδ.)</th><th>Κρίσιμες διευκρινίσεις</th></tr></thead><tbody><tr><td>TX / T0</td><td>Ο όγκος δεν εκτιμάται / καμία ένδειξη όγκου</td><td>—</td></tr><tr class=\"lo\"><td>Tis</td><td>Καρκίνωμα in situ: ενδοεπιθηλιακός όγκος χωρίς διήθηση του ιδίου χορίου (υψηλόβαθμη δυσπλασία)</td><td>Υποψήφιο για ενδοσκοπική εκτομή (EMR/ESD).</td></tr><tr class=\"lo\"><td>T1a</td><td>Διήθηση του ιδίου χορίου (lamina propria) ή της βλεννογόνιας μυϊκής στιβάδας (muscularis mucosae)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Όλο το T1 = πρώιμος γαστρικός καρκίνος (EGC), ανεξάρτητα από το N</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>EMR/ESD αν ≤ 2 cm, διαφοροποιημένος, χωρίς εξέλκωση.</span></div></td></tr><tr class=\"mid\"><td>T1b</td><td>Διήθηση του υποβλεννογόνιου (submucosa)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Μεγαλύτερος κίνδυνος N+</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>διαγνωστική λαπαροσκόπηση και ριζική γαστρεκτομή (εκτός από αυστηρά επιλεγμένες περιπτώσεις).</span></div></td></tr><tr class=\"mid\"><td>T2</td><td>Διήθηση του ιδίως μυϊκού χιτώνα (muscularis propria)</td><td>Όριο έναρξης της πολυπαραγοντικής (περιεγχειρητικής) θεραπείας.</td></tr><tr class=\"hi\"><td>T3</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Διήθηση του υπορογόνιου συνδετικού ιστού</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>χωρίς διήθηση του σπλαγχνικού περιτοναίου ή γειτονικών δομών</span></div></td><td>Περιλαμβάνει επέκταση στους γαστροκολικό/γαστροηπατικό συνδέσμους ή στο επίπλουν χωρίς διάτρηση του σπλαγχνικού περιτοναίου.</td></tr><tr class=\"hi\"><td>T4a</td><td>Διήθηση/διάτρηση του ορογόνου (σπλαγχνικού περιτοναίου)</td><td>Και η διάτρηση του σπλαγχνικού περιτοναίου που καλύπτει συνδέσμους ή επίπλουν.</td></tr><tr class=\"hi\"><td>T4b</td><td>Άμεση διήθηση γειτονικών δομών</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Σπλήνας</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>εγκάρσιο κόλον</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ήπαρ</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>διάφραγμα</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>πάγκρεας</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>κοιλιακό τοίχωμα</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>επινεφρίδιο</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>νεφρός</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>λεπτό έντερο</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>οπισθοπεριτόναιο</span></div></td></tr><tr><td>NX / N0</td><td>Λεμφαδένες μη εκτιμήσιμοι / καμία μετάσταση</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>pN0 αν όλοι οι εξετασθέντες είναι αρνητικοί</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>για έγκυρη σταδιοποίηση χρειάζονται ≥ 15–16 λεμφαδένες.</span></div></td></tr><tr class=\"mid\"><td>N1</td><td>Μετάσταση σε 1–2 περιοχικούς λεμφαδένες</td><td>—</td></tr><tr class=\"mid\"><td>N2</td><td>Μετάσταση σε 3–6 περιοχικούς λεμφαδένες</td><td>—</td></tr><tr class=\"hi\"><td>N3a</td><td>Μετάσταση σε 7–15 περιοχικούς λεμφαδένες</td><td>—</td></tr><tr class=\"hi\"><td>N3b</td><td>Μετάσταση σε ≥ 16 περιοχικούς λεμφαδένες</td><td>Η διάκριση N3a/N3b κάνει υποχρεωτική την εξέταση ≥ 16 λεμφαδένων.</td></tr><tr><td>M0</td><td>Καμία απομακρυσμένη μετάσταση</td><td>—</td></tr><tr class=\"hi\"><td>M1</td><td>Απομακρυσμένες μεταστάσεις</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Ήπαρ</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>πνεύμονες</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>περιτοναϊκή διασπορά</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>θετική περιτοναϊκή κυτταρολογία</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>απομακρυσμένοι λεμφαδένες</span></div></td></tr></tbody></table><div class=\"abl\"><b>Συντομογραφίες:</b> <b>AJCC:</b> Αμερικανική Μικτή Επιτροπή για τον Καρκίνο (American Joint Committee on Cancer) · <b>EGC:</b> πρώιμος γαστρικός καρκίνος (early gastric cancer) · <b>EMR:</b> ενδοσκοπική βλεννογονεκτομή (endoscopic mucosal resection) · <b>ESD:</b> ενδοσκοπική υποβλεννογόνια διατομή (endoscopic submucosal dissection)</div></div>",
    "abbreviationsLegend": "Πίνακας 1. Ορισμοί πρωτοπαθούς όγκου (T), λεμφαδένων (N) και μεταστάσεων (M)"
   },
   {
    "type": "table",
    "code": "AP08_TAB_02",
    "image": "images/AP08_TAB_02.png",
    "title": "Πίνακας 2. Παθολογοανατομική ομαδοποίηση σταδίων (pTNM, AJCC 8η έκδ.)",
    "head": [
     "Στάδιο",
     "Συνδυασμοί T N M",
     "Κλινική περίληψη"
    ],
    "rows": [
     [
      "0",
      "Tis N0 M0",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Καρκίνωμα in situ</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>μόνο στο επιθήλιο</span></div>"
     ],
     [
      "IA",
      "T1 N0 M0",
      "Πρώιμος καρκίνος (T1a/T1b) χωρίς λεμφαδένες"
     ],
     [
      "IB",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>T1 N1 M0</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>T2 N0 M0</span></div>",
      "T1 με 1–2 λεμφαδένες ή T2 χωρίς λεμφαδένες"
     ],
     [
      "IIA",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>T1 N2 M0</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>T2 N1 M0</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>T3 N0 M0</span></div>",
      "3–6 λεμφαδένες σε T1 ή υπορογόνια διήθηση χωρίς λεμφαδένες"
     ],
     [
      "IIB",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>T1 N3a M0</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>T2 N2 M0</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>T3 N1 M0</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>T4a N0 M0</span></div>",
      "Διάτρηση του ορογόνου χωρίς λεμφαδένες ή ενδιάμεσο T με λεμφαδένες"
     ],
     [
      "IIIA",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>T2 N3a M0</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>T3 N2 M0</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>T4a N1 M0</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>T4a N2 M0</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>T4b N0 M0</span></div>",
      "Προχωρημένη τοπική νόσος (T4b N0) ή T4a με N1–2"
     ],
     [
      "IIIB",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>T1 N3b M0</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>T2 N3b M0</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>T3 N3a M0</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>T4a N3a M0</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>T4b N1 M0</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>T4b N2 M0</span></div>",
      "Μεγάλο λεμφαδενικό φορτίο (N3) ή διήθηση γειτονικών οργάνων με N1–2"
     ],
     [
      "IIIC",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>T3 N3b M0</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>T4a N3b M0</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>T4b N3a M0</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>T4b N3b M0</span></div>",
      "Μέγιστη τοπικοπεριοχική επιβάρυνση (T3–4 + N3)"
     ],
     [
      "IV",
      "Κάθε T, κάθε N, M1",
      "Απομακρυσμένες μεταστάσεις"
     ]
    ],
    "risk": [
     "lo",
     "lo",
     "lo",
     "mid",
     "mid",
     "hi",
     "hi",
     "hi",
     "hi"
    ],
    "tableHtml": "<div class=\"tblock\"><div class=\"tcap\">Πίνακας 2. Παθολογοανατομική ομαδοποίηση σταδίων (pTNM, AJCC 8η έκδ.)</div><table class=\"\"><colgroup><col style=\"width:13%\"><col style=\"width:50%\"><col style=\"width:37%\"></colgroup><thead><tr><th>Στάδιο</th><th>Συνδυασμοί T N M</th><th>Κλινική περίληψη</th></tr></thead><tbody><tr class=\"lo\"><td>0</td><td>Tis N0 M0</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Καρκίνωμα in situ</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>μόνο στο επιθήλιο</span></div></td></tr><tr class=\"lo\"><td>IA</td><td>T1 N0 M0</td><td>Πρώιμος καρκίνος (T1a/T1b) χωρίς λεμφαδένες</td></tr><tr class=\"lo\"><td>IB</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>T1 N1 M0</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>T2 N0 M0</span></div></td><td>T1 με 1–2 λεμφαδένες ή T2 χωρίς λεμφαδένες</td></tr><tr class=\"mid\"><td>IIA</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>T1 N2 M0</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>T2 N1 M0</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>T3 N0 M0</span></div></td><td>3–6 λεμφαδένες σε T1 ή υπορογόνια διήθηση χωρίς λεμφαδένες</td></tr><tr class=\"mid\"><td>IIB</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>T1 N3a M0</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>T2 N2 M0</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>T3 N1 M0</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>T4a N0 M0</span></div></td><td>Διάτρηση του ορογόνου χωρίς λεμφαδένες ή ενδιάμεσο T με λεμφαδένες</td></tr><tr class=\"hi\"><td>IIIA</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>T2 N3a M0</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>T3 N2 M0</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>T4a N1 M0</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>T4a N2 M0</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>T4b N0 M0</span></div></td><td>Προχωρημένη τοπική νόσος (T4b N0) ή T4a με N1–2</td></tr><tr class=\"hi\"><td>IIIB</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>T1 N3b M0</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>T2 N3b M0</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>T3 N3a M0</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>T4a N3a M0</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>T4b N1 M0</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>T4b N2 M0</span></div></td><td>Μεγάλο λεμφαδενικό φορτίο (N3) ή διήθηση γειτονικών οργάνων με N1–2</td></tr><tr class=\"hi\"><td>IIIC</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>T3 N3b M0</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>T4a N3b M0</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>T4b N3a M0</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>T4b N3b M0</span></div></td><td>Μέγιστη τοπικοπεριοχική επιβάρυνση (T3–4 + N3)</td></tr><tr class=\"hi\"><td>IV</td><td>Κάθε T, κάθε N, M1</td><td>Απομακρυσμένες μεταστάσεις</td></tr></tbody></table><div class=\"abl\"><b>Συντομογραφίες:</b> <b>AJCC:</b> Αμερικανική Μικτή Επιτροπή για τον Καρκίνο (American Joint Committee on Cancer) · <b>pTNM:</b> παθολογοανατομική σταδιοποίηση TNM</div></div>",
    "abbreviationsLegend": "Πίνακας 2. Παθολογοανατομική ομαδοποίηση σταδίων (pTNM, AJCC 8η έκδ.)"
   },
   {
    "type": "heading",
    "number": 4,
    "text": "Αλγόριθμος διαχείρισης βάσει της σταδιοποίησης TNM"
   },
   {
    "type": "algorithm",
    "code": "AP08_DIAG_01",
    "image": "images/AP08_DIAG_01.png",
    "caption": "<b>Αλγόριθμος 1.</b> Από τη διάγνωση και την κλινική σταδιοποίηση στην ενδοσκοπική, πολυπαραγοντική ή συστηματική θεραπεία.",
    "abbreviationsLegend": "Αλγόριθμος 1. Από τη διάγνωση και την κλινική σταδιοποίηση στην ενδοσκοπική, πολυπαραγοντική ή συστηματική θεραπεία."
   },
   {
    "type": "heading",
    "number": 5,
    "text": "Πίνακας αποτελεσμάτων και κλινικού χειρισμού"
   },
   {
    "type": "paragraph",
    "html": "Η 5ετής επιβίωση δίνεται ενδεικτικά, όπως στις πηγές του κειμένου (Sabiston, Fischer’s, σειρές ACS [Αμερικανική Αντικαρκινική Εταιρεία, American Cancer Society] ΗΠΑ, μελέτη MAGIC)."
   },
   {
    "type": "table",
    "code": "AP08_TAB_03",
    "image": "images/AP08_TAB_03.png",
    "title": "Πίνακας 3. Επιβίωση και στρατηγική ανά στάδιο",
    "head": [
     "Στάδιο",
     "5ετής επιβίωση (ενδεικτικά)",
     "Κύρια ογκολογική στρατηγική"
    ],
    "rows": [
     [
      "0 (Tis N0 M0)",
      "~90%–95% και άνω",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Ενδοσκοπική εκτομή (EMR/ESD) με αρνητικά όρια</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>χωρίς λεμφαδενεκτομή</span></div>"
     ],
     [
      "IA (T1 N0 M0)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>&gt; 80%–90% (πρώιμος καρκίνος)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>59% σε παλαιότερες σειρές ACS ΗΠΑ</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>T1a με ευνοϊκή ιστολογία: EMR/ESD</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>T1b ή ακατάλληλο για ενδοσκόπηση: άπω/ολική γαστρεκτομή + D1+ ή D2</span></div>"
     ],
     [
      "IB (T1 N1, T2 N0)",
      "~44%–66% (ανάλογα με τη λεμφαδενεκτομή)",
      "Από ≥ T2 ή N+: περιεγχειρητική ΧΘ (FLOT ή ECF) + R0 γαστρεκτομή + D2"
     ],
     [
      "IIA–IIB",
      "~29%–48% (MAGIC/ECF: από 23% σε 36%)",
      "Διαγνωστική λαπαροσκόπηση πριν από τη νεοεπικουρική → περιεγχειρητική ΧΘ → R0 γαστρεκτομή + D2 (≥ 16 λεμφαδένες)"
     ],
     [
      "IIIA–IIIC",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>~9%–15% (σειρές ΗΠΑ)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>έως ~47% με D2 χωρίς σπληνοπαγκρεατεκτομή σε επιλεγμένες σειρές</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Υποχρεωτικά πολυπαραγοντική: νεοεπικουρική/περιεγχειρητική ΧΘ → R0 (en bloc εκτομή γειτονικών οργάνων σε T4b χωρίς απομακρυσμένη νόσο)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Επικουρική ΧΘ ή ΧΑΚΘ (INT-0116)</span></div>"
     ],
     [
      "IV (M1)",
      "~3%–5%",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Όχι χειρουργείο ρουτίνας· συστηματική ΧΘ (+ τραστουζουμάμπη σε HER2+)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Χειρουργείο ή stent μόνο παρηγορητικά (απόφραξη, αιμορραγία)</span></div>"
     ]
    ],
    "risk": [
     "lo",
     "lo",
     "mid",
     "mid",
     "hi",
     "hi"
    ],
    "tableHtml": "<div class=\"tblock\"><div class=\"tcap\">Πίνακας 3. Επιβίωση και στρατηγική ανά στάδιο</div><table class=\"\"><colgroup><col style=\"width:18%\"><col style=\"width:30%\"><col style=\"width:52%\"></colgroup><thead><tr><th>Στάδιο</th><th>5ετής επιβίωση (ενδεικτικά)</th><th>Κύρια ογκολογική στρατηγική</th></tr></thead><tbody><tr class=\"lo\"><td>0 (Tis N0 M0)</td><td>~90%–95% και άνω</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Ενδοσκοπική εκτομή (EMR/ESD) με αρνητικά όρια</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>χωρίς λεμφαδενεκτομή</span></div></td></tr><tr class=\"lo\"><td>IA (T1 N0 M0)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>&gt; 80%–90% (πρώιμος καρκίνος)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>59% σε παλαιότερες σειρές ACS ΗΠΑ</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>T1a με ευνοϊκή ιστολογία: EMR/ESD</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>T1b ή ακατάλληλο για ενδοσκόπηση: άπω/ολική γαστρεκτομή + D1+ ή D2</span></div></td></tr><tr class=\"mid\"><td>IB (T1 N1, T2 N0)</td><td>~44%–66% (ανάλογα με τη λεμφαδενεκτομή)</td><td>Από ≥ T2 ή N+: περιεγχειρητική ΧΘ (FLOT ή ECF) + R0 γαστρεκτομή + D2</td></tr><tr class=\"mid\"><td>IIA–IIB</td><td>~29%–48% (MAGIC/ECF: από 23% σε 36%)</td><td>Διαγνωστική λαπαροσκόπηση πριν από τη νεοεπικουρική → περιεγχειρητική ΧΘ → R0 γαστρεκτομή + D2 (≥ 16 λεμφαδένες)</td></tr><tr class=\"hi\"><td>IIIA–IIIC</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>~9%–15% (σειρές ΗΠΑ)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>έως ~47% με D2 χωρίς σπληνοπαγκρεατεκτομή σε επιλεγμένες σειρές</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Υποχρεωτικά πολυπαραγοντική: νεοεπικουρική/περιεγχειρητική ΧΘ → R0 (en bloc εκτομή γειτονικών οργάνων σε T4b χωρίς απομακρυσμένη νόσο)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Επικουρική ΧΘ ή ΧΑΚΘ (INT-0116)</span></div></td></tr><tr class=\"hi\"><td>IV (M1)</td><td>~3%–5%</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Όχι χειρουργείο ρουτίνας· συστηματική ΧΘ (+ τραστουζουμάμπη σε HER2+)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Χειρουργείο ή stent μόνο παρηγορητικά (απόφραξη, αιμορραγία)</span></div></td></tr></tbody></table><div class=\"abl\"><b>Συντομογραφίες:</b> <b>ACS:</b> Αμερικανική Αντικαρκινική Εταιρεία (American Cancer Society) · <b>ECF:</b> σχήμα χημειοθεραπείας επιρουβικίνη, σισπλατίνη, 5-φθοριοουρακίλη · <b>EMR:</b> ενδοσκοπική βλεννογονεκτομή (endoscopic mucosal resection) · <b>ESD:</b> ενδοσκοπική υποβλεννογόνια διατομή (endoscopic submucosal dissection) · <b>FLOT:</b> σχήμα χημειοθεραπείας 5-φθοριοουρακίλη, λευκοβορίνη, οξαλιπλατίνη, δοσεταξέλη · <b>HER2:</b> υποδοχέας 2 του ανθρώπινου επιδερμικού αυξητικού παράγοντα (human epidermal growth factor receptor 2) · <b>ΧΑΚΘ:</b> χημειοακτινοθεραπεία · <b>ΧΘ:</b> χημειοθεραπεία</div></div>",
    "abbreviationsLegend": "Πίνακας 3. Επιβίωση και στρατηγική ανά στάδιο"
   },
   {
    "type": "chart",
    "code": "AP08_CHART_01",
    "image": "images/AP08_CHART_01.png",
    "caption": "<b>Γράφημα 1.</b> Ενδεικτική 5ετής επιβίωση ανά στάδιο. Όπου οι πηγές δίνουν εύρος, σχεδιάζεται η <b>μέση τιμή του εύρους</b> (π.χ. IB 44%–66% → 55%, IIIA–IIIC 9%–15% → 12%).",
    "abbreviationsLegend": "Γράφημα 1. Ενδεικτική 5ετής επιβίωση ανά στάδιο. Όπου οι πηγές δίνουν εύρος, σχεδιάζεται η μέση τιμή του εύρους (π.χ. IB 44%–66% → 55%, IIIA–IIIC 9%–15% → 12%)."
   },
   {
    "type": "heading",
    "number": 6,
    "text": "Σχολιασμός αποτελεσμάτων και χειρισμός του ασθενούς"
   },
   {
    "type": "paragraph",
    "html": "<div><b>Γιατί ≥ 16 λεμφαδένες: αποφυγή της «μετανάστευσης σταδίου».</b> Η 8η έκδοση χωρίζει το N3a (7–15) από το N3b (≥ 16). Αν ο χειρουργός και ο παθολογοανατόμος δεν εξασφαλίσουν την εξέταση τουλάχιστον 15–16 λεμφαδένων, ένας ασθενής pN3 μπορεί να υποσταδιοποιηθεί ως pN1 ή pN2 (stage migration) και να χάσει την ακριβή πρόγνωση και τη σωστή επικουρική αγωγή.</div><div class=\"chain\"><b>Λίγοι λεμφαδένες → υποσταδιοποίηση → λάθος πρόγνωση και αγωγή</b></div>"
   },
   {
    "type": "paragraph",
    "html": "<b>Η διαγνωστική λαπαροσκόπηση είναι το «κλειδί».</b> Η αξονική συχνά δεν βλέπει μικρές περιτοναϊκές εμφυτεύσεις. Η λαπαροσκόπηση με περιτοναϊκή έκπλυση για κυτταρολογία — σε κάθε cT1b+ ή cT3/N1 και υποχρεωτικά πριν από κάθε νεοεπικουρική θεραπεία — αποκαλύπτει ακτινολογικά κρυφές μεταστάσεις (M1) και αποτρέπει άσκοπες λαπαροτομίες."
   },
   {
    "type": "paragraph",
    "html": "<div><b>EUS και PET/CT.</b></div><ul><li>Ο <b>EUS</b> είναι η πιο ευαίσθητη μέθοδος για το βάθος διήθησης (cT) και επιτρέπει βιοψία με λεπτή βελόνα (EUS-FNA [βιοψία με λεπτή βελόνα υπό ενδοσκοπικό υπερηχογράφο, endoscopic ultrasound-guided fine-needle aspiration]) ύποπτων λεμφαδένων (cN).</li><li>Το <b>PET/CT</b> έχει χαμηλή ευαισθησία για τον πρωτοπαθή όγκο (ιδίως πρώιμο και διάχυτο), αλλά μεγαλύτερη ειδικότητα από την αξονική για τους περιοχικούς λεμφαδένες (~90% έναντι ~60%) και βοηθά στην πρώιμη εκτίμηση της ανταπόκρισης στη νεοεπικουρική ΧΘ.</li></ul>"
   },
   {
    "type": "paragraph",
    "html": "<b>Όρια και έκταση της εκτομής (R0).</b> Μόνο η πλήρης εκτομή με αρνητικά όρια (R0) δίνει πιθανότητα ίασης. Στους όγκους του άπω στομάχου, όταν εξασφαλίζεται υγιές όριο 5–6 cm (≥ 3 cm σε καλώς διαφοροποιημένο, ≥ 5 cm σε πτωχώς διαφοροποιημένο/διάχυτο τύπο, με ταχεία βιοψία), η άπω υφολική γαστρεκτομή έχει ισοδύναμη επιβίωση με την ολική και μικρότερη νοσηρότητα."
   },
   {
    "type": "heading",
    "number": 7,
    "text": "Πώς συνδυάζεται το TNM με τα άλλα συστήματα"
   },
   {
    "type": "paragraph",
    "html": "Το TNM είναι ο κεντρικός σκελετός πάνω στον οποίο «κουμπώνουν» τα ογκολογικά, χειρουργικά και ιστολογικά συστήματα του ανώτερου πεπτικού."
   },
   {
    "type": "subheading",
    "text": "Α. TNM + ταξινόμηση Siewert–Stein (κανόνας των 2 cm στη GEJ)"
   },
   {
    "type": "paragraph",
    "html": "<div>Η εντόπιση κατά Siewert καθορίζει ποιο «βιβλίο» TNM χρησιμοποιείται:</div><ul><li>επίκεντρο <b>≤ 2 cm</b> μέσα στον εγγύς στόμαχο (Siewert I και οι περισσότεροι II) → <b>TNM του οισοφάγου</b>·</li><li>επίκεντρο <b>&gt; 2 cm</b> (Siewert III και άπω II) → <b>TNM του στομάχου</b>, με περιεγχειρητική ΧΘ + ολική γαστρεκτομή + D2.</li></ul>"
   },
   {
    "type": "subheading",
    "text": "Β. TNM + ιαπωνική ταξινόμηση JGCA (λεμφαδενεκτομή D1, D1+, D2)"
   },
   {
    "type": "paragraph",
    "html": "<div>Το TNM ορίζει το pN με βάση τον <b>αριθμό</b> των λεμφαδένων· η JGCA (Ιαπωνική Εταιρεία Γαστρικού Καρκίνου, Japanese Gastric Cancer Association) ορίζει <b>ποιοι σταθμοί</b> αφαιρούνται.</div><ul><li><b>cT1 N0 M0 (στάδιο IA):</b> D1 ή D1+ (σταθμοί 1–7 + 8a, 9 ± 11p).</li><li><b>≥ cT2 ή cN+ (στάδια IB–III):</b> τυπική D2 με διατήρηση σπλήνα και παγκρέατος, που εξασφαλίζει ≥ 16 λεμφαδένες για την ακριβή διάκριση N3a/N3b.</li></ul>"
   },
   {
    "type": "subheading",
    "text": "Γ. TNM + ενδοσκοπική ταξινόμηση Παρίσι (τύπος 0) και ιστολογική ταξινόμηση Laurén"
   },
   {
    "type": "paragraph",
    "html": "<ul><li>Στον πρώιμο καρκίνο (cT1a/cT1b), η μορφολογία κατά Παρίσι (επηρμένες 0-I, 0-IIa ή εμβυθισμένες/εξελκωμένες 0-IIc, 0-III) και ο τύπος Laurén (εντερικός ή διάχυτος) καθορίζουν αν ο ασθενής T1a N0 κάνει για EMR/ESD (εντερικός/καλώς διαφοροποιημένος, ≤ 2 cm, χωρίς εξέλκωση) ή χρειάζεται ριζική γαστρεκτομή.</li><li>Στον <b>διάχυτο</b> τύπο (signet ring, T2+) η υποβλεννογόνια διασπορά επιβάλλει όριο ≥ 5 cm και προεγχειρητική διαγνωστική λαπαροσκόπηση, ακόμη κι αν το T φαίνεται κλινικά περιορισμένο.</li></ul>"
   },
   {
    "type": "redFlags",
    "title": "Red flags — σημεία κινδύνου",
    "html": "<ul><li><b>&lt; 16 λεμφαδένες στο παρασκεύασμα</b> → κίνδυνος υποσταδιοποίησης (stage migration).</li><li><b>cT1b+ ή cT3/N1</b> → διαγνωστική λαπαροσκόπηση + κυτταρολογία πριν από κάθε θεραπεία.</li><li><b>Θετική περιτοναϊκή κυτταρολογία = M1 (στάδιο IV)</b>, ακόμη και χωρίς ορατές εμφυτεύσεις.</li><li><b>Διάχυτος τύπος:</b> όριο ≥ 5 cm + ταχεία βιοψία· το PET/CT μπορεί να είναι ψευδώς αρνητικό.</li><li><b>R1 ή ανεπαρκής λεμφαδενεκτομή</b> → επικουρική χημειοακτινοθεραπεία.</li></ul>"
   },
   {
    "type": "keyPoints",
    "title": "Κλινικά σημεία-κλειδιά",
    "html": "<ul><li><b>T = πόσο βαθιά · N = πόσοι (όχι πού) · M = πόσο μακριά.</b></li><li><b>T1a N0 → ενδοσκόπιο · ≥ T2 ή N+ → ΧΘ + γαστρεκτομή D2 + ΧΘ · M1 → συστηματική ΧΘ.</b></li><li>Κανόνας των <b>2 cm</b> (Siewert) → οισοφάγος ή στόμαχος.</li></ul>"
   }
  ],
  "verification": [
   {
    "type": "ok",
    "text": "Ορισμοί T, N (N1 1–2, N2 3–6, N3a 7–15, N3b ≥ 16) και ομαδοποίηση σταδίων pTNM: σύμφωνα με AJCC Cancer Staging Manual, 8η έκδ. (2017) και Sabiston (Table 49.6)."
   },
   {
    "type": "ok",
    "text": "MAGIC: 5ετής επιβίωση 36% έναντι 23% (Cunningham D και συν., N Engl J Med 2006)."
   },
   {
    "type": "fix",
    "text": "Ο αλγόριθμος έγραφε περιεγχειρητική ΧΘ «FLOT (σχήμα χημειοθεραπείας 5-φθοριοουρακίλη, λευκοβορίνη, οξαλιπλατίνη, δοσεταξέλη)/ECF (σχήμα χημειοθεραπείας επιρουβικίνη, σισπλατίνη, 5-φθοριοουρακίλη), 3 κύκλοι πριν + 3 μετά». Το 3 + 3 αφορά το ECF (MAGIC)· το FLOT δίνεται σε 4 κύκλους πριν + 4 μετά (Al-Batran SE και συν., Lancet 2019). Διορθώθηκε."
   },
   {
    "type": "fix",
    "text": "Ο αλγόριθμος έγραφε επικουρική ΧΑΚΘ (χημειοακτινοθεραπεία) «επί R0/ανεπαρκούς λεμφαδενεκτομής»· η ένδειξη είναι η εκτομή R1 ή η ανεπαρκής λεμφαδενεκτομή. Διορθώθηκε σε «R1»."
   },
   {
    "type": "note",
    "text": "Η διαγνωστική λαπαροσκόπηση αποκαλύπτει κρυφές μεταστάσεις σε «~40%» κατά το κείμενο· στις περισσότερες σειρές το ποσοστό είναι ~20%–30%. Ο αριθμός αφαιρέθηκε από τον σχολιασμό και τον αλγόριθμο. [?]"
   },
   {
    "type": "note",
    "text": "Οι τιμές «νοσηρότητα 17,9%, θνητότητα 3,0%» της D2 στο κείμενο δεν αποδόθηκαν, γιατί διαφέρουν πολύ ανά σειρά (π.χ. JCOG9501 [τυχαιοποιημένη μελέτη 9501 της Ιαπωνικής Ομάδας Κλινικής Ογκολογίας (Japan Clinical Oncology Group) για D2 έναντι D2 + παραορτικό λεμφαδενικό καθαρισμό]: θνητότητα 0,8%)."
   },
   {
    "type": "note",
    "text": "Το γράφημα δείχνει μέσες τιμές εύρους (δηλώνεται στη λεζάντα)."
   },
   {
    "type": "note",
    "text": "Αφαιρέθηκαν οι αριθμοί παραπομπών και η τελική ερώτηση του NotebookLM."
   }
  ],
  "abbreviations": [
   {
    "abbr": "ACS",
    "full": "Αμερικανική Αντικαρκινική Εταιρεία (American Cancer Society)"
   },
   {
    "abbr": "AJCC",
    "full": "Αμερικανική Μικτή Επιτροπή για τον Καρκίνο (American Joint Committee on Cancer)"
   },
   {
    "abbr": "CT",
    "full": "αξονική τομογραφία (computed tomography)"
   },
   {
    "abbr": "ECF",
    "full": "σχήμα χημειοθεραπείας επιρουβικίνη, σισπλατίνη, 5-φθοριοουρακίλη"
   },
   {
    "abbr": "EGC",
    "full": "πρώιμος γαστρικός καρκίνος (early gastric cancer)"
   },
   {
    "abbr": "EGD",
    "full": "οισοφαγογαστροδωδεκαδακτυλοσκόπηση (esophagogastroduodenoscopy)"
   },
   {
    "abbr": "EMR",
    "full": "ενδοσκοπική βλεννογονεκτομή (endoscopic mucosal resection)"
   },
   {
    "abbr": "ESD",
    "full": "ενδοσκοπική υποβλεννογόνια διατομή (endoscopic submucosal dissection)"
   },
   {
    "abbr": "EUS",
    "full": "ενδοσκοπικός υπέρηχος (endoscopic ultrasound)"
   },
   {
    "abbr": "EUS-FNA",
    "full": "βιοψία με λεπτή βελόνα υπό ενδοσκοπικό υπερηχογράφο (endoscopic ultrasound-guided fine-needle aspiration)"
   },
   {
    "abbr": "FLOT",
    "full": "σχήμα χημειοθεραπείας 5-φθοριοουρακίλη, λευκοβορίνη, οξαλιπλατίνη, δοσεταξέλη"
   },
   {
    "abbr": "FNA",
    "full": "παρακέντηση με λεπτή βελόνα (fine-needle aspiration)"
   },
   {
    "abbr": "GEJ",
    "full": "γαστροοισοφαγική συμβολή (gastroesophageal junction)"
   },
   {
    "abbr": "HER2",
    "full": "υποδοχέας 2 του ανθρώπινου επιδερμικού αυξητικού παράγοντα (human epidermal growth factor receptor 2)"
   },
   {
    "abbr": "ICG",
    "full": "πράσινο της ινδοκυανίνης (indocyanine green)"
   },
   {
    "abbr": "JCOG",
    "full": "Ιαπωνική Ομάδα Κλινικής Ογκολογίας (Japan Clinical Oncology Group)"
   },
   {
    "abbr": "JCOG9501",
    "full": "τυχαιοποιημένη μελέτη 9501 της Ιαπωνικής Ομάδας Κλινικής Ογκολογίας (Japan Clinical Oncology Group) για D2 έναντι D2 + παραορτικό λεμφαδενικό καθαρισμό"
   },
   {
    "abbr": "JGCA",
    "full": "Ιαπωνική Εταιρεία Γαστρικού Καρκίνου (Japanese Gastric Cancer Association)"
   },
   {
    "abbr": "LN",
    "full": "λεμφαδένες"
   },
   {
    "abbr": "LNs",
    "full": "λεμφαδένες (lymph nodes)"
   },
   {
    "abbr": "LVI",
    "full": "λεμφαγγειακή διήθηση (lymphovascular invasion)"
   },
   {
    "abbr": "PET",
    "full": "τομογραφία εκπομπής ποζιτρονίων"
   },
   {
    "abbr": "pTNM",
    "full": "παθολογοανατομική σταδιοποίηση TNM"
   },
   {
    "abbr": "TNM",
    "full": "όγκος – λεμφαδένες – μεταστάσεις (Tumour – Node – Metastasis)"
   },
   {
    "abbr": "UICC",
    "full": "Διεθνής Ένωση κατά του Καρκίνου (Union for International Cancer Control)"
   },
   {
    "abbr": "ΧΑΚΘ",
    "full": "χημειοακτινοθεραπεία"
   },
   {
    "abbr": "ΧΘ",
    "full": "χημειοθεραπεία"
   }
  ],
  "sources": [
   "Amin MB, et al. AJCC Cancer Staging Manual, 8η έκδ. Springer 2017 — Stomach.",
   "Cunningham D, et al. Perioperative chemotherapy versus surgery alone for resectable gastroesophageal cancer (MAGIC). N Engl J Med 2006;355:11–20.",
   "Al-Batran SE, et al. Perioperative FLOT versus ECF/ECX for resectable gastric or gastro-oesophageal junction adenocarcinoma (FLOT4). Lancet 2019;393:1948–57.",
   "Macdonald JS, et al. Chemoradiotherapy after surgery compared with surgery alone for adenocarcinoma of the stomach or gastroesophageal junction (INT-0116). N Engl J Med 2001;345:725–30.",
   "Townsend CM, et al. Sabiston Textbook of Surgery, 21η έκδ. Elsevier 2022, κεφ. 49.",
   "Fischer’s Mastery of Surgery, 7η έκδ. Wolters Kluwer 2019, κεφ. 88.",
   "Atlas of Laparoscopic Gastrectomy for Gastric Cancer. Springer 2019.",
   "Mayo Clinic Gastroenterology and Hepatology Board Review, 6η έκδ., κεφ. 6."
  ],
  "pdf": "AP08_TNM_Gastrikos_Karkinos.pdf"
 },
 {
  "id": "AP09",
  "order": 9,
  "kicker": "Πεπτικό · Στόμαχος · Γαστρικός καρκίνος · Ιστολογία · Σύστημα 09",
  "title": "Ιστολογική ταξινόμηση κατά Laurén",
  "subtitle": "Εντερικός, διάχυτος και μεικτός τύπος γαστρικού αδενοκαρκινώματος: αιτιοπαθογένεια, διασπορά, πρόγνωση και χειρουργικά όρια",
  "tags": [
   "Γαστρικός καρκίνος",
   "Laurén",
   "Signet ring",
   "CDH1",
   "HDGC",
   "Linitis plastica"
  ],
  "summary": "<ul><li><b>Τι κάνει:</b> χωρίζει το γαστρικό αδενοκαρκίνωμα με βάση το <b>μικροσκόπιο</b>: σχηματίζει αδένες ή όχι.</li><li><b>Εντερικός (~70%–80%):</b> συνεκτικά κύτταρα, <b>αδένες</b>, σαφή όρια · ηλικιωμένοι άνδρες · H. pylori (ελικοβακτηρίδιο του πυλωρού, Helicobacter pylori) → <b>ακολουθία Correa</b> · αιματογενής διασπορά (ήπαρ).</li><li><b>Διάχυτος (~20%–30%):</b> χάνεται η <b>E-καντχερίνη (CDH1)</b> → μεμονωμένα κύτταρα <b>signet ring</b> · νεότεροι · <b>linitis plastica</b> · πρώιμη <b>περιτοναϊκή</b> διασπορά.</li><li><b>Μεικτός:</b> αντιμετωπίζεται με τους <b>αυστηρότερους</b> κανόνες του διάχυτου.</li><li><b>Τι αλλάζει στη θεραπεία:</b> EMR (ενδοσκοπική βλεννογονεκτομή, endoscopic mucosal resection)/ESD (ενδοσκοπική υποβλεννογόνια διατομή, endoscopic submucosal dissection) <b>μόνο στον εντερικό</b> · στον διάχυτο όριο <b>≥ 5 cm + ταχεία βιοψία</b>, υποχρεωτική <b>λαπαροσκόπηση</b>, έλεγχος <b>CDH1</b> (γονίδιο της Ε-καδερίνης) στους νέους.</li></ul>",
  "intro": [
   {
    "title": "(α) Ανάγκη που εξυπηρετεί",
    "html": "<div>Το αδενοκαρκίνωμα είναι πάνω από το 90%–95% των γαστρικών νεοπλασμάτων, με εντυπωσιακή ετερογένεια στην πορεία, στην ανταπόκριση και στην επιδημιολογία.</div><div>Πριν από τα μέσα του 20ού αιώνα η περιγραφή στηριζόταν κυρίως στη <b>μακροσκοπική</b> εικόνα (ταξινόμηση Borrmann, 1926), που δεν εξηγούσε γιατί:</div><ul><li>ορισμένοι όγκοι αναπτύσσονται σε έδαφος χρόνιας γαστρίτιδας σε ηλικιωμένους άνδρες, με βραδύτερη πορεία·</li><li>άλλοι προσβάλλουν νεότερους, διηθούν ύπουλα τον υποβλεννογόνιο κάτω από φαινομενικά υγιή βλεννογόνο και δίνουν πρώιμα μεταστάσεις.</li></ul><div>Η ταξινόμηση <b>Laurén (1965)</b> έδωσε ένα απλό, αναπαραγώγιμο <b>μικροσκοπικό</b> σύστημα — εντερικός, διάχυτος (και μεικτός) τύπος — που συνδέει την ιστομορφολογία με την αιτιοπαθογένεια, το πρότυπο διασποράς, την πρόγνωση και τα απαιτούμενα όρια εκτομής.</div>"
   },
   {
    "title": "(β) Πότε εφαρμόζεται",
    "html": "<div>Στην ιστοπαθολογική εξέταση των αρχικών ενδοσκοπικών βιοψιών, με επιβεβαίωση στο τελικό παρασκεύασμα (γαστρεκτομή ή EMR/ESD), σε κάθε ασθενή με γαστρικό αδενοκαρκίνωμα. Ο τύπος στην αρχική βιοψία καθορίζει προεγχειρητικά:</div><ul><li>αν ένας πρώιμος καρκίνος (cT1a) μπορεί να αντιμετωπιστεί <b>ενδοσκοπικά</b> (EMR/ESD)·</li><li>πώς ερμηνεύεται η απεικόνιση (το PET [τομογραφία εκπομπής ποζιτρονίων]/CT [αξονική τομογραφία, computed tomography] έχει <b>χαμηλή ευαισθησία</b> στον διάχυτο τύπο)·</li><li>το εύρος των <b>χειρουργικών ορίων</b> (≥ 5 cm και υποχρεωτική ταχεία βιοψία στον διάχυτο)·</li><li>την υποψία <b>κληρονομικού διάχυτου γαστρικού καρκίνου (HDGC [κληρονομικός διάχυτος γαστρικός καρκίνος, hereditary diffuse gastric cancer])</b> σε νέους → γενετικός έλεγχος CDH1.</li></ul>"
   },
   {
    "title": "(γ) Πώς λειτουργεί",
    "html": "<div>Κριτήρια: η κυτταρική αρχιτεκτονική, η διατήρηση ή η απώλεια της κυτταρικής συνοχής και το πρότυπο διήθησης.</div><ul><li><b>Εντερικός τύπος (τύπος I):</b> <b>συνεκτικά</b> νεοπλασματικά κύτταρα που σχηματίζουν αδένες ή σωληνάρια, όπως στα αδενοκαρκινώματα του εντέρου· σαφή όρια (συχνά πολυποειδής μορφή)· καλώς, μετρίως ή πτωχώς διαφοροποιημένος.</li><li><b>Διάχυτος τύπος (τύπος II):</b> τα κύτταρα <b>χάνουν τη συνοχή τους</b> και διηθούν διάχυτα το τοίχωμα μεμονωμένα ή σε μικρές ομάδες, χωρίς να σχηματίζουν αδένες ή περιγεγραμμένη μάζα· είναι ομοιόμορφα, πτωχώς διαφοροποιημένα και συχνά «δίκην σφραγιστήρος δακτυλίου» (signet ring). Όταν η υποβλεννογόνια διήθηση κάνει το τοίχωμα παχύ και άκαμπτο, μιλάμε για <b>linitis plastica</b> («στόμαχος δίκην ασκού»).<div class=\"chain\"><b>Απώλεια συνοχής → μεμονωμένα κύτταρα signet ring → διάχυτη διήθηση → linitis plastica</b></div></li><li><b>Μεικτός / μη ταξινομήσιμος:</b> συνύπαρξη εντερικών και διάχυτων στοιχείων (ή αδιαφοροποίητα νεοπλάσματα) → ξεχωριστή κατηγορία.</li></ul>"
   },
   {
    "title": "(δ) Παθοφυσιολογικοί παράγοντες που εξετάζει",
    "html": "<div>Δύο θεμελιωδώς διαφορετικές οδοί καρκινογένεσης.</div><ul><li><b>Εντερικός τύπος — περιβαλλοντική φλεγμονή (ακολουθία Correa):</b> δεν γεννιέται de novo. Ξεκινά από χρόνια γαστρίτιδα (κυρίως από H. pylori, 60%–90%, ή αυτοάνοση/κακοήθη αναιμία), που οδηγεί σε <b>ατροφία</b>. Η ατροφία προκαλεί αχλωρυδρία· τα βακτήρια που αποικίζουν τον στόμαχο μετατρέπουν τα νιτρικά της τροφής σε καρκινογόνες νιτροζαμίνες. Ακολουθούν <b>εντερική μεταπλασία</b>, <b>δυσπλασία</b> (από χαμηλόβαθμη σε υψηλόβαθμη) και τελικά <b>αδενοκαρκίνωμα</b>. Μοριακά: μικροδορυφορική αστάθεια (MSI) 20%–30%, μεταλλάξεις APC (γονίδιο APC, adenomatous polyposis coli), απενεργοποίηση p53 και p16.<div class=\"chain\"><b>Γαστρίτιδα (H. pylori) → ατροφία → εντερική μεταπλασία → δυσπλασία → αδενοκαρκίνωμα</b></div></li><li><b>Διάχυτος τύπος — απώλεια της κυτταρικής πρόσφυσης:</b> το πρωταρχικό γεγονός είναι η απώλεια της <b>E-καντχερίνης</b> (ασβεστιοεξαρτώμενη πρωτεΐνη πρόσφυσης, γονίδιο CDH1, 16q22). Είναι μειωμένη ή απούσα στο ~50% των σποραδικών διάχυτων καρκίνων· οι γαμετικές μεταλλάξεις του CDH1 προκαλούν το αυτοσωμικό επικρατές σύνδρομο HDGC. Χωρίς E-καντχερίνη, τα κύτταρα χάνουν την πολικότητά τους και αποκολλώνται μεμονωμένα (επιθηλιο-μεσεγχυματική μετάβαση, EMT)· διηθούν διατοιχωματικά και λεμφαγγειακά από νωρίς και διασπείρονται συχνά στο περιτόναιο.<div class=\"chain\"><b>Απώλεια E-καντχερίνης (CDH1) → απώλεια πολικότητας → μεμονωμένα κύτταρα → πρώιμη διήθηση → περιτόναιο</b></div></li></ul>"
   }
  ],
  "blocks": [
   {
    "type": "heading",
    "number": 2,
    "text": "Ενσωματωμένες εικόνες βιβλιογραφίας και αναλυτική επεξήγηση"
   },
   {
    "type": "photo",
    "code": "AP09_IMG_01"
   },
   {
    "type": "photo",
    "code": "AP09_IMG_02"
   },
   {
    "type": "photo",
    "code": "AP09_IMG_03"
   },
   {
    "type": "photo",
    "code": "AP09_IMG_04"
   },
   {
    "type": "photo",
    "code": "AP09_IMG_05"
   },
   {
    "type": "photo",
    "code": "AP09_IMG_06"
   },
   {
    "type": "heading",
    "number": 3,
    "text": "Αναλυτικός πίνακας της ιστολογικής ταξινόμησης κατά Laurén"
   },
   {
    "type": "paragraph",
    "html": "Σύνθεση από Sabiston 21η έκδ. (Table 49.5), CMDT (Current Medical Diagnosis and Treatment, σύγγραμμα) 2025, Mayo Clinic GI (γαστρεντερικός, gastrointestinal) Board Review και EUS (ενδοσκοπικός υπέρηχος, endoscopic ultrasound) Atlas (Table 13.12). Χρώμα: <b>πράσινο</b> ευνοϊκότερος (εντερικός), <b>κόκκινο</b> επιθετικότερος (διάχυτος), <b>κίτρινο</b> μεικτός."
   },
   {
    "type": "table",
    "code": "AP09_TAB_01",
    "image": "images/AP09_TAB_01.png",
    "title": "Πίνακας 1. Εντερικός, διάχυτος και μεικτός τύπος",
    "head": [
     "Κριτήριο",
     "Εντερικός τύπος",
     "Διάχυτος τύπος",
     "Μεικτός τύπος"
    ],
    "rows": [
     [
      "Συχνότητα",
      "~70%–80% (ο συχνότερος, σε πτώση)",
      "~20%–30% (σχετική αύξηση)",
      "Μικρότερο ποσοστό"
     ],
     [
      "Ηλικία και φύλο",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Μεγαλύτερη ηλικία (μέση ~68 έτη)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>άνδρες &gt; γυναίκες (2:1)</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Νεότεροι</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>γυναίκες ≥ άνδρες (ή 1:1)</span></div>",
      "Ενδιάμεση κατανομή"
     ],
     [
      "Αιτιολογία",
      "Περιβαλλοντική: H. pylori (60%–90%), ατροφική γαστρίτιδα, εντερική μεταπλασία (Correa), κακοήθης αναιμία, νιτρώδη/αλάτι, κάπνισμα",
      "Γενετική/οικογενής: ομάδα αίματος Α, οικογενής συσσώρευση, HDGC (1%–3% των γαστρικών καρκίνων)· ασθενέστερη σχέση με H. pylori",
      "Συνδυασμός"
     ],
     [
      "Ιστομορφολογία και ανάπτυξη",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Συνεκτικά κύτταρα με αδένες/σωληνάρια</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>σαφή όρια, συχνά πολυποειδής (Borrmann I–II)</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Απώλεια συνοχής, μεμονωμένα κύτταρα signet ring χωρίς αδένες</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>διάχυτη διηθητική ανάπτυξη (Borrmann IV / linitis plastica)</span></div>",
      "Αδενικές και διάχυτες περιοχές μαζί"
     ],
     [
      "Μοριακό προφίλ",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>MSI (20%–30%)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>μεταλλάξεις APC</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>απενεργοποίηση p53</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>p16</span></div>",
      "<div class=\"cl\"><b>Απώλεια E-καντχερίνης (CDH1:</b></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>~50% των σποραδικών</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>γαμετική στο HDGC)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>p53</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>p16</span></div>",
      "Ετερογενές"
     ],
     [
      "Κύρια οδός μετάστασης",
      "Αιματογενής (ήπαρ, πνεύμονες)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Διατοιχωματική</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>υποβλεννογόνια</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>λεμφαγγειακή και πρώιμη περιτοναϊκή</span></div>",
      "Διπλή"
     ],
     [
      "Πρόγνωση και όρια",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Ευνοϊκότερη</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>τυπικά όρια (≥ 3–5 cm)</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Δυσμενέστερη</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ευρύ όριο ≥ 5 cm, συχνά ολική γαστρεκτομή + ταχεία βιοψία</span></div>",
      "Με τα αυστηρότερα κριτήρια του διάχυτου"
     ]
    ],
    "risk": [
     null,
     null,
     null,
     null,
     null,
     null,
     null
    ],
    "tableHtml": "<div class=\"tblock\"><div class=\"tcap\">Πίνακας 1. Εντερικός, διάχυτος και μεικτός τύπος</div><table class=\"\"><colgroup><col style=\"width:17%\"><col style=\"width:30%\"><col style=\"width:30%\"><col style=\"width:23%\"></colgroup><thead><tr><th>Κριτήριο</th><th>Εντερικός τύπος</th><th>Διάχυτος τύπος</th><th>Μεικτός τύπος</th></tr></thead><tbody><tr><td>Συχνότητα</td><td>~70%–80% (ο συχνότερος, σε πτώση)</td><td>~20%–30% (σχετική αύξηση)</td><td>Μικρότερο ποσοστό</td></tr><tr><td>Ηλικία και φύλο</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Μεγαλύτερη ηλικία (μέση ~68 έτη)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>άνδρες &gt; γυναίκες (2:1)</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Νεότεροι</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>γυναίκες ≥ άνδρες (ή 1:1)</span></div></td><td>Ενδιάμεση κατανομή</td></tr><tr><td>Αιτιολογία</td><td>Περιβαλλοντική: H. pylori (60%–90%), ατροφική γαστρίτιδα, εντερική μεταπλασία (Correa), κακοήθης αναιμία, νιτρώδη/αλάτι, κάπνισμα</td><td>Γενετική/οικογενής: ομάδα αίματος Α, οικογενής συσσώρευση, HDGC (1%–3% των γαστρικών καρκίνων)· ασθενέστερη σχέση με H. pylori</td><td>Συνδυασμός</td></tr><tr><td>Ιστομορφολογία και ανάπτυξη</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Συνεκτικά κύτταρα με αδένες/σωληνάρια</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>σαφή όρια, συχνά πολυποειδής (Borrmann I–II)</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Απώλεια συνοχής, μεμονωμένα κύτταρα signet ring χωρίς αδένες</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>διάχυτη διηθητική ανάπτυξη (Borrmann IV / linitis plastica)</span></div></td><td>Αδενικές και διάχυτες περιοχές μαζί</td></tr><tr><td>Μοριακό προφίλ</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>MSI (20%–30%)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>μεταλλάξεις APC</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>απενεργοποίηση p53</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>p16</span></div></td><td><div class=\"cl\"><b>Απώλεια E-καντχερίνης (CDH1:</b></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>~50% των σποραδικών</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>γαμετική στο HDGC)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>p53</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>p16</span></div></td><td>Ετερογενές</td></tr><tr><td>Κύρια οδός μετάστασης</td><td>Αιματογενής (ήπαρ, πνεύμονες)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Διατοιχωματική</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>υποβλεννογόνια</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>λεμφαγγειακή και πρώιμη περιτοναϊκή</span></div></td><td>Διπλή</td></tr><tr><td>Πρόγνωση και όρια</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Ευνοϊκότερη</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>τυπικά όρια (≥ 3–5 cm)</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Δυσμενέστερη</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ευρύ όριο ≥ 5 cm, συχνά ολική γαστρεκτομή + ταχεία βιοψία</span></div></td><td>Με τα αυστηρότερα κριτήρια του διάχυτου</td></tr></tbody></table><div class=\"abl\"><b>Συντομογραφίες:</b> <b>APC:</b> πήξη με πλάσμα αργού (argon plasma coagulation) · <b>CDH1:</b> γονίδιο της Ε-καδερίνης · <b>H. pylori:</b> ελικοβακτηρίδιο του πυλωρού (Helicobacter pylori) · <b>HDGC:</b> κληρονομικός διάχυτος γαστρικός καρκίνος (hereditary diffuse gastric cancer) · <b>MSI:</b> μικροδορυφορική αστάθεια</div></div>",
    "abbreviationsLegend": "Πίνακας 1. Εντερικός, διάχυτος και μεικτός τύπος"
   },
   {
    "type": "table",
    "code": "AP09_TAB_02",
    "image": "images/AP09_TAB_02.png",
    "title": "Πίνακας 2. Κατηγορίες και θεραπευτική σημασία",
    "head": [
     "Τύπος",
     "Βιολογική συμπεριφορά",
     "Τι σημαίνει στην πράξη"
    ],
    "rows": [
     [
      "Εντερικός",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Λιγότερο επιθετικός</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>σαφή όρια</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>EMR/ESD επιτρέπεται σε cT1a N0 &lt; 2 cm χωρίς έλκος</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>τυπικά όρια.</span></div>"
     ],
     [
      "Μεικτός",
      "Διπλή συμπεριφορά",
      "Αντιμετωπίζεται όπως ο διάχυτος."
     ],
     [
      "Διάχυτος",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Επιθετικός</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ύπουλη υποβλεννογόνια και περιτοναϊκή διασπορά</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Όχι EMR/ESD</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>όριο ≥ 5 cm + ταχεία βιοψία</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>λαπαροσκόπηση</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>έλεγχος CDH1 στους νέους.</span></div>"
     ]
    ],
    "risk": [
     "lo",
     "mid",
     "hi"
    ],
    "tableHtml": "<div class=\"tblock\"><div class=\"tcap\">Πίνακας 2. Κατηγορίες και θεραπευτική σημασία</div><table class=\"\"><colgroup><col style=\"width:16%\"><col style=\"width:34%\"><col style=\"width:50%\"></colgroup><thead><tr><th>Τύπος</th><th>Βιολογική συμπεριφορά</th><th>Τι σημαίνει στην πράξη</th></tr></thead><tbody><tr class=\"lo\"><td>Εντερικός</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Λιγότερο επιθετικός</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>σαφή όρια</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>EMR/ESD επιτρέπεται σε cT1a N0 &lt; 2 cm χωρίς έλκος</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>τυπικά όρια.</span></div></td></tr><tr class=\"mid\"><td>Μεικτός</td><td>Διπλή συμπεριφορά</td><td>Αντιμετωπίζεται όπως ο διάχυτος.</td></tr><tr class=\"hi\"><td>Διάχυτος</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Επιθετικός</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ύπουλη υποβλεννογόνια και περιτοναϊκή διασπορά</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Όχι EMR/ESD</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>όριο ≥ 5 cm + ταχεία βιοψία</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>λαπαροσκόπηση</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>έλεγχος CDH1 στους νέους.</span></div></td></tr></tbody></table><div class=\"abl\"><b>Συντομογραφίες:</b> <b>CDH1:</b> γονίδιο της Ε-καδερίνης · <b>EMR:</b> ενδοσκοπική βλεννογονεκτομή (endoscopic mucosal resection) · <b>ESD:</b> ενδοσκοπική υποβλεννογόνια διατομή (endoscopic submucosal dissection)</div></div>",
    "abbreviationsLegend": "Πίνακας 2. Κατηγορίες και θεραπευτική σημασία"
   },
   {
    "type": "heading",
    "number": 4,
    "text": "Αλγόριθμος διαχείρισης βάσει της ταξινόμησης Laurén"
   },
   {
    "type": "algorithm",
    "code": "AP09_DIAG_01",
    "image": "images/AP09_DIAG_01.png",
    "caption": "<b>Αλγόριθμος 1.</b> Η θεραπευτική διακλάδωση με βάση τον τύπο Laurén και το στάδιο.",
    "abbreviationsLegend": "Αλγόριθμος 1. Η θεραπευτική διακλάδωση με βάση τον τύπο Laurén και το στάδιο."
   },
   {
    "type": "heading",
    "number": 5,
    "text": "Πίνακας αποτελεσμάτων και κλινικού χειρισμού"
   },
   {
    "type": "paragraph",
    "html": "Τα δεδομένα προέρχονται από τις πηγές του κειμένου (Sabiston, Fischer’s, CMDT, Mayo, μετα-αναλύσεις και τη Dutch gastric cancer trial)."
   },
   {
    "type": "table",
    "code": "AP09_TAB_03",
    "image": "images/AP09_TAB_03.png",
    "title": "Πίνακας 3. Κλινικά σενάρια και χειρισμός",
    "head": [
     "Σενάριο",
     "Δεδομένα και ποσοστά",
     "Κλινικός και χειρουργικός χειρισμός"
    ],
    "rows": [
     [
      "Πρώιμος εντερικός (T1a &lt; 2 cm, LVI−, χωρίς έλκος)",
      "Κίνδυνος λεμφαδενικών μεταστάσεων μόλις 0,2% (μετα-ανάλυση 9.800 ασθενών)",
      "EMR/ESD (τυπικά κριτήρια, Sabiston Box 49.4) χωρίς γαστρεκτομή"
     ],
     [
      "Πρώιμος διάχυτος / αδιαφοροποίητος (T1a)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Σημαντικά μεγαλύτερος κίνδυνος N+ (≥ 0,7% στα διευρυμένα κριτήρια</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>πολλαπλάσιος με υποβλεννογόνια διήθηση)</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Όχι EMR/ESD ρουτίνας</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ριζική γαστρεκτομή + D1+/D2 (εκτός μελετών ή βαριάς συννοσηρότητας)</span></div>"
     ],
     [
      "Επάρκεια ορίων (διάχυτος έναντι εντερικού)",
      "<div class=\"cl\"><b>Dutch gastric cancer trial:</b></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>10% είχαν R1</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>με 3ετή επιβίωση 18% έναντι 63% στο R0</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Διάχυτος: μακροσκοπικό όριο ≥ 5 cm + ταχεία βιοψία</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Εντερικός: ανεκτό μικρότερο όριο αν είναι R0</span></div>"
     ],
     [
      "PET/CT στον διάχυτο τύπο",
      "Χαμηλή ευαισθησία για τον πρωτοπαθή όγκο (πρώιμοι και διάχυτοι)",
      "Αρνητικό PET δεν αποκλείει νόσο ή εμφυτεύσεις → υποχρεωτική διαγνωστική λαπαροσκόπηση"
     ],
     [
      "Εντερική μεταπλασία (πρόδρομος του εντερικού)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Έως 9πλάσιος κίνδυνος</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>1 στους 40 εμφανίζει καρκίνο σε 20 έτη</span></div>",
      "Εκρίζωση H. pylori + ενδοσκοπική επιτήρηση ανά 3 έτη σε εκτεταμένη/πολυεστιακή μεταπλασία"
     ],
     [
      "Κληρονομικός διάχυτος καρκίνος (HDGC, CDH1+)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Δια βίου κίνδυνος ~70% ως τα 80 (&lt; 1% στα 20, 4% στα 30)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>σχεδόν πάντα κρυφό διηθητικό καρκίνωμα στον υποβλεννογόνιο</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Προφυλακτική ολική γαστρεκτομή μετά τα 20 έτη</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>στις γυναίκες επιτήρηση μαστού (μαστογραφία/MRI) για λοβιακό καρκίνο</span></div>"
     ]
    ],
    "risk": [
     "lo",
     "hi",
     "hi",
     "mid",
     "mid",
     "hi"
    ],
    "tableHtml": "<div class=\"tblock\"><div class=\"tcap\">Πίνακας 3. Κλινικά σενάρια και χειρισμός</div><table class=\"\"><colgroup><col style=\"width:22%\"><col style=\"width:38%\"><col style=\"width:40%\"></colgroup><thead><tr><th>Σενάριο</th><th>Δεδομένα και ποσοστά</th><th>Κλινικός και χειρουργικός χειρισμός</th></tr></thead><tbody><tr class=\"lo\"><td>Πρώιμος εντερικός (T1a &lt; 2 cm, LVI−, χωρίς έλκος)</td><td>Κίνδυνος λεμφαδενικών μεταστάσεων μόλις 0,2% (μετα-ανάλυση 9.800 ασθενών)</td><td>EMR/ESD (τυπικά κριτήρια, Sabiston Box 49.4) χωρίς γαστρεκτομή</td></tr><tr class=\"hi\"><td>Πρώιμος διάχυτος / αδιαφοροποίητος (T1a)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Σημαντικά μεγαλύτερος κίνδυνος N+ (≥ 0,7% στα διευρυμένα κριτήρια</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>πολλαπλάσιος με υποβλεννογόνια διήθηση)</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Όχι EMR/ESD ρουτίνας</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ριζική γαστρεκτομή + D1+/D2 (εκτός μελετών ή βαριάς συννοσηρότητας)</span></div></td></tr><tr class=\"hi\"><td>Επάρκεια ορίων (διάχυτος έναντι εντερικού)</td><td><div class=\"cl\"><b>Dutch gastric cancer trial:</b></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>10% είχαν R1</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>με 3ετή επιβίωση 18% έναντι 63% στο R0</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Διάχυτος: μακροσκοπικό όριο ≥ 5 cm + ταχεία βιοψία</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Εντερικός: ανεκτό μικρότερο όριο αν είναι R0</span></div></td></tr><tr class=\"mid\"><td>PET/CT στον διάχυτο τύπο</td><td>Χαμηλή ευαισθησία για τον πρωτοπαθή όγκο (πρώιμοι και διάχυτοι)</td><td>Αρνητικό PET δεν αποκλείει νόσο ή εμφυτεύσεις → υποχρεωτική διαγνωστική λαπαροσκόπηση</td></tr><tr class=\"mid\"><td>Εντερική μεταπλασία (πρόδρομος του εντερικού)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Έως 9πλάσιος κίνδυνος</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>1 στους 40 εμφανίζει καρκίνο σε 20 έτη</span></div></td><td>Εκρίζωση H. pylori + ενδοσκοπική επιτήρηση ανά 3 έτη σε εκτεταμένη/πολυεστιακή μεταπλασία</td></tr><tr class=\"hi\"><td>Κληρονομικός διάχυτος καρκίνος (HDGC, CDH1+)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Δια βίου κίνδυνος ~70% ως τα 80 (&lt; 1% στα 20, 4% στα 30)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>σχεδόν πάντα κρυφό διηθητικό καρκίνωμα στον υποβλεννογόνιο</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Προφυλακτική ολική γαστρεκτομή μετά τα 20 έτη</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>στις γυναίκες επιτήρηση μαστού (μαστογραφία/MRI) για λοβιακό καρκίνο</span></div></td></tr></tbody></table><div class=\"abl\"><b>Συντομογραφίες:</b> <b>CDH1:</b> γονίδιο της Ε-καδερίνης · <b>CT:</b> αξονική τομογραφία (computed tomography) · <b>EMR:</b> ενδοσκοπική βλεννογονεκτομή (endoscopic mucosal resection) · <b>ESD:</b> ενδοσκοπική υποβλεννογόνια διατομή (endoscopic submucosal dissection) · <b>H. pylori:</b> ελικοβακτηρίδιο του πυλωρού (Helicobacter pylori) · <b>HDGC:</b> κληρονομικός διάχυτος γαστρικός καρκίνος (hereditary diffuse gastric cancer) · <b>LVI:</b> λεμφαγγειακή διήθηση (lymphovascular invasion) · <b>MRI:</b> μαγνητική τομογραφία · <b>PET:</b> τομογραφία εκπομπής ποζιτρονίων</div></div>",
    "abbreviationsLegend": "Πίνακας 3. Κλινικά σενάρια και χειρισμός"
   },
   {
    "type": "chart",
    "code": "AP09_CHART_01",
    "image": "images/AP09_CHART_01.png",
    "caption": "<b>Γράφημα 1.</b> Οι 4 γονιδιωματικοί υπότυποι του γαστρικού καρκίνου κατά TCGA (Άτλας του Γονιδιώματος του Καρκίνου, The Cancer Genome Atlas)· ο εντερικός τύπος εμπλουτίζεται στους CIN (χρωμοσωμική αστάθεια, chromosomal instability) και MSI-high (υψηλή μικροδορυφορική αστάθεια, high microsatellite instability), ο διάχυτος στον γονιδιωματικά σταθερό.",
    "abbreviationsLegend": "Γράφημα 1. Οι 4 γονιδιωματικοί υπότυποι του γαστρικού καρκίνου κατά TCGA (Άτλας του Γονιδιώματος του Καρκίνου, The Cancer Genome Atlas)· ο εντερικός τύπος εμπλουτίζεται στους CIN (χρωμοσωμική αστάθεια, chromosomal instability) και MSI-high (υψηλή μικροδορυφορική αστάθεια, high microsatellite instability), ο διάχυτος στον γονιδιωματικά σταθερό."
   },
   {
    "type": "heading",
    "number": 6,
    "text": "Σχολιασμός αποτελεσμάτων και χειρισμός του ασθενούς"
   },
   {
    "type": "paragraph",
    "html": "<div><b>Η χειρουργική παγίδα της υποβλεννογόνιας επέκτασης στον διάχυτο τύπο.</b> Ο εντερικός τύπος σχηματίζει διακριτή μάζα με σαφή όρια. Αντίθετα, τα μεμονωμένα κύτταρα signet ring (χωρίς E-καντχερίνη) διηθούν τον υποβλεννογόνιο <b>πολύ πέρα</b> από ό,τι βλέπει ή ψηλαφά ο χειρουργός. Γι’ αυτό στον διάχυτο τύπο:</div><ul><li>στόχος είναι <b>≥ 5 cm</b> υγιούς τοιχώματος κεντρικά και περιφερικά, με <b>υποχρεωτική ταχεία βιοψία</b> των ορίων·</li><li>σε διάχυτο καρκίνο του μέσου/εγγύς στομάχου ή linitis plastica, η <b>ολική γαστρεκτομή</b> είναι η ασφαλέστερη επιλογή για R0·</li><li>ακόμη και στις ενδοσκοπικές βιοψίες, επειδή ο όγκος αναπτύσσεται κάτω από φαινομενικά φυσιολογικό βλεννογόνο, οι επιπόλαιες βιοψίες μπορεί να είναι ψευδώς αρνητικές → χρειάζονται <b>7–10 βαθιές</b> βιοψίες από τα χείλη και τη βάση του έλκους ή από πεπαχυμένη πτυχή.</li></ul>"
   },
   {
    "type": "paragraph",
    "html": "<b>Φορείς CDH1 (HDGC): γιατί αποτυγχάνει η ενδοσκοπική επιτήρηση.</b> Ο έλεγχος γίνεται όταν πληρούνται τα κριτήρια HDGC (π.χ. διάχυτος καρκίνος &lt; 40 ετών, ≥ 2 περιπτώσεις στην οικογένεια με ≥ 1 διάχυτο, ή διάχυτος γαστρικός + λοβιακός καρκίνος μαστού &lt; 50 ετών). Οι τυφλές βιοψίες έχουν πολύ χαμηλή ευαισθησία· σε περισσότερα από 80 παρασκευάσματα προφυλακτικών γαστρεκτομών βρέθηκαν κρυφές εστίες signet ring στον υποβλεννογόνιο. Η προφυλακτική ολική γαστρεκτομή μετά τα 20 είναι η μόνη οριστική πρόληψη."
   },
   {
    "type": "paragraph",
    "html": "<b>Πρόληψη του εντερικού τύπου: εκρίζωση του H. pylori.</b> Επειδή ο εντερικός τύπος προκύπτει από την ακολουθία Correa, η εκρίζωση (σε ατροφική γαστρίτιδα/εντερική μεταπλασία ή μετά από ενδοσκοπική εκτομή πρώιμου καρκίνου) μειώνει σημαντικά την επίπτωση του γαστρικού καρκίνου (κατά 54% σε μακροχρόνια τυχαιοποιημένη μελέτη στην Κίνα· HR [λόγος κινδύνου, hazard ratio] 0,37 σε μεγάλη αναδρομική μελέτη)."
   },
   {
    "type": "heading",
    "number": 7,
    "text": "Πώς συνδυάζεται η ταξινόμηση Laurén με τα άλλα συστήματα"
   },
   {
    "type": "paragraph",
    "html": "Η Laurén δίνει βιολογικό βάθος σε όλα τα ανατομικά, ενδοσκοπικά και κλινικά συστήματα του στομάχου."
   },
   {
    "type": "subheading",
    "text": "Α. Laurén + TNM (AJCC 8η έκδοση) και λεμφαδενεκτομή JGCA (D1+/D2)"
   },
   {
    "type": "paragraph",
    "html": "<div>Το TNM (όγκος – λεμφαδένες – μεταστάσεις, Tumour – Node – Metastasis) μετρά το βάθος (T) και τον αριθμό των λεμφαδένων (N)· ο τύπος Laurén αλλάζει τη στρατηγική <b>μέσα στο ίδιο στάδιο</b>:</div><ul><li><b>cT1a N0 (στάδιο IA):</b> EMR/ESD μόνο στον εντερικό τύπο (χωρίς έλκος, &lt; 2 cm, LVI [λεμφαγγειακή διήθηση, lymphovascular invasion]−)· ο διάχυτος, ακόμη και T1a, πηγαίνει σε ριζική γαστρεκτομή + λεμφαδενεκτομή.</li><li><b>≥ cT2 ή N+:</b> στον διάχυτο είναι απολύτως επιβεβλημένα η διαγνωστική λαπαροσκόπηση με κυτταρολογία (κρυφή περιτοναϊκή M1) και η τυπική D2 (≥ 15–16 λεμφαδένες) με όρια ≥ 5 cm.</li></ul>"
   },
   {
    "type": "subheading",
    "text": "Β. Laurén + μακροσκοπική ταξινόμηση Borrmann και ενδοσκοπική ταξινόμηση Παρίσι (τύπος 0)"
   },
   {
    "type": "paragraph",
    "html": "<ul><li><b>Προχωρημένοι όγκοι:</b> ο εντερικός τύπος αντιστοιχεί συνήθως σε Borrmann I (πολυποειδής) και II (μυκητοειδής), ο διάχυτος σε Borrmann IV (linitis plastica).</li><li><b>Πρώιμοι όγκοι (Παρίσι τύπου 0):</b> εντερικός τύπος με επίπεδη ή ελαφρώς επηρμένη μορφολογία (0-IIa/0-IIb) ευνοεί την επιτυχή θεραπευτική ESD.</li></ul>"
   },
   {
    "type": "subheading",
    "text": "Γ. Laurén + ενημερωμένο σύστημα Sydney και OLGA/OLGIM (ακολουθία Correa)"
   },
   {
    "type": "paragraph",
    "html": "Το σύστημα Sydney και τα στάδια OLGA (Operative Link for Gastritis Assessment, σταδιοποίηση ατροφίας)/OLGIM (Operative Link on Gastric Intestinal Metaplasia Assessment, σταδιοποίηση εντερικής μεταπλασίας · III–IV) ποσοτικοποιούν τις προκαρκινικές βλάβες (ατροφία, εντερική μεταπλασία) που οδηγούν στον εντερικό τύπο, επιτρέποντας την ανίχνευση της δυσπλασίας πριν γίνει διηθητικός καρκίνος. Ο διάχυτος τύπος συνήθως αναπτύσσεται <b>χωρίς</b> προηγούμενη ατροφία ή μεταπλασία."
   },
   {
    "type": "subheading",
    "text": "Δ. Laurén + Siewert–Stein (GEJ) και μοριακή ταξινόμηση TCGA"
   },
   {
    "type": "paragraph",
    "html": "<ul><li>Στη γαστροοισοφαγική συμβολή, οι όγκοι Siewert I (Barrett) είναι κατά κανόνα εντερικού τύπου, ενώ οι υποκαρδιακοί Τύπου III έχουν συχνότερα διάχυτη/signet ring ιστολογία — εξήγηση της επιθετικότερης συμπεριφοράς τους.</li><li>Στους 4 υποτύπους της TCGA (EBV [ιός Epstein–Barr] 9%, MSI-high 22%, γονιδιωματικά σταθερός 20%, χρωμοσωμική αστάθεια 50%), ο εντερικός εμπλουτίζεται στους CIN και MSI-high, ο διάχυτος στον γονιδιωματικά σταθερό με μεταλλάξεις CDH1.</li></ul>"
   },
   {
    "type": "redFlags",
    "title": "Red flags — σημεία κινδύνου",
    "html": "<ul><li><b>Διάχυτος τύπος σε cT1a → ΟΧΙ EMR/ESD:</b> ριζική γαστρεκτομή.</li><li><b>Όριο ≥ 5 cm + ταχεία βιοψία</b> στον διάχυτο: η διήθηση είναι αόρατη.</li><li><b>Αρνητικό PET δεν αποκλείει</b> διάχυτο καρκίνο ή περιτοναϊκές εμφυτεύσεις → λαπαροσκόπηση.</li><li><b>Διάχυτος καρκίνος &lt; 40 ετών ή οικογενειακό ιστορικό</b> → έλεγχος CDH1.</li><li><b>Επιπόλαιες βιοψίες μπορεί να είναι ψευδώς αρνητικές</b> → 7–10 βαθιές βιοψίες.</li></ul>"
   },
   {
    "type": "keyPoints",
    "title": "Κλινικά σημεία-κλειδιά",
    "html": "<ul><li><b>Εντερικός = αδένες · H. pylori · Correa · ήπαρ.</b></li><li><b>Διάχυτος = E-καντχερίνη (CDH1) · signet ring · linitis plastica · περιτόναιο.</b></li><li><b>Μεικτός = χειρισμός όπως ο διάχυτος.</b></li></ul>"
   }
  ],
  "verification": [
   {
    "type": "ok",
    "text": "Ορισμοί και χαρακτηριστικά των τύπων: σύμφωνα με Laurén P, Acta Pathol Microbiol Scand 1965, και Sabiston (Table 49.5)."
   },
   {
    "type": "ok",
    "text": "Υπότυποι TCGA (EBV ~9%, MSI ~22%, GS [γονιδιωματικά σταθερός υπότυπος, genomically stable] ~20%, CIN ~50%): σύμφωνα με Cancer Genome Atlas Research Network, Nature 2014."
   },
   {
    "type": "note",
    "text": "Τα κριτήρια HDGC του κειμένου (διάχυτος &lt; 40 ετών) είναι τα παλαιότερα (2010)· οι οδηγίες IGCLC (Διεθνής Σύνδεσμος για τον Γαστρικό Καρκίνο, International Gastric Cancer Linkage Consortium) 2020 τα διεύρυναν (π.χ. διάχυτος &lt; 50 ετών). Ο δια βίου κίνδυνος «~70%» προέρχεται από παλαιότερες σειρές· νεότερες μελέτες δίνουν ~40% στους άνδρες και ~30% στις γυναίκες. [?] Πηγή: Blair VR και συν., Lancet Oncol 2020;21:e386–97."
   },
   {
    "type": "note",
    "text": "Οι τιμές «μείωση 54%» και «HR 0,37» για την εκρίζωση του H. pylori αποδίδονται όπως στο κείμενο· δεν επαληθεύτηκαν ανεξάρτητα."
   },
   {
    "type": "note",
    "text": "Έγιναν 6 θέσεις εικόνων (οι «Εικόνες Βιβλίου» 1 και 3 ανέφεραν από 2 στοιχεία). Αφαιρέθηκαν οι αριθμοί παραπομπών και η τελική ερώτηση."
   }
  ],
  "abbreviations": [
   {
    "abbr": "AJCC",
    "full": "Αμερικανική Μικτή Επιτροπή για τον Καρκίνο (American Joint Committee on Cancer)"
   },
   {
    "abbr": "APC",
    "full": "πήξη με πλάσμα αργού (argon plasma coagulation)"
   },
   {
    "abbr": "CDH1",
    "full": "γονίδιο της Ε-καδερίνης"
   },
   {
    "abbr": "CIN",
    "full": "χρωμοσωμική αστάθεια (chromosomal instability)"
   },
   {
    "abbr": "CMDT",
    "full": "Current Medical Diagnosis and Treatment (σύγγραμμα)"
   },
   {
    "abbr": "CT",
    "full": "αξονική τομογραφία (computed tomography)"
   },
   {
    "abbr": "EBV",
    "full": "ιός Epstein–Barr"
   },
   {
    "abbr": "EGD",
    "full": "οισοφαγογαστροδωδεκαδακτυλοσκόπηση (esophagogastroduodenoscopy)"
   },
   {
    "abbr": "EMR",
    "full": "ενδοσκοπική βλεννογονεκτομή (endoscopic mucosal resection)"
   },
   {
    "abbr": "EMT",
    "full": "επιθηλιο-μεσεγχυματική μετάβαση (epithelial–mesenchymal transition)"
   },
   {
    "abbr": "ESD",
    "full": "ενδοσκοπική υποβλεννογόνια διατομή (endoscopic submucosal dissection)"
   },
   {
    "abbr": "EUS",
    "full": "ενδοσκοπικός υπέρηχος (endoscopic ultrasound)"
   },
   {
    "abbr": "FLOT",
    "full": "σχήμα χημειοθεραπείας 5-φθοριοουρακίλη, λευκοβορίνη, οξαλιπλατίνη, δοσεταξέλη"
   },
   {
    "abbr": "GEJ",
    "full": "γαστροοισοφαγική συμβολή (gastroesophageal junction)"
   },
   {
    "abbr": "GI",
    "full": "γαστρεντερικός (gastrointestinal)"
   },
   {
    "abbr": "GS",
    "full": "γονιδιωματικά σταθερός υπότυπος (genomically stable)"
   },
   {
    "abbr": "H. pylori",
    "full": "ελικοβακτηρίδιο του πυλωρού (Helicobacter pylori)"
   },
   {
    "abbr": "HDGC",
    "full": "κληρονομικός διάχυτος γαστρικός καρκίνος (hereditary diffuse gastric cancer)"
   },
   {
    "abbr": "HR",
    "full": "καρδιακή συχνότητα (heart rate)"
   },
   {
    "abbr": "IGCLC",
    "full": "Διεθνής Σύνδεσμος για τον Γαστρικό Καρκίνο (International Gastric Cancer Linkage Consortium)"
   },
   {
    "abbr": "JGCA",
    "full": "Ιαπωνική Εταιρεία Γαστρικού Καρκίνου (Japanese Gastric Cancer Association)"
   },
   {
    "abbr": "LVI",
    "full": "λεμφαγγειακή διήθηση (lymphovascular invasion)"
   },
   {
    "abbr": "MRI",
    "full": "μαγνητική τομογραφία"
   },
   {
    "abbr": "MSI",
    "full": "μικροδορυφορική αστάθεια"
   },
   {
    "abbr": "MSI-high",
    "full": "υψηλή μικροδορυφορική αστάθεια (high microsatellite instability)"
   },
   {
    "abbr": "OLGA",
    "full": "Operative Link for Gastritis Assessment (σταδιοποίηση ατροφίας)"
   },
   {
    "abbr": "OLGIM",
    "full": "Operative Link on Gastric Intestinal Metaplasia Assessment (σταδιοποίηση εντερικής μεταπλασίας)"
   },
   {
    "abbr": "PET",
    "full": "τομογραφία εκπομπής ποζιτρονίων"
   },
   {
    "abbr": "TCGA",
    "full": "Άτλας του Γονιδιώματος του Καρκίνου (The Cancer Genome Atlas)"
   },
   {
    "abbr": "TNM",
    "full": "όγκος – λεμφαδένες – μεταστάσεις (Tumour – Node – Metastasis)"
   },
   {
    "abbr": "ΧΘ",
    "full": "χημειοθεραπεία"
   }
  ],
  "sources": [
   "Laurén P. The two histological main types of gastric carcinoma: diffuse and so-called intestinal-type carcinoma. Acta Pathol Microbiol Scand 1965;64:31–49.",
   "Correa P. Human gastric carcinogenesis: a multistep and multifactorial process. Cancer Res 1992;52:6735–40.",
   "Cancer Genome Atlas Research Network. Comprehensive molecular characterization of gastric adenocarcinoma. Nature 2014;513:202–9.",
   "Blair VR, et al. Hereditary diffuse gastric cancer: updated clinical practice guidelines. Lancet Oncol 2020;21:e386–97.",
   "Townsend CM, et al. Sabiston Textbook of Surgery, 21η έκδ. Elsevier 2022, κεφ. 49.",
   "Mayo Clinic Gastroenterology and Hepatology Board Review, 6η έκδ., κεφ. 6.",
   "Fischer’s Mastery of Surgery, 7η έκδ. Wolters Kluwer 2019, κεφ. 88."
  ],
  "pdf": "AP09_Lauren_Istologiki.pdf"
 },
 {
  "id": "AP10",
  "order": 10,
  "kicker": "Πεπτικό · Στόμαχος · Γαστρικός καρκίνος · Μακροσκοπική ταξινόμηση · Σύστημα 10",
  "title": "Ταξινόμηση Borrmann",
  "subtitle": "Μακροσκοπική (ενδοσκοπική) ταξινόμηση του προχωρημένου γαστρικού καρκινώματος σε τύπους I–IV: όρια, ιστολογία, διασπορά και χειρουργική στρατηγική",
  "tags": [
   "Γαστρικός καρκίνος",
   "Borrmann",
   "Linitis plastica",
   "Laurén",
   "Διαγνωστική λαπαροσκόπηση"
  ],
  "summary": "<ul><li><b>Τι κάνει:</b> περιγράφει πώς <b>φαίνεται</b> ο προχωρημένος γαστρικός καρκίνος (≥ T2) στην ενδοσκόπηση, στην απεικόνιση και στο παρασκεύασμα.</li><li><b>Εντοπισμένοι (σαφή όρια):</b> <b>I</b> πολυποειδής · <b>II</b> μυκητοειδής/έλκος με σαφή, επηρμένα χείλη → συνήθως <b>εντερικός</b> τύπος, ευνοϊκότερη πρόγνωση.</li><li><b>Διηθητικοί (ασαφή όρια):</b> <b>III</b> εξελκωμένος διηθητικός · <b>IV</b> διάχυτα διηθητικός (<b>linitis plastica</b>, «στόμαχος δίκην ασκού») → συνήθως <b>διάχυτος</b> τύπος.</li><li><b>Τύπος IV = παγίδα:</b> ο βλεννογόνος φαίνεται φυσιολογικός, οι επιφανειακές βιοψίες «βγαίνουν» αρνητικές → <b>EUS (ενδοσκοπικός υπέρηχος, endoscopic ultrasound) + βαθιές βιοψίες</b>.</li><li><b>Θεραπεία:</b> I–II → συχνά <b>άπω υφολική</b> + D2 · III–IV → <b>υποχρεωτική λαπαροσκόπηση</b>, συνήθως <b>ολική γαστρεκτομή</b>, όριο <b>≥ 5 cm</b> + ταχεία βιοψία.</li></ul>",
  "intro": [
   {
    "title": "(α) Ανάγκη που εξυπηρετεί",
    "html": "<div>Το γαστρικό αδενοκαρκίνωμα είναι πάνω από το 90%–95% των γαστρικών νεοπλασμάτων και στη Δύση διαγιγνώσκεται κυρίως σε προχωρημένο στάδιο, όταν ο ασθενής έχει πια συμπτώματα.</div><ul><li>Οι επιφανειακές βλάβες (βλεννογόνος ή υποβλεννογόνιος — πρώιμος γαστρικός καρκίνος, EGC) ταξινομούνται ενδοσκοπικά κατά <b>Παρίσι</b> (τύπος 0).</li><li>Οι <b>προχωρημένοι</b> όγκοι (διηθούν τον ιδίως μυϊκό χιτώνα και βαθύτερα) έχουν τεράστια μακροσκοπική ποικιλία: από ευδιάκριτες ενδοαυλικές μάζες έως διάχυτες υποβλεννογόνιες σκληρύνσεις χωρίς όρια.</li></ul><div>Η ταξινόμηση <b>Borrmann</b> (πρώτη μορφή 1911, διεθνής καθιέρωση 1926) δίνει μια τυποποιημένη οπτική γλώσσα για ενδοσκόπους, ακτινολόγους, χειρουργούς και παθολογοανατόμους και, κυρίως, βοηθά να αναγνωριστεί έγκαιρα η εξαιρετικά επιθετική <b>διάχυτα διηθητική</b> μορφή (τύπος IV / linitis plastica) με τη δυσμενή πρόγνωση.</div>"
   },
   {
    "title": "(β) Πότε εφαρμόζεται",
    "html": "<div>Στην αρχική διαγνωστική γαστροσκόπηση (EGD [οισοφαγογαστροδωδεκαδακτυλοσκόπηση, esophagogastroduodenoscopy]), ακτινολογικά (αξονική, βαριούχο γεύμα) ή μακροσκοπικά στο χειρουργικό παρασκεύασμα, σε κάθε ασθενή με προχωρημένο γαστρικό καρκίνωμα. Ο τύπος που αναγνωρίζεται στην ενδοσκόπηση:</div><ul><li>καθοδηγεί τη <b>λήψη των βιοψιών</b> (οι ελκωτικές και οι διάχυτες μορφές θέλουν πολλές και βαθύτερες βιοψίες, για να μη βγουν ψευδώς αρνητικές)·</li><li>οδηγεί σε <b>EUS</b> όταν οι πτυχές είναι πεπαχυμένες·</li><li>προετοιμάζει τον χειρουργό για <b>εκτεταμένη εκτομή</b> (ολική γαστρεκτομή) ή για <b>κρυφή περιτοναϊκή διασπορά</b>.</li></ul>"
   },
   {
    "title": "(γ) Πώς λειτουργεί",
    "html": "<div>Τέσσερις κλασικοί τύποι (I–IV), με κριτήρια την εξωφυτική προβολή, την εξέλκωση και, κυρίως, τη <b>σαφήνεια των ορίων</b> ως προς το γύρω τοίχωμα.</div><ul><li><b>Εντοπισμένες μορφές (σαφή όρια):</b><ul class=\"sublist\"><li><b>Τύπος I — πολυποειδής (polypoid):</b> εξωφυτική μάζα ευρείας βάσης που προβάλλει στον αυλό, σαφώς αφοριζόμενη, συνήθως χωρίς εκτεταμένη εξέλκωση.</li><li><b>Τύπος II — μυκητοειδής/ελκωτικός με σαφή όρια (fungating):</b> εξελκωμένο καρκίνωμα με επηρμένα, περιγεγραμμένα χείλη, καθαρά χωρισμένα από το υγιές τοίχωμα.</li></ul></li><li><b>Διηθητικές μορφές (ασαφή όρια):</b><ul class=\"sublist\"><li><b>Τύπος III — εξελκωμένος διηθητικός (ulcerating infiltrating):</b> έλκος χωρίς σαφή όρια· η διήθηση απλώνεται ακανόνιστα μέσα στο γύρω τοίχωμα.</li><li><b>Τύπος IV — διάχυτα διηθητικός (linitis plastica):</b> διάχυτη ενδοτοιχωματική διήθηση, συνήθως χωρίς κυρίαρχο έλκος → παχύ, άκαμπτο τοίχωμα («στόμαχος δίκην ασκού ύδατος»).</li></ul></li></ul><div>Η ιαπωνική τροποποίηση (JGCA [Ιαπωνική Εταιρεία Γαστρικού Καρκίνου, Japanese Gastric Cancer Association]) προσθέτει τον <b>τύπο 0</b> (επιφανειακοί/πρώιμοι όγκοι κατά Παρίσι) και τον <b>τύπο 5</b> (μη ταξινομήσιμοι).</div>"
   },
   {
    "title": "(δ) Παθοφυσιολογικοί παράγοντες που εξετάζει",
    "html": "<div>Η μετάβαση από τον τύπο I στον IV αντανακλά διαφορές στη διακυτταρική συνοχή, στη διηθητική ικανότητα και στη βιολογική συμπεριφορά.</div><ul><li><b>Πολυποειδής και περιγεγραμμένη ανάπτυξη (τύποι I και II):</b> συνήθως πρόκειται για καλώς ή μετρίως διαφοροποιημένους όγκους με διατηρημένη κυτταρική πρόσφυση (συχνά εντερικός τύπος Laurén). Αναπτύσσονται κυρίως προς τον αυλό ή με «ωστικό», επηρμένο περιθώριο και προκαλούν χρόνια μικροαιμορραγία (σιδηροπενική αναιμία) ή, στο άντρο και στον πυλωρό, μηχανική απόφραξη της εξόδου.<div class=\"chain\"><b>Διατηρημένη πρόσφυση → ανάπτυξη προς τον αυλό → αναιμία ή απόφραξη</b></div></li><li><b>Υποβλεννογόνια διάχυση και πλαστική λινίτιδα (τύποι III και IV):</b> με την απώλεια της E-καντχερίνης (CDH1), μεμονωμένα κύτταρα signet ring διηθούν διάχυτα τον υποβλεννογόνιο και τον μυϊκό χιτώνα κάτω από φαινομενικά ακέραιο βλεννογόνο, με έντονη δεσμοπλαστική ινώδη αντίδραση. Το τοίχωμα παχαίνει, χάνει την ελαστικότητά του και δεν διατείνεται με το φαγητό (πρώιμος κορεσμός, απώλεια βάρους). Η επαφή με το πλούσιο λεμφικό και αγγειακό δίκτυο φέρνει πρώιμες λεμφαδενικές και περιτοναϊκές μεταστάσεις.<div class=\"chain\"><b>Απώλεια CDH1 (γονίδιο της Ε-καδερίνης) → υποβλεννογόνια διήθηση + ίνωση → άκαμπτο τοίχωμα → πρώιμος κορεσμός · πρώιμες μεταστάσεις</b></div></li></ul>"
   }
  ],
  "blocks": [
   {
    "type": "heading",
    "number": 2,
    "text": "Ενσωματωμένες εικόνες βιβλιογραφίας και αναλυτική επεξήγηση"
   },
   {
    "type": "photo",
    "code": "AP10_IMG_01"
   },
   {
    "type": "photo",
    "code": "AP10_IMG_02"
   },
   {
    "type": "photo",
    "code": "AP10_IMG_03"
   },
   {
    "type": "photo",
    "code": "AP10_IMG_04"
   },
   {
    "type": "photo",
    "code": "AP10_IMG_05"
   },
   {
    "type": "photo",
    "code": "AP10_IMG_06"
   },
   {
    "type": "photo",
    "code": "AP10_IMG_07"
   },
   {
    "type": "photo",
    "code": "AP10_IMG_08"
   },
   {
    "type": "photo",
    "code": "AP10_IMG_09"
   },
   {
    "type": "photo",
    "code": "AP10_IMG_10"
   },
   {
    "type": "photo",
    "code": "AP10_IMG_11"
   },
   {
    "type": "heading",
    "number": 3,
    "text": "Αναλυτικός πίνακας της ταξινόμησης Borrmann (τύποι I–IV και συμπληρωματικοί JGCA 0, 5)"
   },
   {
    "type": "paragraph",
    "html": "Σύνθεση από Sabiston 21η έκδ., Textbook of Surgical Gastroenterology (Table 3), ΑΠΘ Γενική Χειρουργική και Gastroenterological Endoscopy. Χρώμα: <b>πράσινο</b> εντοπισμένοι (ευνοϊκότεροι), <b>κίτρινο</b> διηθητικός τύπος III, <b>κόκκινο</b> τύπος IV."
   },
   {
    "type": "table",
    "code": "AP10_TAB_01",
    "image": "images/AP10_TAB_01.png",
    "title": "Πίνακας 1. Οι τύποι Borrmann: μορφολογία, ιστολογία, απεικόνιση",
    "head": [
     "Τύπος",
     "Μακροσκοπική / ενδοσκοπική περιγραφή",
     "Συνήθης ιστολογία (Laurén)",
     "Απεικόνιση / EUS"
    ],
    "rows": [
     [
      "(0 — JGCA) Επιφανειακός (EGC)",
      "<div class=\"cl\">Πρώιμος καρκίνος (βλεννογόνος/υποβλεννογόνιος):</div><div class=\"cb l0\"><span class=\"mk\">•</span><span>0-Ip/Is</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>0-IIa/IIb/IIc</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>0-III</span></div>",
      "Κυρίως εντερικός (ευνοϊκός για ESD)",
      "EUS: ακέραιος ιδίως μυϊκός χιτώνας (T1)"
     ],
     [
      "I — εντοπισμένος (πολυποειδής)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Πολυποειδής όγκος ευρείας βάσης που προβάλλει στον αυλό</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>σαφώς αφοριζόμενος</span></div>",
      "Εντερικός (αδενικός, καλώς/μετρίως διαφοροποιημένος)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Ενδοαυλική πολυποειδής μάζα στην αξονική</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>σαφή όρια στον EUS</span></div>"
     ],
     [
      "II — εντοπισμένος (μυκητοειδής/ελκωτικός)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Εξελκωμένο καρκίνωμα με επηρμένα</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>σαφώς περιγεγραμμένα χείλη</span></div>",
      "Συνήθως εντερικός",
      "Κακοήθης ελκωτικός κρατήρας με επηρμένο χείλος «αναχώματος»"
     ],
     [
      "III — διηθητικός (εξελκωμένος διηθητικός)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Εξελκωμένο καρκίνωμα χωρίς σαφή όρια</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>με διήθηση του γύρω τοιχώματος</span></div>",
      "Μεικτός ή διάχυτος / πτωχώς διαφοροποιημένος",
      "Ασαφής πάχυνση του τοιχώματος πέρα από το έλκος (EUS/αξονική)"
     ],
     [
      "IV — διάχυτα διηθητικός (linitis plastica)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Διάχυτη διήθηση και ακαμψία χωρίς κυρίαρχο έλκος</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>οι πτυχές δεν ανοίγουν με τον αέρα</span></div>",
      "Διάχυτος (signet ring, ↓ CDH1)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>«Ασκός ύδατος» στο βαριούχο γεύμα</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>καταστροφή όλων των στιβάδων στον EUS</span></div>"
     ],
     [
      "(5 — JGCA) Μη ταξινομήσιμος",
      "Όγκος που δεν ταιριάζει σε καμία κατηγορία",
      "Μεικτός / αδιαφοροποίητος",
      "Μεταβλητά ευρήματα"
     ]
    ],
    "risk": [
     null,
     "lo",
     "lo",
     "mid",
     "hi",
     null
    ],
    "tableHtml": "<div class=\"tblock\"><div class=\"tcap\">Πίνακας 1. Οι τύποι Borrmann: μορφολογία, ιστολογία, απεικόνιση</div><table class=\"\"><colgroup><col style=\"width:16%\"><col style=\"width:34%\"><col style=\"width:22%\"><col style=\"width:28%\"></colgroup><thead><tr><th>Τύπος</th><th>Μακροσκοπική / ενδοσκοπική περιγραφή</th><th>Συνήθης ιστολογία (Laurén)</th><th>Απεικόνιση / EUS</th></tr></thead><tbody><tr><td>(0 — JGCA) Επιφανειακός (EGC)</td><td><div class=\"cl\">Πρώιμος καρκίνος (βλεννογόνος/υποβλεννογόνιος):</div><div class=\"cb l0\"><span class=\"mk\">•</span><span>0-Ip/Is</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>0-IIa/IIb/IIc</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>0-III</span></div></td><td>Κυρίως εντερικός (ευνοϊκός για ESD)</td><td>EUS: ακέραιος ιδίως μυϊκός χιτώνας (T1)</td></tr><tr class=\"lo\"><td>I — εντοπισμένος (πολυποειδής)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Πολυποειδής όγκος ευρείας βάσης που προβάλλει στον αυλό</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>σαφώς αφοριζόμενος</span></div></td><td>Εντερικός (αδενικός, καλώς/μετρίως διαφοροποιημένος)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Ενδοαυλική πολυποειδής μάζα στην αξονική</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>σαφή όρια στον EUS</span></div></td></tr><tr class=\"lo\"><td>II — εντοπισμένος (μυκητοειδής/ελκωτικός)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Εξελκωμένο καρκίνωμα με επηρμένα</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>σαφώς περιγεγραμμένα χείλη</span></div></td><td>Συνήθως εντερικός</td><td>Κακοήθης ελκωτικός κρατήρας με επηρμένο χείλος «αναχώματος»</td></tr><tr class=\"mid\"><td>III — διηθητικός (εξελκωμένος διηθητικός)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Εξελκωμένο καρκίνωμα χωρίς σαφή όρια</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>με διήθηση του γύρω τοιχώματος</span></div></td><td>Μεικτός ή διάχυτος / πτωχώς διαφοροποιημένος</td><td>Ασαφής πάχυνση του τοιχώματος πέρα από το έλκος (EUS/αξονική)</td></tr><tr class=\"hi\"><td>IV — διάχυτα διηθητικός (linitis plastica)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Διάχυτη διήθηση και ακαμψία χωρίς κυρίαρχο έλκος</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>οι πτυχές δεν ανοίγουν με τον αέρα</span></div></td><td>Διάχυτος (signet ring, ↓ CDH1)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>«Ασκός ύδατος» στο βαριούχο γεύμα</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>καταστροφή όλων των στιβάδων στον EUS</span></div></td></tr><tr><td>(5 — JGCA) Μη ταξινομήσιμος</td><td>Όγκος που δεν ταιριάζει σε καμία κατηγορία</td><td>Μεικτός / αδιαφοροποίητος</td><td>Μεταβλητά ευρήματα</td></tr></tbody></table><div class=\"abl\"><b>Συντομογραφίες:</b> <b>CDH1:</b> γονίδιο της Ε-καδερίνης · <b>EGC:</b> πρώιμος γαστρικός καρκίνος (early gastric cancer) · <b>ESD:</b> ενδοσκοπική υποβλεννογόνια διατομή (endoscopic submucosal dissection) · <b>EUS:</b> ενδοσκοπικός υπέρηχος (endoscopic ultrasound) · <b>JGCA:</b> Ιαπωνική Εταιρεία Γαστρικού Καρκίνου (Japanese Gastric Cancer Association)</div></div>",
    "abbreviationsLegend": "Πίνακας 1. Οι τύποι Borrmann: μορφολογία, ιστολογία, απεικόνιση"
   },
   {
    "type": "table",
    "code": "AP10_TAB_02",
    "image": "images/AP10_TAB_02.png",
    "title": "Πίνακας 2. Χειρουργική στρατηγική ανά τύπο",
    "head": [
     "Τύπος",
     "Χειρουργική στρατηγική και όρια εκτομής"
    ],
    "rows": [
     [
      "0 (EGC)",
      "EMR/ESD (σε επιλεγμένο T1a) ή γαστρεκτομή + D1+/D2"
     ],
     [
      "I",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Άπω υφολική (σε περιφερικό όγκο) ή ολική γαστρεκτομή + D2</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>τυπικά όρια R0 (≥ 3–5 cm)</span></div>"
     ],
     [
      "II",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Άπω υφολική ή ολική γαστρεκτομή + D2</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>βιοψίες από τα χείλη και τη βάση του έλκους</span></div>"
     ],
     [
      "III",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Περιεγχειρητική ΧΘ + R0 γαστρεκτομή + D2</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ευρύτερα όρια (≥ 5 cm) + ταχεία βιοψία</span></div>"
     ],
     [
      "IV",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Υποχρεωτική διαγνωστική λαπαροσκόπηση + κυτταρολογία</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>συνήθως ολική γαστρεκτομή + D2 + ταχεία βιοψία</span></div>"
     ],
     [
      "5",
      "Εξατομικευμένη ογκολογική εκτομή R0 + D2"
     ]
    ],
    "risk": [
     null,
     "lo",
     "lo",
     "mid",
     "hi",
     null
    ],
    "tableHtml": "<div class=\"tblock\"><div class=\"tcap\">Πίνακας 2. Χειρουργική στρατηγική ανά τύπο</div><table class=\"\"><colgroup><col style=\"width:22%\"><col style=\"width:78%\"></colgroup><thead><tr><th>Τύπος</th><th>Χειρουργική στρατηγική και όρια εκτομής</th></tr></thead><tbody><tr><td>0 (EGC)</td><td>EMR/ESD (σε επιλεγμένο T1a) ή γαστρεκτομή + D1+/D2</td></tr><tr class=\"lo\"><td>I</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Άπω υφολική (σε περιφερικό όγκο) ή ολική γαστρεκτομή + D2</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>τυπικά όρια R0 (≥ 3–5 cm)</span></div></td></tr><tr class=\"lo\"><td>II</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Άπω υφολική ή ολική γαστρεκτομή + D2</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>βιοψίες από τα χείλη και τη βάση του έλκους</span></div></td></tr><tr class=\"mid\"><td>III</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Περιεγχειρητική ΧΘ + R0 γαστρεκτομή + D2</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ευρύτερα όρια (≥ 5 cm) + ταχεία βιοψία</span></div></td></tr><tr class=\"hi\"><td>IV</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Υποχρεωτική διαγνωστική λαπαροσκόπηση + κυτταρολογία</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>συνήθως ολική γαστρεκτομή + D2 + ταχεία βιοψία</span></div></td></tr><tr><td>5</td><td>Εξατομικευμένη ογκολογική εκτομή R0 + D2</td></tr></tbody></table><div class=\"abl\"><b>Συντομογραφίες:</b> <b>EGC:</b> πρώιμος γαστρικός καρκίνος (early gastric cancer) · <b>EMR:</b> ενδοσκοπική βλεννογονεκτομή (endoscopic mucosal resection) · <b>ESD:</b> ενδοσκοπική υποβλεννογόνια διατομή (endoscopic submucosal dissection) · <b>ΧΘ:</b> χημειοθεραπεία</div></div>",
    "abbreviationsLegend": "Πίνακας 2. Χειρουργική στρατηγική ανά τύπο"
   },
   {
    "type": "heading",
    "number": 4,
    "text": "Αλγόριθμος διαχείρισης βάσει της ταξινόμησης Borrmann"
   },
   {
    "type": "algorithm",
    "code": "AP10_DIAG_01",
    "image": "images/AP10_DIAG_01.png",
    "caption": "<b>Αλγόριθμος 1.</b> Από την ενδοσκοπική υποψία στη θεραπεία: εντοπισμένοι (I–II) έναντι διηθητικών (III–IV) τύπων.",
    "abbreviationsLegend": "Αλγόριθμος 1. Από την ενδοσκοπική υποψία στη θεραπεία: εντοπισμένοι (I–II) έναντι διηθητικών (III–IV) τύπων."
   },
   {
    "type": "heading",
    "number": 5,
    "text": "Πίνακας αποτελεσμάτων και κλινικού χειρισμού"
   },
   {
    "type": "paragraph",
    "html": "Τα ποσοστά προέρχονται από τις πηγές του κειμένου (Sabiston, Textbook of Surgical Gastroenterology, Gastroenterological Endoscopy)."
   },
   {
    "type": "table",
    "code": "AP10_TAB_03",
    "image": "images/AP10_TAB_03.png",
    "title": "Πίνακας 3. Αποτελέσματα και χειρισμός",
    "head": [
     "Κατάσταση",
     "Δεδομένα και ποσοστά",
     "Κλινικός και χειρουργικός χειρισμός"
    ],
    "rows": [
     [
      "Διαγνωστική ακρίβεια ενδοσκόπησης και βιοψιών",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Μακροσκοπική διάκριση καλοήθους–κακοήθους έλκους: ~75% (52%–94%)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>1η σειρά βιοψιών: 49%–56% (έως 67% με τη μέθοδο τεταρτημορίων)</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>7–10 βιοψίες (χείλη + βάση) ανά τεταρτημόριο</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Τύπος IV με αρνητικές επιφανειακές βιοψίες → EUS + βαθιές βιοψίες/FNA</span></div>"
     ],
     [
      "Κρυφή μεταστατική νόσος (τύποι III και IV)",
      "Η λαπαροσκόπηση/κυτταρολογία βρίσκει κρυφές περιτοναϊκές ή ηπατικές μεταστάσεις στο 20%–40% των ακτινολογικά «εξαιρέσιμων»",
      "Υποχρεωτική διαγνωστική λαπαροσκόπηση με περιτοναϊκή έκπλυση πριν από νεοεπικουρική αγωγή και λαπαροτομία"
     ],
     [
      "Θετική κυτταρολογία χωρίς ορατά οζίδια",
      "Πρόγνωση όπως στο M1 (5ετής επιβίωση στην περιτοναϊκή καρκινωμάτωση σχεδόν 0%)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Όχι ριζική γαστρεκτομή ρουτίνας</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Συστηματική ΧΘ (± CRS/HIPEC σε αυστηρά επιλεγμένους με PCI ≤ 7)</span></div>"
     ],
     [
      "Εκτομή R0 έναντι R1",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Μόνο η R0 είναι δυνητικά ιάσιμη</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>τα θετικά όρια (συχνά στους III/IV) εκμηδενίζουν την επιβίωση</span></div>",
      "Τύποι III/IV: όριο ≥ 5 cm από το μακροσκοπικό όριο + υποχρεωτική ταχεία βιοψία (συχνά ολική γαστρεκτομή)"
     ],
     [
      "Πρόγνωση τύπου IV (linitis plastica)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Ταχεία εξέλιξη</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>πρώιμη λεμφαδενική/περιτοναϊκή διασπορά</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>πτωχή ανταπόκριση στη ΧΘ</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>πολύ δυσμενής πρόγνωση</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Περιεγχειρητική ΧΘ + ολική γαστρεκτομή R0 + D2</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Αναζήτηση όγκου Krukenberg (ωοθήκες) και ραφιού Blumer (ορθό)</span></div>"
     ]
    ],
    "risk": [
     "mid",
     "hi",
     "hi",
     "mid",
     "hi"
    ],
    "tableHtml": "<div class=\"tblock\"><div class=\"tcap\">Πίνακας 3. Αποτελέσματα και χειρισμός</div><table class=\"\"><colgroup><col style=\"width:22%\"><col style=\"width:36%\"><col style=\"width:42%\"></colgroup><thead><tr><th>Κατάσταση</th><th>Δεδομένα και ποσοστά</th><th>Κλινικός και χειρουργικός χειρισμός</th></tr></thead><tbody><tr class=\"mid\"><td>Διαγνωστική ακρίβεια ενδοσκόπησης και βιοψιών</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Μακροσκοπική διάκριση καλοήθους–κακοήθους έλκους: ~75% (52%–94%)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>1η σειρά βιοψιών: 49%–56% (έως 67% με τη μέθοδο τεταρτημορίων)</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>7–10 βιοψίες (χείλη + βάση) ανά τεταρτημόριο</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Τύπος IV με αρνητικές επιφανειακές βιοψίες → EUS + βαθιές βιοψίες/FNA</span></div></td></tr><tr class=\"hi\"><td>Κρυφή μεταστατική νόσος (τύποι III και IV)</td><td>Η λαπαροσκόπηση/κυτταρολογία βρίσκει κρυφές περιτοναϊκές ή ηπατικές μεταστάσεις στο 20%–40% των ακτινολογικά «εξαιρέσιμων»</td><td>Υποχρεωτική διαγνωστική λαπαροσκόπηση με περιτοναϊκή έκπλυση πριν από νεοεπικουρική αγωγή και λαπαροτομία</td></tr><tr class=\"hi\"><td>Θετική κυτταρολογία χωρίς ορατά οζίδια</td><td>Πρόγνωση όπως στο M1 (5ετής επιβίωση στην περιτοναϊκή καρκινωμάτωση σχεδόν 0%)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Όχι ριζική γαστρεκτομή ρουτίνας</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Συστηματική ΧΘ (± CRS/HIPEC σε αυστηρά επιλεγμένους με PCI ≤ 7)</span></div></td></tr><tr class=\"mid\"><td>Εκτομή R0 έναντι R1</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Μόνο η R0 είναι δυνητικά ιάσιμη</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>τα θετικά όρια (συχνά στους III/IV) εκμηδενίζουν την επιβίωση</span></div></td><td>Τύποι III/IV: όριο ≥ 5 cm από το μακροσκοπικό όριο + υποχρεωτική ταχεία βιοψία (συχνά ολική γαστρεκτομή)</td></tr><tr class=\"hi\"><td>Πρόγνωση τύπου IV (linitis plastica)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Ταχεία εξέλιξη</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>πρώιμη λεμφαδενική/περιτοναϊκή διασπορά</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>πτωχή ανταπόκριση στη ΧΘ</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>πολύ δυσμενής πρόγνωση</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Περιεγχειρητική ΧΘ + ολική γαστρεκτομή R0 + D2</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Αναζήτηση όγκου Krukenberg (ωοθήκες) και ραφιού Blumer (ορθό)</span></div></td></tr></tbody></table><div class=\"abl\"><b>Συντομογραφίες:</b> <b>CRS:</b> κυτταρομειωτική χειρουργική (cytoreductive surgery) · <b>EUS:</b> ενδοσκοπικός υπέρηχος (endoscopic ultrasound) · <b>FNA:</b> παρακέντηση με λεπτή βελόνα (fine-needle aspiration) · <b>HIPEC:</b> υπερθερμική ενδοπεριτοναϊκή χημειοθεραπεία · <b>PCI:</b> δείκτης περιτοναϊκής διασποράς (peritoneal cancer index) · <b>ΧΘ:</b> χημειοθεραπεία</div></div>",
    "abbreviationsLegend": "Πίνακας 3. Αποτελέσματα και χειρισμός"
   },
   {
    "type": "chart",
    "code": "AP10_CHART_01",
    "image": "images/AP10_CHART_01.png",
    "caption": "<b>Γράφημα 1.</b> Διαγνωστική ακρίβεια: μακροσκοπική ενδοσκοπική διάκριση, πρώτη σειρά βιοψιών (μέση τιμή του εύρους 49%–56%) και μέθοδος τεταρτημορίων.",
    "abbreviationsLegend": "Γράφημα 1. Διαγνωστική ακρίβεια: μακροσκοπική ενδοσκοπική διάκριση, πρώτη σειρά βιοψιών (μέση τιμή του εύρους 49%–56%) και μέθοδος τεταρτημορίων."
   },
   {
    "type": "heading",
    "number": 6,
    "text": "Σχολιασμός αποτελεσμάτων και χειρισμός του ασθενούς"
   },
   {
    "type": "paragraph",
    "html": "<div><b>Η «ύπουλη» παγίδα του τύπου IV στην ενδοσκόπηση.</b> Στους τύπους I και II η βιοψία είναι εύκολη (εξωφυτικός όγκος, περιγεγραμμένο έλκος). Στον τύπο IV τα κύτταρα διηθούν τον υποβλεννογόνιο κάτω από <b>φυσιολογικό</b> επιφανειακό βλεννογόνο → οι επιφανειακές βιοψίες συχνά δείχνουν μόνο «χρόνια γαστρίτιδα».</div><div>Για να μη χαθεί η διάγνωση:</div><ul><li>προσέχουμε την <b>απώλεια της διατασιμότητας</b> των πτυχών με την εμφύσηση αέρα·</li><li>κάνουμε αμέσως <b>EUS</b> (εξάλειψη της αρχιτεκτονικής όλων των στιβάδων)·</li><li>παίρνουμε <b>βαθιές</b> βιοψίες (bite-on-bite), βιοψία με <b>βρόχο</b> ή <b>EUS-FNA</b> (βιοψία με λεπτή βελόνα υπό ενδοσκοπικό υπερηχογράφο, endoscopic ultrasound-guided fine-needle aspiration).</li></ul>"
   },
   {
    "type": "paragraph",
    "html": "<b>Σημεία προχωρημένης διασποράς στη φυσική εξέταση.</b> Ιδίως στους τύπους III και IV αναζητούνται συστηματικά: λεμφαδένας <b>Virchow</b> (αριστερός υπερκλείδιος), λεμφαδένας <b>Irish</b> (αριστερός πρόσθιος μασχαλιαίος), οζίδιο <b>Sister Mary Joseph</b> (ομφαλός), <b>ασκίτης</b>, <b>ράφι Blumer</b> (μάζα στον δουγλάσειο χώρο στη δακτυλική εξέταση) και όγκος <b>Krukenberg</b> (διογκωμένες ωοθήκες)."
   },
   {
    "type": "paragraph",
    "html": "<div><b>Άπω υφολική ή ολική γαστρεκτομή και πολυοργανική εκτομή (T4b).</b></div><ul><li><b>Τύποι I και II</b> του άπω/μέσου στομάχου (σαφή όρια): αν εξασφαλίζεται αρνητικό εγγύς όριο 5 cm, η άπω υφολική γαστρεκτομή + D2 είναι ογκολογικά ισοδύναμη με την ολική.</li><li><b>Τύποι III και IV:</b> λόγω της ασαφούς υποβλεννογόνιας διήθησης χρειάζεται σχεδόν πάντα <b>ολική γαστρεκτομή</b> με Roux-en-Y και ταχεία βιοψία των ορίων· σε διήθηση γειτονικών οργάνων (T4b: πάγκρεας, εγκάρσιο κόλον, σπλήνας) χωρίς απομακρυσμένες μεταστάσεις (M0) → en bloc πολυοργανική εκτομή για R0.</li></ul>"
   },
   {
    "type": "heading",
    "number": 7,
    "text": "Πώς συνδυάζεται η ταξινόμηση Borrmann με τα άλλα συστήματα"
   },
   {
    "type": "paragraph",
    "html": "Η Borrmann είναι το μακροσκοπικό θεμέλιο· στην πράξη συνδυάζεται με τέσσερα συστήματα."
   },
   {
    "type": "subheading",
    "text": "Α. Borrmann (προχωρημένος) + Παρίσι / JGCA τύπος 0 (πρώιμος καρκίνος)"
   },
   {
    "type": "paragraph",
    "html": "<div>Τα δύο συστήματα καλύπτουν μαζί όλο το φάσμα του γαστρικού καρκίνου (JGCA, Table 3):</div><ul><li><b>Τύπος 0</b> (Παρίσι: 0-I, 0-IIa/b/c, 0-III) → επιφανειακές, πρώιμες βλάβες (T1a/T1b), όπου συχνά γίνεται θεραπευτική EMR (ενδοσκοπική βλεννογονεκτομή, endoscopic mucosal resection)/ESD (ενδοσκοπική υποβλεννογόνια διατομή, endoscopic submucosal dissection).</li><li><b>Τύποι I–IV</b> (Borrmann) → προχωρημένα καρκινώματα (≥ T2): η ενδοσκοπική εκτομή αντενδείκνυται απόλυτα και χρειάζεται πολυπαραγοντική θεραπεία.</li></ul>"
   },
   {
    "type": "subheading",
    "text": "Β. Borrmann + ιστολογική ταξινόμηση Laurén"
   },
   {
    "type": "paragraph",
    "html": "<div>Ισχυρή μακρο-μικροσκοπική αντιστοίχιση:</div><ul><li><b>Τύποι I και II</b> → κατά κανόνα <b>εντερικός</b> τύπος (αδένες, καλύτερη πρόγνωση, ευκρινή όρια).</li><li><b>Τύπος IV</b> → κλασικά <b>διάχυτος</b> τύπος (signet ring, απώλεια CDH1, υποβλεννογόνια διασπορά, πτωχή πρόγνωση, όρια ≥ 5 cm).</li></ul>"
   },
   {
    "type": "subheading",
    "text": "Γ. Borrmann + TNM (AJCC 8η έκδοση) και λεμφαδενεκτομή JGCA (D2)"
   },
   {
    "type": "paragraph",
    "html": "Η Borrmann δείχνει την επιφανειακή αρχιτεκτονική· το TNM (όγκος – λεμφαδένες – μεταστάσεις, Tumour – Node – Metastasis) το βάθος (T) και τον αριθμό των λεμφαδένων (N). Ένας όγκος Borrmann III ή IV είναι στη συντριπτική πλειονότητα cT3–T4a/b → διαγνωστική λαπαροσκόπηση (αποκλεισμός περιτοναϊκής M1), περιεγχειρητική ΧΘ (χημειοθεραπεία) και τυπική D2 κατά JGCA (≥ 15–16 λεμφαδένες)."
   },
   {
    "type": "subheading",
    "text": "Δ. Borrmann IV + ταξινόμηση καυστικών γαστρικών στενώσεων και κριτήρια EUS"
   },
   {
    "type": "paragraph",
    "html": "Η εικόνα linitis plastica πρέπει να ξεχωριστεί από τις καλοήθεις μιμήσεις της: την <b>καυστική γαστρική στένωση τύπου IV</b> (διάχυτη ίνωση μετά από κατάποση καυστικού), το <b>πρωτοπαθές γαστρικό λέμφωμα</b> και τη <b>νόσο Ménétrier</b>. Ο διαχωρισμός γίνεται με το ιστορικό, τον EUS (όλες οι στιβάδες ή μόνο ο βλεννογόνος) και πολλαπλές βαθιές βιοψίες."
   },
   {
    "type": "redFlags",
    "title": "Red flags — σημεία κινδύνου",
    "html": "<ul><li><b>Παχιές, άκαμπτες πτυχές που δεν ανοίγουν με τον αέρα + αρνητική βιοψία</b> → σκέψη linitis plastica: EUS και βαθιές βιοψίες.</li><li><b>Τύποι III–IV</b> → υποχρεωτική διαγνωστική λαπαροσκόπηση (κρυφή M1 20%–40%).</li><li><b>Θετική περιτοναϊκή κυτταρολογία = M1:</b> όχι ριζική γαστρεκτομή ρουτίνας.</li><li><b>Virchow, Sister Mary Joseph, Blumer, Krukenberg, ασκίτης</b> → απομακρυσμένη διασπορά.</li><li><b>Αρνητικό PET (τομογραφία εκπομπής ποζιτρονίων) δεν αποκλείει</b> τύπο IV (signet ring).</li></ul>"
   },
   {
    "type": "keyPoints",
    "title": "Κλινικά σημεία-κλειδιά",
    "html": "<ul><li><b>I–II = εντοπισμένοι = εντερικός = σαφή όρια · III–IV = διηθητικοί = διάχυτος = ασαφή όρια.</b></li><li><b>Τύπος 0 = Παρίσι (πρώιμος) · I–IV = Borrmann (προχωρημένος).</b></li><li>Linitis plastica: «ο βλεννογόνος ψεύδεται» → EUS.</li></ul>"
   }
  ],
  "verification": [
   {
    "type": "ok",
    "text": "Ορισμοί των τύπων I–IV και συμπλήρωση από την JGCA (τύποι 0 και 5): σύμφωνα με Japanese Gastric Cancer Association, Japanese classification of gastric carcinoma, 3η αγγλική έκδ. (Gastric Cancer 2011) και Sabiston (FIG. 49.20)."
   },
   {
    "type": "ok",
    "text": "Η διαγνωστική λαπαροσκόπηση αποκαλύπτει κρυφή μεταστατική νόσο σε σημαντικό ποσοστό των ακτινολογικά εξαιρέσιμων (σειρές 20%–40%), όπως στο κείμενο."
   },
   {
    "type": "note",
    "text": "Η «Εικόνα Βιβλίου 2» ανέφερε 5 σχήματα του Gastroenterological Endoscopy και 4 του Atlas· έγιναν 5 θέσεις για τα πρώτα και 1 ενιαία για τα σχήματα του Atlas. Η «Εικόνα Βιβλίου 3» έγινε 3 θέσεις. Σύνολο 11 θέσεις."
   },
   {
    "type": "note",
    "text": "Στο Γράφημα 1 η πρώτη σειρά βιοψιών (49%–56%) σχεδιάζεται με τη μέση τιμή του εύρους (δηλώνεται στη λεζάντα)."
   },
   {
    "type": "note",
    "text": "Αφαιρέθηκαν οι αριθμοί παραπομπών και η τελική ερώτηση του NotebookLM."
   }
  ],
  "abbreviations": [
   {
    "abbr": "AJCC",
    "full": "Αμερικανική Μικτή Επιτροπή για τον Καρκίνο (American Joint Committee on Cancer)"
   },
   {
    "abbr": "CDH1",
    "full": "γονίδιο της Ε-καδερίνης"
   },
   {
    "abbr": "CRS",
    "full": "κυτταρομειωτική χειρουργική (cytoreductive surgery)"
   },
   {
    "abbr": "CT",
    "full": "αξονική τομογραφία (computed tomography)"
   },
   {
    "abbr": "ECF",
    "full": "σχήμα χημειοθεραπείας επιρουβικίνη, σισπλατίνη, 5-φθοριοουρακίλη"
   },
   {
    "abbr": "EGC",
    "full": "πρώιμος γαστρικός καρκίνος (early gastric cancer)"
   },
   {
    "abbr": "EGD",
    "full": "οισοφαγογαστροδωδεκαδακτυλοσκόπηση (esophagogastroduodenoscopy)"
   },
   {
    "abbr": "EMR",
    "full": "ενδοσκοπική βλεννογονεκτομή (endoscopic mucosal resection)"
   },
   {
    "abbr": "ESD",
    "full": "ενδοσκοπική υποβλεννογόνια διατομή (endoscopic submucosal dissection)"
   },
   {
    "abbr": "EUS",
    "full": "ενδοσκοπικός υπέρηχος (endoscopic ultrasound)"
   },
   {
    "abbr": "EUS-FNA",
    "full": "βιοψία με λεπτή βελόνα υπό ενδοσκοπικό υπερηχογράφο (endoscopic ultrasound-guided fine-needle aspiration)"
   },
   {
    "abbr": "FLOT",
    "full": "σχήμα χημειοθεραπείας 5-φθοριοουρακίλη, λευκοβορίνη, οξαλιπλατίνη, δοσεταξέλη"
   },
   {
    "abbr": "FNA",
    "full": "παρακέντηση με λεπτή βελόνα (fine-needle aspiration)"
   },
   {
    "abbr": "HER2",
    "full": "υποδοχέας 2 του ανθρώπινου επιδερμικού αυξητικού παράγοντα (human epidermal growth factor receptor 2)"
   },
   {
    "abbr": "HIPEC",
    "full": "υπερθερμική ενδοπεριτοναϊκή χημειοθεραπεία"
   },
   {
    "abbr": "JGCA",
    "full": "Ιαπωνική Εταιρεία Γαστρικού Καρκίνου (Japanese Gastric Cancer Association)"
   },
   {
    "abbr": "MSI",
    "full": "μικροδορυφορική αστάθεια"
   },
   {
    "abbr": "PCI",
    "full": "δείκτης περιτοναϊκής διασποράς (peritoneal cancer index)"
   },
   {
    "abbr": "PET",
    "full": "τομογραφία εκπομπής ποζιτρονίων"
   },
   {
    "abbr": "TNM",
    "full": "όγκος – λεμφαδένες – μεταστάσεις (Tumour – Node – Metastasis)"
   },
   {
    "abbr": "ΧΘ",
    "full": "χημειοθεραπεία"
   }
  ],
  "sources": [
   "Borrmann R. Geschwülste des Magens und Duodenums. Στο: Henke F, Lubarsch O (eds). Handbuch der speziellen pathologischen Anatomie und Histologie. Springer 1926.",
   "Japanese Gastric Cancer Association. Japanese classification of gastric carcinoma: 3rd English edition. Gastric Cancer 2011;14:101–12.",
   "Townsend CM, et al. Sabiston Textbook of Surgery, 21η έκδ. Elsevier 2022, κεφ. 49.",
   "Gastroenterological Endoscopy, 2η έκδ. Thieme 2010.",
   "Atlas of Diagnostic Endoscopy, 3η έκδ. 2020, κεφ. 9.",
   "Introduction to Diagnostic Radiology. McGraw-Hill 2014.",
   "ΑΠΘ Γενική Χειρουργική, 2η έκδ. 2017, κεφ. 26."
  ],
  "pdf": "AP10_Borrmann_Makroskopiki.pdf"
 },
 {
  "id": "AP11",
  "order": 11,
  "kicker": "Πεπτικό · Στόμαχος · Γαστρικός καρκίνος · Λεμφαδενεκτομή · Σύστημα 11",
  "title": "Ιαπωνική ταξινόμηση JGCA και λεμφαδενεκτομή D0–D3",
  "subtitle": "Ανατομικός χάρτης των λεμφαδενικών σταθμών του στομάχου και τυποποιημένη έκταση της λεμφαδενεκτομής (D0, D1, D1+, D2, D3) ανά είδος γαστρεκτομής και στάδιο",
  "tags": [
   "Γαστρικός καρκίνος",
   "JGCA",
   "Λεμφαδενεκτομή D2",
   "Λεμφαδενικοί σταθμοί",
   "TNM"
  ],
  "summary": "<ul><li><b>Τι κάνει:</b> ορίζει <b>ποιους λεμφαδένες</b> (σταθμούς 1–16) αφαιρεί ο χειρουργός, ανάλογα με το <b>είδος της γαστρεκτομής</b> και το <b>στάδιο</b>.</li><li><b>Σταθμοί:</b> <b>1–6</b> περιγαστρικοί · <b>7–12</b> κατά μήκος των αγγείων (αριστερή γαστρική, κοινή ηπατική, κοιλιακός άξονας, σπληνική, ηπατοδωδεκαδακτυλικός) · <b>13–16</b> απομακρυσμένοι.</li><li><b>D1</b> = περιγαστρικοί <b>+ σταθμός 7</b> (από το 2010) · <b>D1+</b> = D1 + 8a, 9 (± 11p) · <b>D2</b> = D1 + 8a, 9, 11p, 12a (+ 11d στην ολική).</li><li><b>Ποιος παίρνει τι:</b> cT1a που δεν κάνει για ESD (ενδοσκοπική υποβλεννογόνια διατομή, endoscopic submucosal dissection) → D1 · cT1b N0 → D1+ · <b>≥ cT2 ή N+ → D2</b> (το παγκόσμιο πρότυπο).</li><li><b>Το μεγάλο δίδαγμα:</b> D2 <b>χωρίς</b> σπληνεκτομή/παγκρεατεκτομή ρουτίνας — εκεί οφειλόταν η θνητότητα των παλιών δυτικών μελετών. <b>Όχι D3</b> ρουτίνας.</li></ul>",
  "intro": [
   {
    "title": "(α) Ανάγκη που εξυπηρετεί",
    "html": "<div>Ο στόμαχος έχει ένα από τα πλουσιότερα και πιο πολυκατευθυντικά λεμφικά δίκτυα του πεπτικού → η λεμφαδενική διασπορά είναι συχνή ακόμη και σε σχετικά πρώιμα στάδια.</div><div>Ιστορικά, η έλλειψη κοινού ορισμού για το ποιοι λεμφαδένες αφαιρούνται οδηγούσε σε μεγάλες αποκλίσεις Δύσης–Ανατολής:</div><ul><li>στην ογκολογική ριζικότητα·</li><li>στην ακρίβεια της σταδιοποίησης (φαινόμενο «μετανάστευσης σταδίου», stage migration)·</li><li>στη σύγκριση των κλινικών μελετών.</li></ul><div>Η ταξινόμηση της <b>Ιαπωνικής Εταιρείας Γαστρικού Καρκίνου (JGCA [Ιαπωνική Εταιρεία Γαστρικού Καρκίνου, Japanese Gastric Cancer Association])</b> — με ρίζες στην πρόταση της D2 από τον Kajitani και ριζική αναθεώρηση το 2010–2011 (3η αγγλική / 14η ιαπωνική έκδοση) — δίνει έναν αυστηρό ανατομικό χάρτη 16+ σταθμών και έναν τυποποιημένο κώδικα ριζικότητας (D0–D3). Ορίζει ποιους σταθμούς αφαιρεί ο χειρουργός ανάλογα με το είδος της γαστρεκτομής (ολική, άπω υφολική, εγγύς) και το στάδιο (cT/cN), και καθιέρωσε τη <b>D2 με διατήρηση σπλήνα και παγκρέατος</b> ως παγκόσμιο πρότυπο.</div>"
   },
   {
    "title": "(β) Πότε εφαρμόζεται",
    "html": "<div>Σε κάθε ασθενή με γαστρικό αδενοκαρκίνωμα που χειρουργείται με θεραπευτικό σκοπό:</div><ul><li><b>Προεγχειρητικά (σχεδιασμός):</b> με βάση την εντόπιση (άνω, μέσο, κάτω τριτημόριο) και το κλινικό στάδιο (cTis/T1a, cT1bN0, ≥ cT2 ή cN+) επιλέγεται εκ των προτέρων D1, D1+ ή D2.</li><li><b>Διεγχειρητικά (εκτέλεση):</b> καθοδηγεί βήμα προς βήμα την en bloc απολίνωση των αγγείων και τον λεμφαδενικό καθαρισμό (ανοικτά, λαπαροσκοπικά ή ρομποτικά).</li><li><b>Μετεγχειρητικά (χαρτογράφηση):</b> επιτρέπει τον διαχωρισμό των λεμφαδένων ανά σταθμό στο παρασκεύασμα (ex vivo), ώστε να εξεταστούν ≥ 15–16 λεμφαδένες για ακριβές pN κατά TNM (όγκος – λεμφαδένες – μεταστάσεις, Tumour – Node – Metastasis).</li></ul>"
   },
   {
    "title": "(γ) Πώς λειτουργεί",
    "html": "<div>Δύο αλληλένδετοι άξονες.</div><ul><li><b>Ανατομική αρίθμηση σταθμών:</b><ul class=\"sublist\"><li><b>1–6 (περιγαστρικοί):</b> δεξιά και αριστερά της καρδίας, έλασσον και μείζον τόξο, υπερπυλωρικοί, υποπυλωρικοί.</li><li><b>7–12 (περιοχικοί, κατά μήκος των αγγείων):</b> αριστερή γαστρική (7), κοινή ηπατική (8a/8p), κοιλιακός άξονας (9), πύλη του σπλήνα (10), σπληνική αρτηρία (11p/11d), ηπατοδωδεκαδακτυλικός σύνδεσμος (12a/12b/12p).</li><li><b>13–16 (οπισθοπεριτοναϊκοί/απομακρυσμένοι):</b> οπισθοπαγκρεατικοί (13), άνω μεσεντέρια φλέβα/αρτηρία (14v/14a), μέση κολική (15), παρααορτικοί (16a1–16b2)· σε εγγύς όγκους και οι 19, 20, 110–112.</li></ul></li><li><b>Βαθμίδες ριζικότητας (D0–D3) — η τομή του 2010:</b> η D1 περιλάμβανε παλιά μόνο τους σταθμούς 1–6· από το 2010 περιλαμβάνει υποχρεωτικά και τον <b>σταθμό 7</b>, λόγω των συχνών μεταστάσεων εκεί ακόμη και στον πρώιμο καρκίνο.<ul class=\"sublist\"><li><b>D0:</b> λιγότερο από D1.</li><li><b>D1:</b> περιγαστρικοί + σταθμός 7 (ανάλογα με το είδος της γαστρεκτομής).</li><li><b>D1+:</b> D1 + 8a, 9 (άπω) ή 8a, 9, 11p (ολική/εγγύς).</li><li><b>D2:</b> D1 + 8a, 9, 11p, 12a (άπω) ή 8a, 9, 11p, 11d, 12a (ολική).</li><li><b>D3:</b> D2 + απομακρυσμένοι/παρααορτικοί σταθμοί (13–16).</li></ul></li></ul>"
   },
   {
    "title": "(δ) Παθοφυσιολογικοί παράγοντες που εξετάζει",
    "html": "<div>Η ιεράρχηση των σταθμών ακολουθεί τη λεμφική αποχέτευση του στομάχου, που πάει μαζί με τα τέσσερα κύρια αρτηριακά στελέχη. Όλες οι οδοί καταλήγουν στον κοιλιακό άξονα (9) — «τη δίνη της μεταστατικής οδού».</div><ul><li><b>Οδός ελάσσονος τόξου (αριστερή γαστρική αρτηρία):</b> η μεγαλύτερη λεμφική οδός· παροχετεύει σχεδόν όλο το έλασσον τόξο και μεγάλο μέρος του σώματος προς τον σταθμό 7 και τον κοιλιακό άξονα. Γι’ αυτό ο σταθμός 7 μπήκε στη D1 το 2010.<div class=\"chain\"><b>Σταθμοί 3 → 1 → 7 → 9</b></div></li><li><b>Κάτω γαστρική οδός (δεξιά γαστροεπιπλοϊκή αρτηρία):</b> παροχετεύει το άντρο και το άπω μείζον τόξο προς τους υποπυλωρικούς λεμφαδένες (6), την κοινή ηπατική αρτηρία (8a) και τελικά τον κοιλιακό άξονα.<div class=\"chain\"><b>Σταθμοί 4d → 6 → 14v / 8 → 9</b></div></li><li><b>Σπληνική οδός (αριστερή γαστροεπιπλοϊκή, βραχέα γαστρικά):</b> παροχετεύει το άνω/μέσο μείζον τόξο και τον θόλο προς τη σπληνική αρτηρία και την πύλη του σπλήνα· γι’ αυτό οι σταθμοί αυτοί είναι κρίσιμοι στους εγγύς όγκους.<div class=\"chain\"><b>Σταθμοί 4sb / 4sa → 11d / 11p → 10 → 9</b></div></li><li><b>Ηπατική/υπερπυλωρική οδός (δεξιά γαστρική αρτηρία):</b> παροχετεύει την άνω επιφάνεια του πυλωρού προς τον ηπατοδωδεκαδακτυλικό σύνδεσμο.<div class=\"chain\"><b>Σταθμοί 5 → 12a → 8a → 9</b></div></li></ul>"
   }
  ],
  "blocks": [
   {
    "type": "heading",
    "number": 2,
    "text": "Ενσωματωμένες εικόνες βιβλιογραφίας και αναλυτική επεξήγηση"
   },
   {
    "type": "photo",
    "code": "AP11_IMG_01"
   },
   {
    "type": "photo",
    "code": "AP11_IMG_02"
   },
   {
    "type": "photo",
    "code": "AP11_IMG_03"
   },
   {
    "type": "photo",
    "code": "AP11_IMG_04"
   },
   {
    "type": "photo",
    "code": "AP11_IMG_05"
   },
   {
    "type": "photo",
    "code": "AP11_IMG_06"
   },
   {
    "type": "photo",
    "code": "AP11_IMG_07"
   },
   {
    "type": "heading",
    "number": 3,
    "text": "Αναλυτικός πίνακας της ιαπωνικής ταξινόμησης JGCA (σταθμοί και D0–D3)"
   },
   {
    "type": "paragraph",
    "html": "Σύνθεση από Textbook of Surgical Gastroenterology 2016 (Tables 1 και 5), Sabiston 21η έκδ. (Table 49.8) και Chassin’s 2014."
   },
   {
    "type": "table",
    "code": "AP11_TAB_01",
    "image": "images/AP11_TAB_01.png",
    "title": "Πίνακας 1. Οι κύριοι λεμφαδενικοί σταθμοί (JGCA 3η έκδ., 2011)",
    "head": [
     "Κατηγορία",
     "Σταθμός",
     "Ανατομική θέση"
    ],
    "rows": [
     [
      "Περιγαστρικοί",
      "1 / 2",
      "Δεξιοί παρακαρδιακοί (1ος κλάδος του ανιόντος σκέλους της LGA) / αριστεροί παρακαρδιακοί (οισοφαγογαστρικός κλάδος της αριστερής υποδιαφραγματικής)"
     ],
     [
      "Περιγαστρικοί",
      "3a / 3b",
      "Ελάσσον τόξο (κλάδοι LGA / άπω RGA)"
     ],
     [
      "Περιγαστρικοί",
      "4sa / 4sb / 4d",
      "Μείζον τόξο: βραχέα γαστρικά / αριστερά γαστροεπιπλοϊκά / δεξιά γαστροεπιπλοϊκά"
     ],
     [
      "Περιγαστρικοί",
      "5 / 6",
      "Υπερπυλωρικοί (εγγύς RGA) / υποπυλωρικοί (RGEA ως τη συμβολή με την ASPDV)"
     ],
     [
      "Περιοχικοί (αγγειακοί)",
      "7",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Αριστερή γαστρική αρτηρία</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>από την έκφυση ως τον ανιόντα κλάδο (στη D1 από το 2010)</span></div>"
     ],
     [
      "Περιοχικοί (αγγειακοί)",
      "8a / 8p",
      "Κοινή ηπατική αρτηρία: προσθιοάνω / οπίσθιοι"
     ],
     [
      "Περιοχικοί (αγγειακοί)",
      "9 / 10",
      "Κοιλιακός άξονας / πύλη του σπλήνα"
     ],
     [
      "Περιοχικοί (αγγειακοί)",
      "11p / 11d",
      "Εγγύς σπληνική αρτηρία (ως το μέσο της ουράς του παγκρέατος) / άπω (ως το άκρο της ουράς)"
     ],
     [
      "Περιοχικοί (αγγειακοί)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>12a / 12b</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>12p</span></div>",
      "<div class=\"cl\"><b>Ηπατοδωδεκαδακτυλικός σύνδεσμος:</b></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ηπατική αρτηρία / χοληδόχος πόρος</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>πυλαία φλέβα</span></div>"
     ],
     [
      "Απομακρυσμένοι",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>13 / 14v</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>14a / 15</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Οπισθοπαγκρεατικοί / άνω μεσεντέρια φλέβα</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>αρτηρία / μέση κολική</span></div>"
     ],
     [
      "Απομακρυσμένοι",
      "16a1–16b2",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Παρααορτικοί: αορτικό τρήμα (a1)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>κοιλιακός–αριστερή νεφρική (a2)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ως την IMA (b1)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ως τον διχασμό (b2)</span></div>"
     ],
     [
      "Απομακρυσμένοι (εγγύς όγκοι)",
      "19, 20, 110–112",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Υποδιαφραγματικοί (19)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>οισοφαγικού τρήματος (20)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>κάτω παραοισοφαγικοί και οπίσθιοι μεσοθωρακικοί (110–112)</span></div>"
     ]
    ],
    "risk": [
     "lo",
     "lo",
     "lo",
     "lo",
     "mid",
     "mid",
     "mid",
     "mid",
     "mid",
     "hi",
     "hi",
     "hi"
    ],
    "tableHtml": "<div class=\"tblock\"><div class=\"tcap\">Πίνακας 1. Οι κύριοι λεμφαδενικοί σταθμοί (JGCA 3η έκδ., 2011)</div><table class=\"\"><colgroup><col style=\"width:18%\"><col style=\"width:16%\"><col style=\"width:66%\"></colgroup><thead><tr><th>Κατηγορία</th><th>Σταθμός</th><th>Ανατομική θέση</th></tr></thead><tbody><tr class=\"lo\"><td>Περιγαστρικοί</td><td>1 / 2</td><td>Δεξιοί παρακαρδιακοί (1ος κλάδος του ανιόντος σκέλους της LGA) / αριστεροί παρακαρδιακοί (οισοφαγογαστρικός κλάδος της αριστερής υποδιαφραγματικής)</td></tr><tr class=\"lo\"><td>Περιγαστρικοί</td><td>3a / 3b</td><td>Ελάσσον τόξο (κλάδοι LGA / άπω RGA)</td></tr><tr class=\"lo\"><td>Περιγαστρικοί</td><td>4sa / 4sb / 4d</td><td>Μείζον τόξο: βραχέα γαστρικά / αριστερά γαστροεπιπλοϊκά / δεξιά γαστροεπιπλοϊκά</td></tr><tr class=\"lo\"><td>Περιγαστρικοί</td><td>5 / 6</td><td>Υπερπυλωρικοί (εγγύς RGA) / υποπυλωρικοί (RGEA ως τη συμβολή με την ASPDV)</td></tr><tr class=\"mid\"><td>Περιοχικοί (αγγειακοί)</td><td>7</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Αριστερή γαστρική αρτηρία</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>από την έκφυση ως τον ανιόντα κλάδο (στη D1 από το 2010)</span></div></td></tr><tr class=\"mid\"><td>Περιοχικοί (αγγειακοί)</td><td>8a / 8p</td><td>Κοινή ηπατική αρτηρία: προσθιοάνω / οπίσθιοι</td></tr><tr class=\"mid\"><td>Περιοχικοί (αγγειακοί)</td><td>9 / 10</td><td>Κοιλιακός άξονας / πύλη του σπλήνα</td></tr><tr class=\"mid\"><td>Περιοχικοί (αγγειακοί)</td><td>11p / 11d</td><td>Εγγύς σπληνική αρτηρία (ως το μέσο της ουράς του παγκρέατος) / άπω (ως το άκρο της ουράς)</td></tr><tr class=\"mid\"><td>Περιοχικοί (αγγειακοί)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>12a / 12b</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>12p</span></div></td><td><div class=\"cl\"><b>Ηπατοδωδεκαδακτυλικός σύνδεσμος:</b></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ηπατική αρτηρία / χοληδόχος πόρος</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>πυλαία φλέβα</span></div></td></tr><tr class=\"hi\"><td>Απομακρυσμένοι</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>13 / 14v</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>14a / 15</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Οπισθοπαγκρεατικοί / άνω μεσεντέρια φλέβα</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>αρτηρία / μέση κολική</span></div></td></tr><tr class=\"hi\"><td>Απομακρυσμένοι</td><td>16a1–16b2</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Παρααορτικοί: αορτικό τρήμα (a1)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>κοιλιακός–αριστερή νεφρική (a2)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ως την IMA (b1)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ως τον διχασμό (b2)</span></div></td></tr><tr class=\"hi\"><td>Απομακρυσμένοι (εγγύς όγκοι)</td><td>19, 20, 110–112</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Υποδιαφραγματικοί (19)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>οισοφαγικού τρήματος (20)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>κάτω παραοισοφαγικοί και οπίσθιοι μεσοθωρακικοί (110–112)</span></div></td></tr></tbody></table><div class=\"abl\"><b>Συντομογραφίες:</b> <b>ASPDV:</b> πρόσθια άνω παγκρεατοδωδεκαδακτυλική φλέβα (anterior superior pancreaticoduodenal vein) · <b>IMA:</b> κάτω μεσεντέρια αρτηρία (inferior mesenteric artery) · <b>JGCA:</b> Ιαπωνική Εταιρεία Γαστρικού Καρκίνου (Japanese Gastric Cancer Association) · <b>LGA:</b> αριστερή γαστρική αρτηρία (left gastric artery) · <b>RGA:</b> δεξιά γαστρική αρτηρία (right gastric artery) · <b>RGEA:</b> δεξιά γαστροεπιπλοϊκή αρτηρία (right gastroepiploic artery)</div></div>",
    "abbreviationsLegend": "Πίνακας 1. Οι κύριοι λεμφαδενικοί σταθμοί (JGCA 3η έκδ., 2011)"
   },
   {
    "type": "table",
    "code": "AP11_TAB_02",
    "image": "images/AP11_TAB_02.png",
    "title": "Πίνακας 2. Έκταση της λεμφαδενεκτομής ανά είδος γαστρεκτομής και στάδιο",
    "head": [
     "Επίπεδο",
     "Ένδειξη",
     "Ολική γαστρεκτομή",
     "Άπω υφολική",
     "Εγγύς γαστρεκτομή"
    ],
    "rows": [
     [
      "D0",
      "Παρηγορητική / ατελής",
      "Λιγότερο από D1",
      "Λιγότερο από D1",
      "Λιγότερο από D1"
     ],
     [
      "D1",
      "cTis / cT1a N0 (όταν δεν γίνεται EMR/ESD)",
      "Σταθμοί 1–7",
      "Σταθμοί 1, 3, 4sb, 4d, 5, 6, 7",
      "Σταθμοί 1, 2, 3a, 4sa, 4sb, 7"
     ],
     [
      "D1+",
      "cT1b N0",
      "D1 + 8a, 9, 11p",
      "D1 + 8a, 9",
      "D1 + 8a, 9, 11p"
     ],
     [
      "D2 (πρότυπο)",
      "≥ cT2 ή cN+",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>D1 + 8a, 9, 11p, 11d, 12a (± 10)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>χωρίς σπληνεκτομή ρουτίνας</span></div>",
      "D1 + 8a, 9, 11p, 12a (χωρίς τον 10)",
      "Συνήθως επιλέγεται ολική γαστρεκτομή + D2"
     ],
     [
      "D3",
      "Όχι ρουτίνας",
      "D2 + 13–16 (παρααορτικοί)",
      "D2 + 13–16",
      "—"
     ]
    ],
    "risk": [
     null,
     "lo",
     "lo",
     "mid",
     "hi"
    ],
    "tableHtml": "<div class=\"tblock\"><div class=\"tcap\">Πίνακας 2. Έκταση της λεμφαδενεκτομής ανά είδος γαστρεκτομής και στάδιο</div><table class=\"\"><colgroup><col style=\"width:10%\"><col style=\"width:18%\"><col style=\"width:26%\"><col style=\"width:24%\"><col style=\"width:22%\"></colgroup><thead><tr><th>Επίπεδο</th><th>Ένδειξη</th><th>Ολική γαστρεκτομή</th><th>Άπω υφολική</th><th>Εγγύς γαστρεκτομή</th></tr></thead><tbody><tr><td>D0</td><td>Παρηγορητική / ατελής</td><td>Λιγότερο από D1</td><td>Λιγότερο από D1</td><td>Λιγότερο από D1</td></tr><tr class=\"lo\"><td>D1</td><td>cTis / cT1a N0 (όταν δεν γίνεται EMR/ESD)</td><td>Σταθμοί 1–7</td><td>Σταθμοί 1, 3, 4sb, 4d, 5, 6, 7</td><td>Σταθμοί 1, 2, 3a, 4sa, 4sb, 7</td></tr><tr class=\"lo\"><td>D1+</td><td>cT1b N0</td><td>D1 + 8a, 9, 11p</td><td>D1 + 8a, 9</td><td>D1 + 8a, 9, 11p</td></tr><tr class=\"mid\"><td>D2 (πρότυπο)</td><td>≥ cT2 ή cN+</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>D1 + 8a, 9, 11p, 11d, 12a (± 10)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>χωρίς σπληνεκτομή ρουτίνας</span></div></td><td>D1 + 8a, 9, 11p, 12a (χωρίς τον 10)</td><td>Συνήθως επιλέγεται ολική γαστρεκτομή + D2</td></tr><tr class=\"hi\"><td>D3</td><td>Όχι ρουτίνας</td><td>D2 + 13–16 (παρααορτικοί)</td><td>D2 + 13–16</td><td>—</td></tr></tbody></table><div class=\"abl\"><b>Συντομογραφίες:</b> <b>EMR:</b> ενδοσκοπική βλεννογονεκτομή (endoscopic mucosal resection) · <b>ESD:</b> ενδοσκοπική υποβλεννογόνια διατομή (endoscopic submucosal dissection)</div></div>",
    "abbreviationsLegend": "Πίνακας 2. Έκταση της λεμφαδενεκτομής ανά είδος γαστρεκτομής και στάδιο"
   },
   {
    "type": "heading",
    "number": 4,
    "text": "Αλγόριθμος επιλογής της λεμφαδενεκτομής κατά JGCA"
   },
   {
    "type": "algorithm",
    "code": "AP11_DIAG_01",
    "image": "images/AP11_DIAG_01.png",
    "caption": "<b>Αλγόριθμος 1.</b> Από την κλινική σταδιοποίηση στο επίπεδο της λεμφαδενεκτομής και στην τυποποιημένη σειρά καθαρισμού των σταθμών (Atlas of Laparoscopic Gastrectomy).",
    "abbreviationsLegend": "Αλγόριθμος 1. Από την κλινική σταδιοποίηση στο επίπεδο της λεμφαδενεκτομής και στην τυποποιημένη σειρά καθαρισμού των σταθμών (Atlas of Laparoscopic Gastrectomy)."
   },
   {
    "type": "heading",
    "number": 5,
    "text": "Πίνακας αποτελεσμάτων και κλινικού χειρισμού"
   },
   {
    "type": "paragraph",
    "html": "Δεδομένα τυχαιοποιημένων μελετών από Textbook of Surgical Gastroenterology (Table 6), Fischer’s Mastery of Surgery 7η έκδ. και Sabiston 21η έκδ."
   },
   {
    "type": "table",
    "code": "AP11_TAB_03",
    "image": "images/AP11_TAB_03.png",
    "title": "Πίνακας 3. Οι μεγάλες μελέτες της λεμφαδενεκτομής",
    "head": [
     "Μελέτη",
     "Επιβίωση / υποτροπή",
     "Νοσηρότητα / θνητότητα",
     "Συμπέρασμα"
    ],
    "rows": [
     [
      "Dutch trial (Bonenkamp/Songun, 15 έτη)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Επιβίωση 15 ετών:</span></div><div class=\"cb l1\"><span class=\"mk\">○</span><span>29% (D2) έναντι 21% (D1)</span></div><div class=\"cb l1\"><span class=\"mk\">○</span><span>p = 0,34</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Θάνατος από γαστρικό καρκίνο:</span></div><div class=\"cb l1\"><span class=\"mk\">○</span><span>37% έναντι 48%</span></div><div class=\"cb l1\"><span class=\"mk\">○</span><span>p = 0,01</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Τοπική υποτροπή: 12% έναντι 22%</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Χωρίς σπληνοπαγκρεατεκτομή (11 έτη): 47% έναντι 33%</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Νοσηρότητα: 43% (D2) έναντι 25% (D1)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Θνητότητα: 10% έναντι 4%</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Επανεπέμβαση: 18% έναντι 8%</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Η D2 μειώνει την τοπικοπεριοχική υποτροπή και τον θάνατο από καρκίνο</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>η νοσηρότητα οφειλόταν στη σπληνοπαγκρεατεκτομή ρουτίνας</span></div>"
     ],
     [
      "UK MRC (Cuschieri 1996/1999)",
      "5ετής επιβίωση: 33% (D2) έναντι 35% (D1) (n = 400)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Νοσηρότητα: 46% έναντι 28%</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Θνητότητα: 13% έναντι 7%</span></div>",
      "Επιβεβαίωσε την τοξικότητα της D2 όταν συνοδεύεται από σπληνοπαγκρεατεκτομή ρουτίνας"
     ],
     [
      "Ιταλική IGCSG (Degiuli 2010/2014 — D2 με διατήρηση παγκρέατος)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>5ετής OS:</span></div><div class=\"cb l1\"><span class=\"mk\">○</span><span>66,5% (D1) έναντι 64,2% (D2)</span></div><div class=\"cb l1\"><span class=\"mk\">○</span><span>p = 0,695</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>όφελος της D2 στους T2–T4 / N+</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>D2: νοσηρότητα 17,9%</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>θνητότητα 2,2% (D1: 12% και 3,0%)</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Σε κέντρα μεγάλου όγκου</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>η D2 με διατήρηση σπλήνα και παγκρέατος είναι ασφαλής</span></div>"
     ],
     [
      "Ανασκόπηση Cochrane (5 RCT)",
      "Ειδική για τη νόσο επιβίωση: HR 0,81 υπέρ της D2",
      "—",
      "Οι οδηγίες NCCN και ESMO συνιστούν D2 σε κάθε θεραπευτική επέμβαση"
     ],
     [
      "JCOG9501 (Sasako 2008 — D2 έναντι D2 + παρααορτικής)",
      "Καμία διαφορά στη συνολική επιβίωση",
      "Αυξημένη νοσηρότητα με τη D3",
      "Η προφυλακτική D3 δεν συνιστάται"
     ],
     [
      "COACT 1001 και CLASS-01 (λαπαροσκοπική έναντι ανοικτής D2)",
      "3ετής ελεύθερη νόσου επιβίωση: 80,1% (LADG) έναντι 81,9% (ODG)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Ισοδύναμη νοσηρότητα</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>απώλεια αίματος</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>αριθμός λεμφαδένων και R0</span></div>",
      "Η λαπαροσκοπική D2 είναι ογκολογικά ισοδύναμη σε έμπειρα κέντρα"
     ]
    ],
    "risk": [
     "mid",
     "hi",
     "lo",
     "lo",
     "hi",
     "lo"
    ],
    "tableHtml": "<div class=\"tblock\"><div class=\"tcap\">Πίνακας 3. Οι μεγάλες μελέτες της λεμφαδενεκτομής</div><table class=\"\"><colgroup><col style=\"width:18%\"><col style=\"width:32%\"><col style=\"width:22%\"><col style=\"width:28%\"></colgroup><thead><tr><th>Μελέτη</th><th>Επιβίωση / υποτροπή</th><th>Νοσηρότητα / θνητότητα</th><th>Συμπέρασμα</th></tr></thead><tbody><tr class=\"mid\"><td>Dutch trial (Bonenkamp/Songun, 15 έτη)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Επιβίωση 15 ετών:</span></div><div class=\"cb l1\"><span class=\"mk\">○</span><span>29% (D2) έναντι 21% (D1)</span></div><div class=\"cb l1\"><span class=\"mk\">○</span><span>p = 0,34</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Θάνατος από γαστρικό καρκίνο:</span></div><div class=\"cb l1\"><span class=\"mk\">○</span><span>37% έναντι 48%</span></div><div class=\"cb l1\"><span class=\"mk\">○</span><span>p = 0,01</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Τοπική υποτροπή: 12% έναντι 22%</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Χωρίς σπληνοπαγκρεατεκτομή (11 έτη): 47% έναντι 33%</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Νοσηρότητα: 43% (D2) έναντι 25% (D1)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Θνητότητα: 10% έναντι 4%</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Επανεπέμβαση: 18% έναντι 8%</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Η D2 μειώνει την τοπικοπεριοχική υποτροπή και τον θάνατο από καρκίνο</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>η νοσηρότητα οφειλόταν στη σπληνοπαγκρεατεκτομή ρουτίνας</span></div></td></tr><tr class=\"hi\"><td>UK MRC (Cuschieri 1996/1999)</td><td>5ετής επιβίωση: 33% (D2) έναντι 35% (D1) (n = 400)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Νοσηρότητα: 46% έναντι 28%</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Θνητότητα: 13% έναντι 7%</span></div></td><td>Επιβεβαίωσε την τοξικότητα της D2 όταν συνοδεύεται από σπληνοπαγκρεατεκτομή ρουτίνας</td></tr><tr class=\"lo\"><td>Ιταλική IGCSG (Degiuli 2010/2014 — D2 με διατήρηση παγκρέατος)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>5ετής OS:</span></div><div class=\"cb l1\"><span class=\"mk\">○</span><span>66,5% (D1) έναντι 64,2% (D2)</span></div><div class=\"cb l1\"><span class=\"mk\">○</span><span>p = 0,695</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>όφελος της D2 στους T2–T4 / N+</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>D2: νοσηρότητα 17,9%</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>θνητότητα 2,2% (D1: 12% και 3,0%)</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Σε κέντρα μεγάλου όγκου</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>η D2 με διατήρηση σπλήνα και παγκρέατος είναι ασφαλής</span></div></td></tr><tr class=\"lo\"><td>Ανασκόπηση Cochrane (5 RCT)</td><td>Ειδική για τη νόσο επιβίωση: HR 0,81 υπέρ της D2</td><td>—</td><td>Οι οδηγίες NCCN και ESMO συνιστούν D2 σε κάθε θεραπευτική επέμβαση</td></tr><tr class=\"hi\"><td>JCOG9501 (Sasako 2008 — D2 έναντι D2 + παρααορτικής)</td><td>Καμία διαφορά στη συνολική επιβίωση</td><td>Αυξημένη νοσηρότητα με τη D3</td><td>Η προφυλακτική D3 δεν συνιστάται</td></tr><tr class=\"lo\"><td>COACT 1001 και CLASS-01 (λαπαροσκοπική έναντι ανοικτής D2)</td><td>3ετής ελεύθερη νόσου επιβίωση: 80,1% (LADG) έναντι 81,9% (ODG)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Ισοδύναμη νοσηρότητα</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>απώλεια αίματος</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>αριθμός λεμφαδένων και R0</span></div></td><td>Η λαπαροσκοπική D2 είναι ογκολογικά ισοδύναμη σε έμπειρα κέντρα</td></tr></tbody></table><div class=\"abl\"><b>Συντομογραφίες:</b> <b>ESMO:</b> Ευρωπαϊκή Εταιρεία Παθολογικής Ογκολογίας (European Society for Medical Oncology) · <b>HR:</b> καρδιακή συχνότητα (heart rate) · <b>IGCSG:</b> Ιταλική Ομάδα Μελέτης Γαστρικού Καρκίνου (Italian Gastric Cancer Study Group) · <b>JCOG:</b> Ιαπωνική Ομάδα Κλινικής Ογκολογίας (Japan Clinical Oncology Group) · <b>LADG:</b> λαπαροσκοπικά υποβοηθούμενη άπω γαστρεκτομή (laparoscopy-assisted distal gastrectomy) · <b>MRC:</b> Συμβούλιο Ιατρικής Έρευνας του Ηνωμένου Βασιλείου (Medical Research Council) · <b>NCCN:</b> National Comprehensive Cancer Network · <b>ODG:</b> ανοικτή άπω γαστρεκτομή (open distal gastrectomy) · <b>OS:</b> συνολική επιβίωση (overall survival) · <b>R0:</b> εκτομή με ιστολογικά ελεύθερα όρια · <b>RCT:</b> τυχαιοποιημένη ελεγχόμενη μελέτη (randomized controlled trial) · <b>UK:</b> Ηνωμένο Βασίλειο (United Kingdom)</div></div>",
    "abbreviationsLegend": "Πίνακας 3. Οι μεγάλες μελέτες της λεμφαδενεκτομής"
   },
   {
    "type": "chart",
    "code": "AP11_CHART_01",
    "image": "images/AP11_CHART_01.png",
    "caption": "<b>Γράφημα 1.</b> Dutch D1/D2 trial (παρακολούθηση 15 ετών): το όφελος της D2 στην ογκολογική έκβαση και το κόστος της (με σπληνοπαγκρεατεκτομή ρουτίνας) στη νοσηρότητα και θνητότητα.",
    "abbreviationsLegend": "Γράφημα 1. Dutch D1/D2 trial (παρακολούθηση 15 ετών): το όφελος της D2 στην ογκολογική έκβαση και το κόστος της (με σπληνοπαγκρεατεκτομή ρουτίνας) στη νοσηρότητα και θνητότητα."
   },
   {
    "type": "heading",
    "number": 6,
    "text": "Σχολιασμός αποτελεσμάτων και χειρισμός του ασθενούς"
   },
   {
    "type": "paragraph",
    "html": "<b>Το μεγάλο δίδαγμα: «D2 χωρίς σπληνεκτομή και παγκρεατεκτομή ρουτίνας».</b> Οι πρώτες δυτικές μελέτες (Dutch, UK [Ηνωμένο Βασίλειο, United Kingdom] MRC [Συμβούλιο Ιατρικής Έρευνας του Ηνωμένου Βασιλείου, Medical Research Council]) είχαν θνητότητα της D2 10%–13%· η ιταλική IGCSG (Ιταλική Ομάδα Μελέτης Γαστρικού Καρκίνου, Italian Gastric Cancer Study Group) είχε 2,2%. Η νοσηρότητα <b>δεν</b> οφειλόταν στον καθαρισμό των σταθμών 7–12, αλλά στην άσκοπη περιφερική παγκρεατεκτομή και σπληνεκτομή που γίνονταν ρουτίνα για πρόσβαση στους σταθμούς 10 και 11d. Σήμερα ο σπλήνας και η ουρά του παγκρέατος διατηρούνται και αφαιρούνται μόνο σε άμεση διήθηση (T4b) ή μακροσκοπικά διηθημένους λεμφαδένες της πύλης του σπλήνα."
   },
   {
    "type": "paragraph",
    "html": "<div><b>Τεχνική και ανατομικές παγίδες.</b></div><ul><li><b>Διχασμός της αριστερής γαστρικής αρτηρίας:</b> συχνά διχάζεται ψηλά στο έλασσον τόξο (στο ύψος της GEJ [γαστροοισοφαγική συμβολή, gastroesophageal junction]). Για πλήρη καθαρισμό των σταθμών 7 και 1 απολινώνεται στη ρίζα της (κοιλιακός άξονας) και καθαρίζεται ο ιστός ως τα κατώτερα 2–3 cm του ενδοκοιλιακού οισοφάγου.</li><li><b>Προστασία του νευρικού πλέγματος του κοιλιακού άξονα (9):</b> ο καθαρισμός περιορίζεται στον λεμφαδενικό ιστό της πρόσθιας επιφάνειας της αρτηρίας → δεν τραυματίζεται το συμπαθητικό πλέγμα (αποφυγή βαριάς διάρροιας).</li><li><b>Τυποποιημένη λαπαροσκοπική σειρά:</b> ο καθαρισμός γίνεται με σταθερή σειρά σταθμών, που ελαχιστοποιεί τους χειρισμούς του στομάχου, δίνει καλή έκθεση και εξασφαλίζει en bloc αφαίρεση.<div class=\"chain\"><b>Άπω: 6 → 7, 9, 11p → 3, 1 → 8a, 12a, 5 → 4sb</b></div><div class=\"chain\"><b>Ολική: 6 → 7, 9, 11p → 8a, 12a, 5 → 1 → 4sb → 11d → 2</b></div></li><li><b>Διαχωρισμός ανά σταθμό στο παρασκεύασμα (ex vivo):</b> ο χειρουργός χωρίζει τους σταθμούς αμέσως μετά την εκτομή, πριν από την αποστολή → πολύ περισσότεροι λεμφαδένες (≥ 16).</li></ul>"
   },
   {
    "type": "heading",
    "number": 7,
    "text": "Πώς συνδυάζεται η ταξινόμηση JGCA με τα άλλα συστήματα"
   },
   {
    "type": "paragraph",
    "html": "Η JGCA είναι ο τεχνικός-χειρουργικός βραχίονας της ογκολογικής θεραπείας και λειτουργεί μαζί με τα εξής συστήματα."
   },
   {
    "type": "subheading",
    "text": "Α. JGCA + TNM (AJCC 8η έκδοση)"
   },
   {
    "type": "paragraph",
    "html": "Διαφορετική φιλοσοφία, αλληλοσυμπληρούμενη: η JGCA λέει <b>ποιοι σταθμοί</b> αφαιρούνται διεγχειρητικά· το TNM σταδιοποιεί μετά (pN0–N3b) με τον <b>αριθμό</b> των θετικών λεμφαδένων. Η D2 κατά JGCA είναι ο ασφαλέστερος δρόμος για να εξεταστούν ≥ 15–16 λεμφαδένες και να μην υποσταδιοποιηθεί ο ασθενής ανάμεσα σε pN2, pN3a και pN3b."
   },
   {
    "type": "subheading",
    "text": "Β. JGCA + Siewert–Stein (αδενοκαρκίνωμα GEJ)"
   },
   {
    "type": "paragraph",
    "html": "Στους Siewert II και III, όπου η διασπορά πηγαίνει κατά 70% και 90% σε κοιλιακούς λεμφαδένες, η JGCA επιβάλλει κοιλιακή D2 (σταθμοί 1, 2, 3, 7, 8a, 9, 11p) μαζί με το κάτω μεσοθωράκιο (110, 19, 20)."
   },
   {
    "type": "subheading",
    "text": "Γ. JGCA + Παρίσι (0-I έως 0-III) και Laurén"
   },
   {
    "type": "paragraph",
    "html": "<ul><li>Στον πρώιμο καρκίνο (τύπος 0), αν πληρούνται τα κριτήρια EMR (ενδοσκοπική βλεννογονεκτομή, endoscopic mucosal resection)/ESD (cT1a, εντερικός τύπος, ≤ 2 cm, χωρίς εξέλκωση), η χειρουργική λεμφαδενεκτομή αποφεύγεται.</li><li>Όταν δεν πληρούνται (διάχυτος τύπος, cT1bN0), η JGCA οδηγεί σε D1 ή D1+ (D1 + 8a, 9 ± 11p)· σε κάθε προχωρημένο όγκο (Borrmann I–IV / ≥ cT2) επιβάλλει πλήρη D2.</li></ul>"
   },
   {
    "type": "redFlags",
    "title": "Red flags — σημεία κινδύνου",
    "html": "<ul><li><b>Όχι σπληνεκτομή/παγκρεατεκτομή ρουτίνας</b> στη D2: μόνο σε άμεση διήθηση (T4b) ή διηθημένους λεμφαδένες της πύλης.</li><li><b>Όχι προφυλακτική D3</b> (παρααορτικοί): χωρίς όφελος, με περισσότερες επιπλοκές.</li><li><b>&lt; 16 λεμφαδένες</b> → κίνδυνος υποσταδιοποίησης· διαχωρισμός ανά σταθμό στο παρασκεύασμα.</li><li><b>Σταθμός 9:</b> καθαρισμός μόνο του λεμφαδενικού ιστού, όχι του νευρικού πλέγματος (διάρροια).</li></ul>"
   },
   {
    "type": "keyPoints",
    "title": "Κλινικά σημεία-κλειδιά",
    "html": "<ul><li><b>D1 = 1–6 + 7 · D1+ = + 8a, 9 (± 11p) · D2 = + 11p, 12a (+ 11d στην ολική).</b></li><li><b>T1a → D1 · T1b → D1+ · ≥ T2 ή N+ → D2.</b></li><li>Όλοι οι δρόμοι οδηγούν στον <b>κοιλιακό άξονα (9)</b>.</li></ul>"
   }
  ],
  "verification": [
   {
    "type": "ok",
    "text": "Ορισμοί D1, D1+, D2 ανά είδος γαστρεκτομής: σύμφωνα με Japanese Gastric Cancer Treatment Guidelines 2010 (ver. 3), Gastric Cancer 2011;14:113–23."
   },
   {
    "type": "ok",
    "text": "Dutch D1D2 trial, 15ετής παρακολούθηση (Songun I και συν., Lancet Oncol 2010;11:439–49): τιμές όπως στο κείμενο."
   },
   {
    "type": "ok",
    "text": "JCOG9501 (Sasako M και συν., N Engl J Med 2008;359:453–62): χωρίς όφελος από την παρααορτική λεμφαδενεκτομή."
   },
   {
    "type": "fix",
    "text": "IGCSG (Degiuli M και συν., Br J Surg 2010;97:643–9): το κείμενο έδινε θνητότητα της D2 «3,0%». Στη μελέτη η μετεγχειρητική θνητότητα ήταν 3,0% στη D1 και 2,2% στη D2 (νοσηρότητα 12,0% και 17,9%). Διορθώθηκε. [?] (από τη μνήμη της δημοσίευσης· να επιβεβαιωθεί στο πρωτότυπο)"
   },
   {
    "type": "note",
    "text": "Ο σταθμός 10 (πύλη του σπλήνα) αφαιρέθηκε από τον ορισμό της D2 στην ολική γαστρεκτομή στις ιαπωνικές οδηγίες του 2018 (5η έκδοση), μετά τη μελέτη JCOG0110 (καμία ωφέλεια από τη σπληνεκτομή σε όγκους που δεν διηθούν το μείζον τόξο). Στον Πίνακα 2 γράφτηκε «± 10» και στον αλγόριθμο παραλείφθηκε."
   },
   {
    "type": "note",
    "text": "Η αναφορά του κειμένου στον Kajitani «1942» για τη D2 δεν επαληθεύτηκε· αποδόθηκε χωρίς χρονολογία."
   },
   {
    "type": "note",
    "text": "Έγιναν 7 θέσεις εικόνων. Αφαιρέθηκαν οι αριθμοί παραπομπών και η τελική ερώτηση του NotebookLM."
   }
  ],
  "abbreviations": [
   {
    "abbr": "AJCC",
    "full": "Αμερικανική Μικτή Επιτροπή για τον Καρκίνο (American Joint Committee on Cancer)"
   },
   {
    "abbr": "ASPDV",
    "full": "πρόσθια άνω παγκρεατοδωδεκαδακτυλική φλέβα (anterior superior pancreaticoduodenal vein)"
   },
   {
    "abbr": "EGD",
    "full": "οισοφαγογαστροδωδεκαδακτυλοσκόπηση (esophagogastroduodenoscopy)"
   },
   {
    "abbr": "EMR",
    "full": "ενδοσκοπική βλεννογονεκτομή (endoscopic mucosal resection)"
   },
   {
    "abbr": "ESD",
    "full": "ενδοσκοπική υποβλεννογόνια διατομή (endoscopic submucosal dissection)"
   },
   {
    "abbr": "ESMO",
    "full": "Ευρωπαϊκή Εταιρεία Παθολογικής Ογκολογίας (European Society for Medical Oncology)"
   },
   {
    "abbr": "EUS",
    "full": "ενδοσκοπικός υπέρηχος (endoscopic ultrasound)"
   },
   {
    "abbr": "GEJ",
    "full": "γαστροοισοφαγική συμβολή (gastroesophageal junction)"
   },
   {
    "abbr": "HR",
    "full": "καρδιακή συχνότητα (heart rate)"
   },
   {
    "abbr": "ICG",
    "full": "πράσινο της ινδοκυανίνης (indocyanine green)"
   },
   {
    "abbr": "IGCSG",
    "full": "Ιταλική Ομάδα Μελέτης Γαστρικού Καρκίνου (Italian Gastric Cancer Study Group)"
   },
   {
    "abbr": "IMA",
    "full": "κάτω μεσεντέρια αρτηρία (inferior mesenteric artery)"
   },
   {
    "abbr": "JCOG",
    "full": "Ιαπωνική Ομάδα Κλινικής Ογκολογίας (Japan Clinical Oncology Group)"
   },
   {
    "abbr": "JGCA",
    "full": "Ιαπωνική Εταιρεία Γαστρικού Καρκίνου (Japanese Gastric Cancer Association)"
   },
   {
    "abbr": "LADG",
    "full": "λαπαροσκοπικά υποβοηθούμενη άπω γαστρεκτομή (laparoscopy-assisted distal gastrectomy)"
   },
   {
    "abbr": "LGA",
    "full": "αριστερή γαστρική αρτηρία (left gastric artery)"
   },
   {
    "abbr": "LN",
    "full": "λεμφαδένες"
   },
   {
    "abbr": "LNs",
    "full": "λεμφαδένες (lymph nodes)"
   },
   {
    "abbr": "LVI",
    "full": "λεμφαγγειακή διήθηση (lymphovascular invasion)"
   },
   {
    "abbr": "MRC",
    "full": "Συμβούλιο Ιατρικής Έρευνας του Ηνωμένου Βασιλείου (Medical Research Council)"
   },
   {
    "abbr": "NCCN",
    "full": "National Comprehensive Cancer Network"
   },
   {
    "abbr": "ODG",
    "full": "ανοικτή άπω γαστρεκτομή (open distal gastrectomy)"
   },
   {
    "abbr": "OS",
    "full": "συνολική επιβίωση (overall survival)"
   },
   {
    "abbr": "R0",
    "full": "εκτομή με ιστολογικά ελεύθερα όρια"
   },
   {
    "abbr": "RCT",
    "full": "τυχαιοποιημένη ελεγχόμενη μελέτη (randomized controlled trial)"
   },
   {
    "abbr": "RGA",
    "full": "δεξιά γαστρική αρτηρία (right gastric artery)"
   },
   {
    "abbr": "RGEA",
    "full": "δεξιά γαστροεπιπλοϊκή αρτηρία (right gastroepiploic artery)"
   },
   {
    "abbr": "TNM",
    "full": "όγκος – λεμφαδένες – μεταστάσεις (Tumour – Node – Metastasis)"
   },
   {
    "abbr": "UK",
    "full": "Ηνωμένο Βασίλειο (United Kingdom)"
   },
   {
    "abbr": "ΧΘ",
    "full": "χημειοθεραπεία"
   }
  ],
  "sources": [
   "Japanese Gastric Cancer Association. Japanese classification of gastric carcinoma: 3rd English edition. Gastric Cancer 2011;14:101–12.",
   "Japanese Gastric Cancer Association. Japanese gastric cancer treatment guidelines 2010 (ver. 3). Gastric Cancer 2011;14:113–23.",
   "Japanese Gastric Cancer Association. Japanese gastric cancer treatment guidelines 2018 (5th edition). Gastric Cancer 2021;24:1–21.",
   "Songun I, Putter H, Kranenbarg EM, et al. Surgical treatment of gastric cancer: 15-year follow-up results of the randomised nationwide Dutch D1D2 trial. Lancet Oncol 2010;11:439–49.",
   "Cuschieri A, et al. Patient survival after D1 and D2 resections for gastric cancer: long-term results of the MRC randomized surgical trial. Br J Cancer 1999;79:1522–30.",
   "Degiuli M, et al. Morbidity and mortality in the Italian Gastric Cancer Study Group randomized clinical trial of D1 versus D2 resection for gastric cancer. Br J Surg 2010;97:643–9.",
   "Sasako M, et al. D2 lymphadenectomy alone or with para-aortic nodal dissection for gastric cancer (JCOG9501). N Engl J Med 2008;359:453–62.",
   "Fischer’s Mastery of Surgery, 7η έκδ. Wolters Kluwer 2019, κεφ. 88.",
   "Chassin’s Operative Strategy in General Surgery, 4η έκδ. Springer 2014."
  ],
  "pdf": "AP11_JGCA_Lemfadenektomi_D.pdf"
 },
 {
  "id": "AP12",
  "order": 12,
  "kicker": "Πεπτικό · Στόμαχος · Πρώιμος γαστρικός καρκίνος · Σύστημα 12",
  "title": "Ενδοσκοπική ταξινόμηση Παρίσι (τύπος 0)",
  "subtitle": "Μορφολογία των επιφανειακών νεοπλασματικών βλαβών και του πρώιμου γαστρικού καρκίνου: κίνδυνος υποβλεννογόνιας διήθησης και επιλογή ανάμεσα σε ενδοσκοπική εκτομή (EMR/ESD) και γαστρεκτομή",
  "tags": [
   "Πρώιμος γαστρικός καρκίνος",
   "EGC",
   "Παρίσι",
   "ESD",
   "EMR",
   "Χρωμοενδοσκόπηση"
  ],
  "summary": "<ul><li><b>Τι κάνει:</b> περιγράφει με κοινή γλώσσα τη <b>μορφή</b> μιας επιφανειακής βλάβης (τύπος 0) και από αυτήν εκτιμά αν ο καρκίνος <b>θεραπεύεται με το ενδοσκόπιο</b>.</li><li><b>0-I προέχων:</b> 0-Ip έμμισχος · 0-Is άμισχος.</li><li><b>0-II επιφανειακός:</b> <b>IIa</b> ελαφρώς επηρμένος · <b>IIb</b> επίπεδος · <b>IIc</b> ελαφρώς εμβυθισμένος.</li><li><b>0-III εξελκωμένος:</b> βαθύ έλκος — έως 5% των «καλοήθων» ελκών είναι πρώιμος καρκίνος.</li><li><b>Κανόνας:</b> εμβύθιση (IIc) ή έλκος (III) → μεγαλύτερος κίνδυνος <b>υποβλεννογόνιας</b> διήθησης και <b>λεμφαδένων</b>.</li><li><b>Ενδοσκοπική εκτομή αν:</b> εντερικός τύπος · μόνο βλεννογόνος (T1a) · ≤ 2 cm · <b>χωρίς έλκος</b> · LVI (λεμφαγγειακή διήθηση, lymphovascular invasion)− (κίνδυνος N+ <b>0,2%</b>). Αλλιώς ESD (ενδοσκοπική υποβλεννογόνια διατομή, endoscopic submucosal dissection) στα διευρυμένα κριτήρια ή <b>γαστρεκτομή</b>.</li></ul>",
  "intro": [
   {
    "title": "(α) Ανάγκη που εξυπηρετεί",
    "html": "<div>Ο <b>πρώιμος γαστρικός καρκίνος (EGC)</b> είναι το αδενοκαρκίνωμα που περιορίζεται στον βλεννογόνο ή στον υποβλεννογόνιο (T1), <b>ανεξάρτητα</b> από τους λεμφαδένες. Έχει εξαιρετική πρόγνωση: 5ετής επιβίωση <b>&gt; 90%</b>.</div><ul><li>Στη Δύση λιγότερο από <b>5%</b> των γαστρικών καρκίνων διαγιγνώσκεται σε πρώιμο στάδιο (&gt; 80% προσέρχονται με προχωρημένη νόσο).</li><li>Στην Ιαπωνία, χάρη στον πληθυσμιακό έλεγχο, πάνω από <b>50%</b> είναι πρώιμοι.</li></ul><div>Επειδή οι περισσότεροι πρώιμοι καρκίνοι είναι ασυμπτωματικοί ή βρίσκονται τυχαία (π.χ. σε διερεύνηση δυσπεψίας), συχνά διαφεύγουν όταν ο ενδοσκόπος δεν είναι εξοικειωμένος με τις διακριτικές αλλοιώσεις.</div><div>Η ταξινόμηση <b>Παρίσι</b> (διεθνής ομοφωνία 2002, που εναρμόνισε την ιαπωνική και τη δυτική ονοματολογία) δίνει κοινή κλινικοπαθολογοανατομική γλώσσα. Στόχος: να συνδέσει τη <b>μορφή</b> της βλάβης με τον κίνδυνο <b>υποβλεννογόνιας διήθησης</b> και <b>λεμφαδενικών μεταστάσεων</b>, ώστε να επιλεγεί με ασφάλεια ενδοσκοπική εκτομή (EMR [ενδοσκοπική βλεννογονεκτομή, endoscopic mucosal resection]/ESD) ή ριζική γαστρεκτομή με λεμφαδενεκτομή.</div>"
   },
   {
    "title": "(β) Πότε εφαρμόζεται",
    "html": "<div>Στην αρχική γαστροσκόπηση (EGD [οισοφαγογαστροδωδεκαδακτυλοσκόπηση, esophagogastroduodenoscopy]), σε κάθε ύποπτη επιφανειακή — επίπεδη, ελαφρώς επηρμένη, εμβυθισμένη ή πολυποειδή — βλάβη του ανώτερου (και του κατώτερου) πεπτικού. Για αξιόπιστη εφαρμογή στον στόμαχο χρειάζονται:</div><ul><li><b>Προετοιμασία του βλεννογόνου:</b> πρωτεολυτικό ένζυμο (προνάση) για τη βλέννη, σιμεθικόνη για τις φυσαλίδες, επαρκής εμφύσηση αέρα και σπασμολυτικό (βουτυλοσκοπολαμίνη) για να σταματήσει ο περισταλτισμός και να φανούν όλα τα τοιχώματα.</li><li><b>Προηγμένη απεικόνιση:</b> χρωμοενδοσκόπηση (indigo carmine ή κυανούν του μεθυλενίου) για τα όρια και τις επιφανειακές αύλακες· στενής ζώνης απεικόνιση (NBI [απεικόνιση στενής φασματικής ζώνης, narrow-band imaging], 415 και 540 nm) με μεγέθυνση για τη μικροαγγειακή αρχιτεκτονική.</li><li><b>Συμπληρωματική σταδιοποίηση:</b> πολλαπλές βιοψίες και ενδοσκοπικός υπερηχογράφος (EUS), ιδίως με υψίσυχνους μικροκαθετήρες (miniprobes), για το βάθος (T1a ή T1b) και τους περιγαστρικούς λεμφαδένες.</li></ul>"
   },
   {
    "title": "(γ) Πώς λειτουργεί",
    "html": "<div>Στο ενιαίο ιαπωνικό μακροσκοπικό σύστημα (JGCA [Ιαπωνική Εταιρεία Γαστρικού Καρκίνου, Japanese Gastric Cancer Association]), όλες οι επιφανειακές βλάβες είναι <b>τύπος 0</b> — σε αντίθεση με τους προχωρημένους τύπους 1–4 (Borrmann) και τον τύπο 5 (μη ταξινομήσιμοι). Ο τύπος 0 χωρίζεται σε 3 κατηγορίες και 6 κύριους υποτύπους:</div><ul><li><b>Προέχων / πολυποειδής (0-I, protruded):</b> προβάλλει σαφώς στον αυλό.<ul class=\"sublist\"><li><b>0-Ip (pedunculated):</b> έμμισχος.</li><li><b>0-Is (sessile):</b> άμισχος, ευρείας βάσης (ενδιάμεσος ο ημιάμισχος 0-Isp).</li></ul></li><li><b>Επιφανειακός (0-II, superficial):</b> ελάχιστη ή καμία απόκλιση από το επίπεδο του βλεννογόνου.<ul class=\"sublist\"><li><b>0-IIa (superficial elevated):</b> ήπια υπερύψωση.</li><li><b>0-IIb (flat):</b> εντελώς επίπεδος.</li><li><b>0-IIc (superficial depressed):</b> αβαθής εμβύθιση.</li></ul></li><li><b>Εξελκωμένος (0-III, excavated):</b> βαθύτερο έλκος που διακόπτει την επιφάνεια.</li><li><b>Συνδυασμένες μορφές:</b> γράφεται πρώτη η επικρατούσα (π.χ. 0-IIa + IIc, 0-IIc + IIa, 0-IIc + III). Οι πρώιμοι καρκίνοι &lt; 1 cm λέγονται συχνά «μικροί καρκίνοι» (minute cancer).</li></ul>"
   },
   {
    "title": "(δ) Παθοφυσιολογικοί παράγοντες που εξετάζει",
    "html": "<div>Η μορφολογία αντανακλά τις παραμέτρους που καθορίζουν αν η βλάβη ιάται ενδοσκοπικά.</div><ul><li><b>Βάθος διήθησης (T1a ή T1b, SM1 ή SM2):</b> η διάκριση ενδοβλεννογόνιου (T1a, τύπος M) από υποβλεννογόνιου (T1b, τύπος SM) είναι ο σημαντικότερος προγνωστικός δείκτης. Η JGCA χωρίζει την υποβλεννογόνια διήθηση σε <b>SM1</b> (&lt; 0,5 mm) και <b>SM2</b> (&gt; 0,5 mm)· αξιολογείται μόνο όταν το κάθετο (βαθύ) όριο εκτομής είναι αρνητικό.</li><li><b>Κίνδυνος λεμφαδένων:</b> όταν ο όγκος είναι ενδοβλεννογόνιος, διαφοροποιημένος, ≤ 20 mm, χωρίς έλκος και χωρίς λεμφαγγειακή διήθηση, ο κίνδυνος είναι αμελητέος (<b>0,2%</b>). Η εμβύθιση (0-IIc) συνοδεύεται από συχνότερη και βαθύτερη υποβλεννογόνια διήθηση· η εξέλκωση (0-III), η αδιαφοροποίητη ιστολογία και η διήθηση T1b αυξάνουν σημαντικά τον κίνδυνο.<div class=\"chain\"><b>Εμβύθιση / έλκος / αδιαφοροποίητος τύπος → υποβλεννογόνια διήθηση → ↑ λεμφαδένες</b></div></li><li><b>«Κακοήθης κύκλος» της εξέλκωσης (Sakita):</b> έως 5% των μακροσκοπικά καλοήθων ελκών είναι πρώιμος καρκίνος. Όταν το έλκος επουλώνεται, ο 0-III μοιάζει προσωρινά με 0-IIc· ο νεοπλασματικός ιστός όμως μένει ευάλωτος στο οξύ και στην πεψίνη, εξελκώνεται ξανά και ο κύκλος επαναλαμβάνεται.<div class=\"chain\"><b>Έλκος (0-III) → επούλωση (0-IIc) → νέα εξέλκωση (0-III) → …</b></div></li><li><b>Όριο της εκτίμησης του βάθους:</b> η συμβατική ενδοσκόπηση έχει ακρίβεια ~70%· περίπου 1 στους 5 όγκους που φαίνονται «βλεννογόνιοι» έχει ιστολογικά μικρή υποβλεννογόνια διήθηση.</li></ul>"
   }
  ],
  "blocks": [
   {
    "type": "heading",
    "number": 2,
    "text": "Ενσωματωμένες εικόνες βιβλιογραφίας και αναλυτική επεξήγηση"
   },
   {
    "type": "photo",
    "code": "AP12_IMG_01"
   },
   {
    "type": "photo",
    "code": "AP12_IMG_02"
   },
   {
    "type": "photo",
    "code": "AP12_IMG_03"
   },
   {
    "type": "photo",
    "code": "AP12_IMG_04"
   },
   {
    "type": "photo",
    "code": "AP12_IMG_05"
   },
   {
    "type": "photo",
    "code": "AP12_IMG_06"
   },
   {
    "type": "photo",
    "code": "AP12_IMG_07"
   },
   {
    "type": "photo",
    "code": "AP12_IMG_08"
   },
   {
    "type": "photo",
    "code": "AP12_IMG_09"
   },
   {
    "type": "photo",
    "code": "AP12_IMG_10"
   },
   {
    "type": "photo",
    "code": "AP12_IMG_11"
   },
   {
    "type": "heading",
    "number": 3,
    "text": "Αναλυτικός πίνακας της ενδοσκοπικής ταξινόμησης Παρίσι (τύπος 0)"
   },
   {
    "type": "paragraph",
    "html": "Σύνθεση από Gastroenterological Endoscopy (Table 47.1 και κεφ. 43), Textbook of Surgical Gastroenterology (Table 3) και Sabiston 21η έκδ. (Box 49.4). Χρώμα κατά τον κίνδυνο υποβλεννογόνιας διήθησης: <b>πράσινο</b> χαμηλός, <b>κίτρινο</b> ενδιάμεσος, <b>κόκκινο</b> υψηλός."
   },
   {
    "type": "table",
    "code": "AP12_TAB_01",
    "image": "images/AP12_TAB_01.png",
    "title": "Πίνακας 1. Οι υπότυποι του τύπου 0",
    "head": [
     "Υπότυπος",
     "Περιγραφή",
     "Διαγνωστικές παγίδες",
     "Βάθος και θεραπεία"
    ],
    "rows": [
     [
      "0-Ip (pedunculated)",
      "Έμμισχη πολυποειδής βλάβη με σαφή μίσχο",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Διαφορική διάγνωση από καλοήθεις πολύποδες με ιστολογία</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>το μέγεθος μόνο δεν αρκεί</span></div>",
      "Ενδοσκοπική εκτομή (βρόχος / EMR)"
     ],
     [
      "0-Is (sessile, ± 0-Isp)",
      "Άμισχη προέχουσα βλάβη ευρείας βάσης",
      "Ευκολότερα ορατή στο λευκό φως",
      "EMR (αν ≤ 20 mm, T1a, διαφοροποιημένος) ή ESD"
     ],
     [
      "0-IIa (superficial elevated)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Ήπια</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>επίπεδη υπερύψωση του βλεννογόνου</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Μιμείται επίπεδο άμισχο λαχνωτό πολύποδα</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>συχνά δυσχρωμία ή κοκκώδης επιφάνεια</span></div>",
      "EMR (≤ 20 mm) ή ESD σε μεγαλύτερες βλάβες (T1a, διαφοροποιημένος)"
     ],
     [
      "0-IIb (flat)",
      "Εντελώς επίπεδη βλάβη",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Πολύ δυσδιάκριτη στο λευκό φως</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ύποπτες οι εστιακές αλλαγές χρώματος (καλά αφορισμένη ερυθρότητα από νεοαγγείωση) ή η σημειακή αιμορραγία → indigo carmine / NBI</span></div>",
      "EMR (≤ 20 mm) ή ESD (T1a, διαφοροποιημένος)"
     ],
     [
      "0-IIc (superficial depressed)",
      "Αβαθής βλεννογόνια εμβύθιση",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Μιμείται αβαθή διάβρωση</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>προσοχή στον «κακοήθη κύκλο» μετά την επούλωση έλκους</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Μεγαλύτερη τάση για υποβλεννογόνια διήθηση</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>προτιμάται ESD (en bloc) ή γαστρεκτομή σε T1b/LVI+</span></div>"
     ],
     [
      "0-III (excavated)",
      "Βαθιά εξέλκωση μέσα σε πρώιμο καρκίνωμα",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Δύσκολη διάκριση από καλόηθες έλκος (έως 5% είναι EGC)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>6–10 βιοψίες (4 τεταρτημόρια + βάση + ουλή)</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Εκτός τυπικών κριτηρίων EMR</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ESD μόνο στα διευρυμένα (διαφοροποιημένος, T1a, ≤ 3 cm με έλκος)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>αλλιώς γαστρεκτομή</span></div>"
     ],
     [
      "Συνδυασμένοι (0-IIa + IIc, 0-IIc + IIa, 0-IIc + III)",
      "Επικρατούσα μορφή + δευτερεύουσα (γράφεται πρώτη η κυρίαρχη)",
      "Αναδεικνύονται συνήθως με χρωμοενδοσκόπηση και NBI με μεγέθυνση",
      "Εμβύθιση ή εξέλκωση → EUS miniprobe και ESD (en bloc) ή χειρουργείο"
     ]
    ],
    "risk": [
     "lo",
     "lo",
     "lo",
     "mid",
     "hi",
     "hi",
     "mid"
    ],
    "tableHtml": "<div class=\"tblock\"><div class=\"tcap\">Πίνακας 1. Οι υπότυποι του τύπου 0</div><table class=\"\"><colgroup><col style=\"width:15%\"><col style=\"width:25%\"><col style=\"width:30%\"><col style=\"width:30%\"></colgroup><thead><tr><th>Υπότυπος</th><th>Περιγραφή</th><th>Διαγνωστικές παγίδες</th><th>Βάθος και θεραπεία</th></tr></thead><tbody><tr class=\"lo\"><td>0-Ip (pedunculated)</td><td>Έμμισχη πολυποειδής βλάβη με σαφή μίσχο</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Διαφορική διάγνωση από καλοήθεις πολύποδες με ιστολογία</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>το μέγεθος μόνο δεν αρκεί</span></div></td><td>Ενδοσκοπική εκτομή (βρόχος / EMR)</td></tr><tr class=\"lo\"><td>0-Is (sessile, ± 0-Isp)</td><td>Άμισχη προέχουσα βλάβη ευρείας βάσης</td><td>Ευκολότερα ορατή στο λευκό φως</td><td>EMR (αν ≤ 20 mm, T1a, διαφοροποιημένος) ή ESD</td></tr><tr class=\"lo\"><td>0-IIa (superficial elevated)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Ήπια</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>επίπεδη υπερύψωση του βλεννογόνου</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Μιμείται επίπεδο άμισχο λαχνωτό πολύποδα</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>συχνά δυσχρωμία ή κοκκώδης επιφάνεια</span></div></td><td>EMR (≤ 20 mm) ή ESD σε μεγαλύτερες βλάβες (T1a, διαφοροποιημένος)</td></tr><tr class=\"mid\"><td>0-IIb (flat)</td><td>Εντελώς επίπεδη βλάβη</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Πολύ δυσδιάκριτη στο λευκό φως</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ύποπτες οι εστιακές αλλαγές χρώματος (καλά αφορισμένη ερυθρότητα από νεοαγγείωση) ή η σημειακή αιμορραγία → indigo carmine / NBI</span></div></td><td>EMR (≤ 20 mm) ή ESD (T1a, διαφοροποιημένος)</td></tr><tr class=\"hi\"><td>0-IIc (superficial depressed)</td><td>Αβαθής βλεννογόνια εμβύθιση</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Μιμείται αβαθή διάβρωση</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>προσοχή στον «κακοήθη κύκλο» μετά την επούλωση έλκους</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Μεγαλύτερη τάση για υποβλεννογόνια διήθηση</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>προτιμάται ESD (en bloc) ή γαστρεκτομή σε T1b/LVI+</span></div></td></tr><tr class=\"hi\"><td>0-III (excavated)</td><td>Βαθιά εξέλκωση μέσα σε πρώιμο καρκίνωμα</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Δύσκολη διάκριση από καλόηθες έλκος (έως 5% είναι EGC)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>6–10 βιοψίες (4 τεταρτημόρια + βάση + ουλή)</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Εκτός τυπικών κριτηρίων EMR</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ESD μόνο στα διευρυμένα (διαφοροποιημένος, T1a, ≤ 3 cm με έλκος)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>αλλιώς γαστρεκτομή</span></div></td></tr><tr class=\"mid\"><td>Συνδυασμένοι (0-IIa + IIc, 0-IIc + IIa, 0-IIc + III)</td><td>Επικρατούσα μορφή + δευτερεύουσα (γράφεται πρώτη η κυρίαρχη)</td><td>Αναδεικνύονται συνήθως με χρωμοενδοσκόπηση και NBI με μεγέθυνση</td><td>Εμβύθιση ή εξέλκωση → EUS miniprobe και ESD (en bloc) ή χειρουργείο</td></tr></tbody></table><div class=\"abl\"><b>Συντομογραφίες:</b> <b>EGC:</b> πρώιμος γαστρικός καρκίνος (early gastric cancer) · <b>EMR:</b> ενδοσκοπική βλεννογονεκτομή (endoscopic mucosal resection) · <b>ESD:</b> ενδοσκοπική υποβλεννογόνια διατομή (endoscopic submucosal dissection) · <b>EUS:</b> ενδοσκοπικός υπέρηχος (endoscopic ultrasound) · <b>LVI:</b> λεμφαγγειακή διήθηση (lymphovascular invasion) · <b>NBI:</b> απεικόνιση στενής φασματικής ζώνης (narrow-band imaging)</div></div>",
    "abbreviationsLegend": "Πίνακας 1. Οι υπότυποι του τύπου 0"
   },
   {
    "type": "heading",
    "number": 4,
    "text": "Αλγόριθμος διαχείρισης: EMR/ESD ή χειρουργική εκτομή"
   },
   {
    "type": "algorithm",
    "code": "AP12_DIAG_01",
    "image": "images/AP12_DIAG_01.png",
    "caption": "<b>Αλγόριθμος 1.</b> Από την ανίχνευση της επιφανειακής βλάβης στην ενδοσκοπική εκτομή ή στη γαστρεκτομή, και η απόφαση μετά την ιστολογία του παρασκευάσματος.",
    "abbreviationsLegend": "Αλγόριθμος 1. Από την ανίχνευση της επιφανειακής βλάβης στην ενδοσκοπική εκτομή ή στη γαστρεκτομή, και η απόφαση μετά την ιστολογία του παρασκευάσματος."
   },
   {
    "type": "heading",
    "number": 5,
    "text": "Πίνακας αποτελεσμάτων και κλινικού χειρισμού"
   },
   {
    "type": "paragraph",
    "html": "Τα δεδομένα προέρχονται από τις πηγές του κειμένου (Sabiston, Gastroenterological Endoscopy, μετα-αναλύσεις ~9.800 ασθενών)."
   },
   {
    "type": "table",
    "code": "AP12_TAB_02",
    "image": "images/AP12_TAB_02.png",
    "title": "Πίνακας 2. Αποτελέσματα και χειρισμός",
    "head": [
     "Δεδομένο",
     "Ποσοστά από τις πηγές",
     "Κλινικός και επεμβατικός χειρισμός"
    ],
    "rows": [
     [
      "5ετής επιβίωση EGC (T1)",
      "&gt; 90% μετά από χειρουργική ή θεραπευτική εκτομή",
      "Η έγκαιρη ανίχνευση με χρωμοενδοσκόπηση και ταξινόμηση κατά Παρίσι κάνει τη νόσο ιάσιμη"
     ],
     [
      "Διαγνωστική ακρίβεια ενδοσκόπησης και EUS",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Ενδοσκοπική ανίχνευση και σταδιοποίηση: ~70%· 1 στους 5 «βλεννογόνιους» έχει μικρή υποβλεννογόνια διήθηση</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>EUS miniprobe: ακρίβεια βάθους 71,7%–82% (T1: 72%)</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Η EMR/ESD είναι και οριστική ιστολογική σταδιοποίηση</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>pT1b στο παρασκεύασμα → χειρουργείο</span></div>"
     ],
     [
      "Κίνδυνος λεμφαδένων (μετα-ανάλυση ~9.800)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Τυπικά κριτήρια (Box 49.4): 0,2%</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Διευρυμένα κριτήρια:</span></div><div class=\"cb l1\"><span class=\"mk\">○</span><span>0,7%</span></div><div class=\"cb l1\"><span class=\"mk\">○</span><span>σημαντικά μεγαλύτερος σε αδιαφοροποίητη ιστολογία και υποβλεννογόνια διήθηση</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Αυστηρή τήρηση των τυπικών κριτηρίων</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>η «υποθεραπεία» στα διευρυμένα δεν δικαιολογείται εκτός μελετών ή υψηλού χειρουργικού κινδύνου</span></div>"
     ],
     [
      "EMR έναντι ESD και υποτροπή",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Ακόμη και σε όγκους ≤ 2 cm, η συμβατική EMR πετυχαίνει πλήρη εκτομή μόνο στο 50%</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>η εκτομή κατά τεμάχια (piecemeal) έχει υψηλή τοπική υποτροπή</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>ESD για en bloc εκτομή σε βλάβες ≥ 2 cm</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>εμβυθισμένες (0-IIc) ή με ουλή</span></div>"
     ],
     [
      "Επιπλοκές EMR έναντι ESD",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>EMR:</span></div><div class=\"cb l1\"><span class=\"mk\">○</span><span>λίγες διατρήσεις</span></div><div class=\"cb l1\"><span class=\"mk\">○</span><span>αιμορραγία ~15% (ελέγχεται ενδοσκοπικά)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ESD: περισσότερες διατρήσεις (συνήθως ελέγχονται ενδοσκοπικά)</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>ESD από έμπειρους ενδοσκόπους</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>με άμεσο έλεγχο της αιμορραγίας κατά τη διατομή</span></div>"
     ],
     [
      "Ενδοσκοπική εκτομή έναντι γαστρεκτομής (μετα-ανάλυση)",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Περισσότερες τοπικές υποτροπές και μετάχρονες βλάβες</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>αλλά ισοδύναμη 3ετής και 5ετής επιβίωση με πολύ μικρότερη νοσηρότητα</span></div>",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Αποφυγή γαστρεκτομής σε επιλεγμένο T1a</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>με υποχρεωτική μακροχρόνια ενδοσκοπική επιτήρηση</span></div>"
     ],
     [
      "Βιοψίες σε εξελκωμένες βλάβες",
      "<div class=\"cb l0\"><span class=\"mk\">•</span><span>Μακροσκοπική διάκριση καλοήθους–κακοήθους: ~75% (52%–94%)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>1η σειρά βιοψιών: 49%–56% (25% ανεπαρκείς)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Μέθοδος τεταρτημορίων: 67% (ανεπαρκείς 5,7%)</span></div>",
      "6–10 βιοψίες από τα 4 τεταρτημόρια των χειλέων + βάση + νέες βιοψίες από την ουλή μετά την επούλωση"
     ]
    ],
    "risk": [
     "lo",
     "mid",
     "mid",
     "hi",
     "mid",
     "lo",
     "hi"
    ],
    "tableHtml": "<div class=\"tblock\"><div class=\"tcap\">Πίνακας 2. Αποτελέσματα και χειρισμός</div><table class=\"\"><colgroup><col style=\"width:22%\"><col style=\"width:38%\"><col style=\"width:40%\"></colgroup><thead><tr><th>Δεδομένο</th><th>Ποσοστά από τις πηγές</th><th>Κλινικός και επεμβατικός χειρισμός</th></tr></thead><tbody><tr class=\"lo\"><td>5ετής επιβίωση EGC (T1)</td><td>&gt; 90% μετά από χειρουργική ή θεραπευτική εκτομή</td><td>Η έγκαιρη ανίχνευση με χρωμοενδοσκόπηση και ταξινόμηση κατά Παρίσι κάνει τη νόσο ιάσιμη</td></tr><tr class=\"mid\"><td>Διαγνωστική ακρίβεια ενδοσκόπησης και EUS</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Ενδοσκοπική ανίχνευση και σταδιοποίηση: ~70%· 1 στους 5 «βλεννογόνιους» έχει μικρή υποβλεννογόνια διήθηση</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>EUS miniprobe: ακρίβεια βάθους 71,7%–82% (T1: 72%)</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Η EMR/ESD είναι και οριστική ιστολογική σταδιοποίηση</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>pT1b στο παρασκεύασμα → χειρουργείο</span></div></td></tr><tr class=\"mid\"><td>Κίνδυνος λεμφαδένων (μετα-ανάλυση ~9.800)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Τυπικά κριτήρια (Box 49.4): 0,2%</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Διευρυμένα κριτήρια:</span></div><div class=\"cb l1\"><span class=\"mk\">○</span><span>0,7%</span></div><div class=\"cb l1\"><span class=\"mk\">○</span><span>σημαντικά μεγαλύτερος σε αδιαφοροποίητη ιστολογία και υποβλεννογόνια διήθηση</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Αυστηρή τήρηση των τυπικών κριτηρίων</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>η «υποθεραπεία» στα διευρυμένα δεν δικαιολογείται εκτός μελετών ή υψηλού χειρουργικού κινδύνου</span></div></td></tr><tr class=\"hi\"><td>EMR έναντι ESD και υποτροπή</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Ακόμη και σε όγκους ≤ 2 cm, η συμβατική EMR πετυχαίνει πλήρη εκτομή μόνο στο 50%</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>η εκτομή κατά τεμάχια (piecemeal) έχει υψηλή τοπική υποτροπή</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>ESD για en bloc εκτομή σε βλάβες ≥ 2 cm</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>εμβυθισμένες (0-IIc) ή με ουλή</span></div></td></tr><tr class=\"mid\"><td>Επιπλοκές EMR έναντι ESD</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>EMR:</span></div><div class=\"cb l1\"><span class=\"mk\">○</span><span>λίγες διατρήσεις</span></div><div class=\"cb l1\"><span class=\"mk\">○</span><span>αιμορραγία ~15% (ελέγχεται ενδοσκοπικά)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>ESD: περισσότερες διατρήσεις (συνήθως ελέγχονται ενδοσκοπικά)</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>ESD από έμπειρους ενδοσκόπους</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>με άμεσο έλεγχο της αιμορραγίας κατά τη διατομή</span></div></td></tr><tr class=\"lo\"><td>Ενδοσκοπική εκτομή έναντι γαστρεκτομής (μετα-ανάλυση)</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Περισσότερες τοπικές υποτροπές και μετάχρονες βλάβες</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>αλλά ισοδύναμη 3ετής και 5ετής επιβίωση με πολύ μικρότερη νοσηρότητα</span></div></td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Αποφυγή γαστρεκτομής σε επιλεγμένο T1a</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>με υποχρεωτική μακροχρόνια ενδοσκοπική επιτήρηση</span></div></td></tr><tr class=\"hi\"><td>Βιοψίες σε εξελκωμένες βλάβες</td><td><div class=\"cb l0\"><span class=\"mk\">•</span><span>Μακροσκοπική διάκριση καλοήθους–κακοήθους: ~75% (52%–94%)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>1η σειρά βιοψιών: 49%–56% (25% ανεπαρκείς)</span></div><div class=\"cb l0\"><span class=\"mk\">•</span><span>Μέθοδος τεταρτημορίων: 67% (ανεπαρκείς 5,7%)</span></div></td><td>6–10 βιοψίες από τα 4 τεταρτημόρια των χειλέων + βάση + νέες βιοψίες από την ουλή μετά την επούλωση</td></tr></tbody></table><div class=\"abl\"><b>Συντομογραφίες:</b> <b>EGC:</b> πρώιμος γαστρικός καρκίνος (early gastric cancer) · <b>EMR:</b> ενδοσκοπική βλεννογονεκτομή (endoscopic mucosal resection) · <b>ESD:</b> ενδοσκοπική υποβλεννογόνια διατομή (endoscopic submucosal dissection) · <b>EUS:</b> ενδοσκοπικός υπέρηχος (endoscopic ultrasound)</div></div>",
    "abbreviationsLegend": "Πίνακας 2. Αποτελέσματα και χειρισμός"
   },
   {
    "type": "chart",
    "code": "AP12_CHART_01",
    "image": "images/AP12_CHART_01.png",
    "caption": "<b>Γράφημα 1.</b> Διαγνωστική ακρίβεια στον πρώιμο γαστρικό καρκίνο. Για την 1η σειρά βιοψιών (49%–56%) και τον EUS miniprobe (71,7%–82%) σχεδιάζεται η <b>μέση τιμή του εύρους</b>.",
    "abbreviationsLegend": "Γράφημα 1. Διαγνωστική ακρίβεια στον πρώιμο γαστρικό καρκίνο. Για την 1η σειρά βιοψιών (49%–56%) και τον EUS miniprobe (71,7%–82%) σχεδιάζεται η μέση τιμή του εύρους."
   },
   {
    "type": "heading",
    "number": 6,
    "text": "Σχολιασμός αποτελεσμάτων και χειρισμός του ασθενούς"
   },
   {
    "type": "paragraph",
    "html": "<b>En bloc ή κατά τεμάχια, και η παθολογοανατομική αξιολόγηση.</b> Η αξία της EMR/ESD απέναντι στη θερμική καταστροφή είναι ότι δίνει <b>ολόκληρο</b> τον βλεννογόνο και μέρος του υποβλεννογονίου για πλήρη ιστολογική σταδιοποίηση. Η εκτομή κατά τεμάχια αυξάνει την τοπική υποτροπή → επιδιώκεται πάντα en bloc.<br>Αμέσως μετά, το παρασκεύασμα <b>προσανατολίζεται, τεντώνεται και καρφιτσώνεται</b> σε φελλό/χαρτόνι, με βαφή της βάσης και των ορίων, ώστε ο παθολογοανατόμος να εκτιμήσει με ακρίβεια το βάθος (M, SM1, SM2), τη λεμφαγγειακή διήθηση (LVI) και τα όρια."
   },
   {
    "type": "paragraph",
    "html": "<div><b>Τι κάνουμε μετά την ιστολογία (πότε πηγαίνει ο ασθενής στο χειρουργείο).</b></div><ul><li><b>Θετικά μόνο τα πλάγια όρια:</b> συντηρητικά — επανάληψη της ενδοσκοπικής θεραπείας ή στενή ενδοσκοπική παρακολούθηση.</li><li><b>Θετικό κάθετο (βαθύ) όριο, LVI+ ή pT1b:</b> απόλυτη ένδειξη για <b>ριζική γαστρεκτομή με λεμφαδενεκτομή</b>, γιατί ο κίνδυνος λεμφαδένων δεν αντιμετωπίζεται πια τοπικά.</li></ul>"
   },
   {
    "type": "paragraph",
    "html": "<div><b>EMR ή ESD και επαγρύπνηση στον «κακοήθη κύκλο».</b></div><ul><li><b>EMR</b> (strip biopsy με δικάναλο ενδοσκόπιο ή EMR-C [ενδοσκοπική βλεννογονεκτομή με διαφανές καπάκι αναρρόφησης, cap-assisted endoscopic mucosal resection] με διαφανές καπάκι αναρρόφησης και βρόχο, μετά από υποβλεννογόνια έγχυση φυσιολογικού ορού ή υαλουρονικού νατρίου): για μικρές, καλά αφορισμένες βλάβες (&lt; 2 cm) χωρίς ουλή.</li><li><b>ESD</b> (σήμανση των ορίων, υδροδιαχωρισμός με αδρεναλίνη/indigo carmine, υποβλεννογόνια διατομή με μονωμένο μαχαιρίδιο): en bloc αφαίρεση μεγαλύτερων βλαβών (≥ 2 cm), εμβυθισμένων (0-IIc) και βλαβών με ουλές.</li><li>Επειδή έως 5% των φαινομενικά καλοήθων ελκών κρύβουν πρώιμο καρκίνο (0-III), παίρνουμε 6–10 βιοψίες από τα 4 τεταρτημόρια (χείλη και βάση) και <b>ξαναπαίρνουμε βιοψίες από την ουλή</b> μετά την επούλωση.</li></ul>"
   },
   {
    "type": "heading",
    "number": 7,
    "text": "Πώς συνδυάζεται η ταξινόμηση Παρίσι με τα άλλα συστήματα"
   },
   {
    "type": "paragraph",
    "html": "Η Παρίσι (τύπος 0) είναι η πύλη εισόδου για τον πρώιμο γαστρικό καρκίνο και συνδέεται άμεσα με τα υπόλοιπα συστήματα."
   },
   {
    "type": "subheading",
    "text": "Α. Παρίσι (τύπος 0) + Borrmann (τύποι I–IV)"
   },
   {
    "type": "paragraph",
    "html": "Μαζί συγκροτούν το ενιαίο μακροσκοπικό φάσμα (JGCA, Table 3): ο τύπος 0 περιγράφει τις επιφανειακές, πρώιμες βλάβες (T1a/T1b)· οι τύποι I–IV τους προχωρημένους όγκους (≥ T2), όπου η ενδοσκοπική εκτομή αντενδείκνυται."
   },
   {
    "type": "subheading",
    "text": "Β. Παρίσι + TNM (AJCC 8η έκδοση) και βάθος κατά JGCA (SM1/SM2)"
   },
   {
    "type": "paragraph",
    "html": "Οι υπότυποι κατευθύνουν την <b>προεπεμβατική</b> υποψία cT1a (βλεννογόνιος, κατάλληλος για EMR/ESD) ή cT1b (υποβλεννογόνιος)· η en bloc εκτομή δίνει το <b>παθολογοανατομικό</b> pT1a ή pT1b (SM1 &lt; 0,5 mm, SM2 &gt; 0,5 mm)."
   },
   {
    "type": "subheading",
    "text": "Γ. Παρίσι + ιστολογική ταξινόμηση Laurén"
   },
   {
    "type": "paragraph",
    "html": "Η καταλληλότητα για EMR/ESD προκύπτει από τον συνδυασμό μορφής και ιστολογίας: μόνο τα <b>εντερικού/διαφοροποιημένου</b> τύπου (≤ 20 mm, T1a, χωρίς 0-III, LVI−) πληρούν τα τυπικά κριτήρια (κίνδυνος N+ 0,2%). Ο <b>διάχυτος/αδιαφοροποίητος</b> τύπος έχει σημαντικά μεγαλύτερο κίνδυνο λεμφαδένων και αποκλείεται από την ενδοσκοπική θεραπεία ρουτίνας."
   },
   {
    "type": "subheading",
    "text": "Δ. Παρίσι + λεμφαδενεκτομή JGCA (D1, D1+, D2)"
   },
   {
    "type": "paragraph",
    "html": "Κάθε βλάβη τύπου 0 που δεν πληροί τα κριτήρια — είτε προεπεμβατικά (π.χ. 0-III με αδιαφοροποίητη ιστολογία ή cT1b) είτε στο παρασκεύασμα (pT1b, θετικό κάθετο όριο, LVI+) — περνά στον χειρουργικό αλγόριθμο της JGCA: μερική ή ολική γαστρεκτομή με D1/D1+ (ή D2 σε N+)."
   },
   {
    "type": "subheading",
    "text": "Ε. Παρίσι + Siewert–Stein (GEJ)"
   },
   {
    "type": "paragraph",
    "html": "Στις επιφανειακές βλάβες της γαστροοισοφαγικής συμβολής (Siewert I σε έδαφος Barrett), οι οζώδεις ή επηρμένες βλάβες (0-Is, 0-IIa) θέλουν <b>EMR/ESD και όχι απλή καυτηρίαση (RFA [καυτηρίαση με ραδιοσυχνότητες, radiofrequency ablation])</b>, ώστε να υπάρχει παρασκεύασμα για τη διάκριση T1a/T1b πριν από την εκρίζωση του υπόλοιπου Barrett."
   },
   {
    "type": "redFlags",
    "title": "Red flags — σημεία κινδύνου",
    "html": "<ul><li><b>Κάθε γαστρικό έλκος μπορεί να είναι 0-III</b> (έως 5%): 6–10 βιοψίες και επανάληψη από την ουλή.</li><li><b>Εμβύθιση (0-IIc) ή έλκος (0-III)</b> → υψηλότερος κίνδυνος υποβλεννογόνιας διήθησης: EUS miniprobe, ESD ή χειρουργείο.</li><li><b>Θετικό κάθετο όριο, LVI+ ή pT1b</b> στο παρασκεύασμα → ριζική γαστρεκτομή.</li><li><b>Διάχυτος/αδιαφοροποίητος τύπος</b> → όχι ενδοσκοπική εκτομή ρουτίνας.</li><li><b>Όχι εκτομή κατά τεμάχια:</b> πάντα en bloc.</li></ul>"
   },
   {
    "type": "keyPoints",
    "title": "Κλινικά σημεία-κλειδιά",
    "html": "<ul><li><b>0-I προέχει · 0-II επιφανειακός (a επηρμένος, b επίπεδος, c εμβυθισμένος) · 0-III έλκος.</b></li><li><b>Ενδοσκόπιο αν: εντερικός + T1a + ≤ 2 cm + χωρίς έλκος + LVI− (N+ 0,2%).</b></li><li>Η εκτομή είναι ταυτόχρονα <b>θεραπεία και σταδιοποίηση</b>.</li></ul>"
   }
  ],
  "verification": [
   {
    "type": "ok",
    "text": "Υπότυποι του τύπου 0 (0-Ip, 0-Is, 0-IIa, 0-IIb, 0-IIc, 0-III): σύμφωνα με The Paris endoscopic classification of superficial neoplastic lesions, Gastrointest Endosc 2003;58(6 Suppl):S3–43."
   },
   {
    "type": "ok",
    "text": "Τυπικά κριτήρια ενδοσκοπικής εκτομής (διαφοροποιημένος, ενδοβλεννογόνιος, ≤ 2 cm, χωρίς έλκος) και όριο SM1 &lt; 500 μm: σύμφωνα με τις ιαπωνικές οδηγίες (JGCA 2010/2018)."
   },
   {
    "type": "add",
    "text": "Το κείμενο ανέφερε ότι «δεν αναφέρεται το έτος καθιέρωσης» της ταξινόμησης· προστέθηκε: διεθνές εργαστήριο του Παρισιού, 2002 (δημοσίευση 2003)."
   },
   {
    "type": "note",
    "text": "Οι ιαπωνικές οδηγίες του 2018 μετέφεραν μέρος των «διευρυμένων» κριτηρίων (διαφοροποιημένος cT1a χωρίς έλκος, κάθε μεγέθους· ≤ 3 cm με έλκος) στις απόλυτες ενδείξεις ESD· η ορολογία του κειμένου («διευρυμένα») κρατήθηκε."
   },
   {
    "type": "note",
    "text": "Συγχωνεύτηκαν δύο απαντήσεις του NotebookLM για το ίδιο σύστημα: από την 1η κρατήθηκαν οι εικόνες Sabiston FIG. 49.25 (A–H, αναλυτικά), Gastroenterological Endoscopy Fig. 43.86 και Atlas Figure 9.32· από τη 2η τα Fig. 43.82 (Sakita), FIG. 49.23 και Davidson’s Fig. 22.37. Σύνολο 11 θέσεις εικόνων. Το υπόλοιπο κείμενο βασίστηκε στη 2η (πληρέστερη) απάντηση."
   },
   {
    "type": "note",
    "text": "Στο Γράφημα 1 σχεδιάζονται μέσες τιμές εύρους (δηλώνεται στη λεζάντα)."
   },
   {
    "type": "note",
    "text": "Αφαιρέθηκαν οι αριθμοί παραπομπών και οι τελικές ερωτήσεις του NotebookLM."
   }
  ],
  "abbreviations": [
   {
    "abbr": "AJCC",
    "full": "Αμερικανική Μικτή Επιτροπή για τον Καρκίνο (American Joint Committee on Cancer)"
   },
   {
    "abbr": "EGC",
    "full": "πρώιμος γαστρικός καρκίνος (early gastric cancer)"
   },
   {
    "abbr": "EGD",
    "full": "οισοφαγογαστροδωδεκαδακτυλοσκόπηση (esophagogastroduodenoscopy)"
   },
   {
    "abbr": "EMR",
    "full": "ενδοσκοπική βλεννογονεκτομή (endoscopic mucosal resection)"
   },
   {
    "abbr": "EMR-C",
    "full": "ενδοσκοπική βλεννογονεκτομή με διαφανές καπάκι αναρρόφησης (cap-assisted endoscopic mucosal resection)"
   },
   {
    "abbr": "ESD",
    "full": "ενδοσκοπική υποβλεννογόνια διατομή (endoscopic submucosal dissection)"
   },
   {
    "abbr": "EUS",
    "full": "ενδοσκοπικός υπέρηχος (endoscopic ultrasound)"
   },
   {
    "abbr": "GEJ",
    "full": "γαστροοισοφαγική συμβολή (gastroesophageal junction)"
   },
   {
    "abbr": "JGCA",
    "full": "Ιαπωνική Εταιρεία Γαστρικού Καρκίνου (Japanese Gastric Cancer Association)"
   },
   {
    "abbr": "LVI",
    "full": "λεμφαγγειακή διήθηση (lymphovascular invasion)"
   },
   {
    "abbr": "NBI",
    "full": "απεικόνιση στενής φασματικής ζώνης (narrow-band imaging)"
   },
   {
    "abbr": "RFA",
    "full": "καυτηρίαση με ραδιοσυχνότητες (radiofrequency ablation)"
   },
   {
    "abbr": "SLN",
    "full": "λεμφαδένας-φρουρός (sentinel lymph node)"
   },
   {
    "abbr": "TNM",
    "full": "όγκος – λεμφαδένες – μεταστάσεις (Tumour – Node – Metastasis)"
   }
  ],
  "sources": [
   "Participants in the Paris Workshop. The Paris endoscopic classification of superficial neoplastic lesions: esophagus, stomach, and colon. Gastrointest Endosc 2003;58(6 Suppl):S3–43.",
   "Japanese Gastric Cancer Association. Japanese gastric cancer treatment guidelines 2018 (5th edition). Gastric Cancer 2021;24:1–21.",
   "Townsend CM, et al. Sabiston Textbook of Surgery, 21η έκδ. Elsevier 2022, κεφ. 49.",
   "Gastroenterological Endoscopy, 2η έκδ. Thieme 2010.",
   "Endoscopic Ultrasound: An Introductory Manual and Atlas, 2η έκδ. Thieme 2011.",
   "Atlas of Diagnostic Endoscopy, 3η έκδ. 2020.",
   "Ralston SH, et al. Davidson’s Principles and Practice of Medicine, 22η έκδ. Elsevier 2014, κεφ. 22."
  ],
  "pdf": "AP12_Parisi_Typos_0_EGC.pdf"
 }
];
const stomachosImages = {
 "AP01_CHART_01": {
  "section": "AP01",
  "file": "images/AP01_CHART_01.png",
  "kind": "γράφημα",
  "caption": "Γράφημα 1. Επαναιμορραγία μετά από χειρουργική αιμόσταση γαστρικού έλκους και υποτροπή έλκους ανά επέμβαση. Για το «≥ 10%» (HSV [υπερεκλεκτική βαγοτομή, highly selective vagotomy] σε Τύπο I) και το «&lt; 1%» (στελεχιαία βαγοτομή + αντρεκτομή) σχεδιάζεται η οριακή τιμή."
 },
 "AP01_DIAG_01": {
  "section": "AP01",
  "file": "images/AP01_DIAG_01.png",
  "kind": "αλγόριθμος",
  "caption": "Αλγόριθμος 1. Επιλογή χειρουργικής επέμβασης στο επιπλεγμένο ή ανθεκτικό γαστρικό έλκος: πρώτα η κατάσταση του ασθενούς, μετά ο τύπος Johnson."
 },
 "AP01_TAB_01": {
  "section": "AP01",
  "file": "images/AP01_TAB_01.png",
  "kind": "πίνακας",
  "caption": "Πίνακας 1. Εντόπιση, έκκριση οξέος και επιπλοκές ανά τύπο"
 },
 "AP01_TAB_02": {
  "section": "AP01",
  "file": "images/AP01_TAB_02.png",
  "kind": "πίνακας",
  "caption": "Πίνακας 2. Χειρουργική αντιμετώπιση ανά τύπο"
 },
 "AP01_TAB_03": {
  "section": "AP01",
  "file": "images/AP01_TAB_03.png",
  "kind": "πίνακας",
  "caption": "Πίνακας 3. Αποτελέσματα και χειρισμός"
 },
 "AP02_CHART_01": {
  "section": "AP02",
  "file": "images/AP02_CHART_01.png",
  "kind": "γράφημα",
  "caption": "Γράφημα 1. Ανάγκη χειρουργείου και θνητότητα ανά βαθμίδα Forrest (Laine και Peterson, 1994· οι Ia και Ib δίνονται μαζί)."
 },
 "AP02_DIAG_01": {
  "section": "AP02",
  "file": "images/AP02_DIAG_01.png",
  "kind": "αλγόριθμος",
  "caption": "Αλγόριθμος 1. Από την αναζωογόνηση στην ενδοσκοπική αιμόσταση κατά Forrest και στη διαχείριση της επαναιμορραγίας."
 },
 "AP02_TAB_01": {
  "section": "AP02",
  "file": "images/AP02_TAB_01.png",
  "kind": "πίνακας",
  "caption": "Πίνακας 1. Βαθμίδες Forrest: περιγραφή και κίνδυνος"
 },
 "AP02_TAB_02": {
  "section": "AP02",
  "file": "images/AP02_TAB_02.png",
  "kind": "πίνακας",
  "caption": "Πίνακας 2. Θεραπεία ανά βαθμίδα"
 },
 "AP02_TAB_03": {
  "section": "AP02",
  "file": "images/AP02_TAB_03.png",
  "kind": "πίνακας",
  "caption": "Πίνακας 3. Έκβαση και χειρισμός ανά βαθμίδα"
 },
 "AP03_CHART_01": {
  "section": "AP03",
  "file": "images/AP03_CHART_01.png",
  "kind": "γράφημα",
  "caption": "Γράφημα 1. Επαναιμορραγία και θνητότητα μετά την ενδοσκόπηση ανά βαθμολογία του πλήρους Rockall (Rockall και συν., 1996)."
 },
 "AP03_DIAG_01": {
  "section": "AP03",
  "file": "images/AP03_DIAG_01.png",
  "kind": "αλγόριθμος",
  "caption": "Αλγόριθμος 1. Διαχείριση της οξείας αιμορραγίας ανώτερου πεπτικού με βάση τον κλινικό και τον πλήρη Rockall."
 },
 "AP03_TAB_01": {
  "section": "AP03",
  "file": "images/AP03_TAB_01.png",
  "kind": "πίνακας",
  "caption": "Πίνακας 1. Βαθμολόγηση του δείκτη Rockall"
 },
 "AP03_TAB_02": {
  "section": "AP03",
  "file": "images/AP03_TAB_02.png",
  "kind": "πίνακας",
  "caption": "Πίνακας 2. Κατηγοριοποίηση της συνολικής βαθμολογίας (πλήρης Rockall 0–11)"
 },
 "AP03_TAB_03": {
  "section": "AP03",
  "file": "images/AP03_TAB_03.png",
  "kind": "πίνακας",
  "caption": "Πίνακας 3. Αποτελέσματα ανά βαθμολογία"
 },
 "AP04_CHART_01": {
  "section": "AP04",
  "file": "images/AP04_CHART_01.png",
  "kind": "γράφημα",
  "caption": "Γράφημα 1. Ευαισθησία και ειδικότητα του GBS με όριο &gt; 0: κατώτερη και ανώτερη τιμή του εύρους που δίνουν οι πηγές."
 },
 "AP04_CHART_02": {
  "section": "AP04",
  "file": "images/AP04_CHART_02.png",
  "kind": "γράφημα",
  "caption": "Γράφημα 2. Μέγιστοι βαθμοί κάθε παραμέτρου στο σύνολο των 23: η ουρία και η αιμοσφαιρίνη συγκεντρώνουν τα 12."
 },
 "AP04_DIAG_01": {
  "section": "AP04",
  "file": "images/AP04_DIAG_01.png",
  "kind": "αλγόριθμος",
  "caption": "Αλγόριθμος 1. Διαλογή στο ΤΕΠ με τον GBS: εξωνοσοκομειακή διαχείριση, εισαγωγή με προγραμματισμένη ενδοσκόπηση ή επείγουσα ενδοσκόπηση."
 },
 "AP04_TAB_01": {
  "section": "AP04",
  "file": "images/AP04_TAB_01.png",
  "kind": "πίνακας",
  "caption": "Πίνακας 1. Βαθμολόγηση του δείκτη Glasgow-Blatchford"
 },
 "AP04_TAB_02": {
  "section": "AP04",
  "file": "images/AP04_TAB_02.png",
  "kind": "πίνακας",
  "caption": "Πίνακας 2. Κατηγορίες κινδύνου"
 },
 "AP04_TAB_03": {
  "section": "AP04",
  "file": "images/AP04_TAB_03.png",
  "kind": "πίνακας",
  "caption": "Πίνακας 3. Όρια GBS, ακρίβεια και χειρισμός"
 },
 "AP05_CHART_01": {
  "section": "AP05",
  "file": "images/AP05_CHART_01.png",
  "kind": "γράφημα",
  "caption": "Γράφημα 1. Ενδονοσοκομειακή θνητότητα ανά βαθμολογία AIMS65 (Saltzman και συν., Gastrointest Endosc 2011· τιμές της μελέτης ανάπτυξης, όχι του κειμένου)."
 },
 "AP05_DIAG_01": {
  "section": "AP05",
  "file": "images/AP05_DIAG_01.png",
  "kind": "αλγόριθμος",
  "caption": "Αλγόριθμος 1. Διαχείριση της οξείας αιμορραγίας ανώτερου πεπτικού με βάση τον AIMS65, σε συνδυασμό με τον GBS και τη Forrest."
 },
 "AP05_TAB_01": {
  "section": "AP05",
  "file": "images/AP05_TAB_01.png",
  "kind": "πίνακας",
  "caption": "Πίνακας 1. Βαθμολόγηση του δείκτη AIMS65"
 },
 "AP05_TAB_02": {
  "section": "AP05",
  "file": "images/AP05_TAB_02.png",
  "kind": "πίνακας",
  "caption": "Πίνακας 2. Κατηγορίες κινδύνου"
 },
 "AP05_TAB_03": {
  "section": "AP05",
  "file": "images/AP05_TAB_03.png",
  "kind": "πίνακας",
  "caption": "Πίνακας 3. Πρόγνωση και κρίσιμες παρεμβάσεις"
 },
 "AP06_CHART_01": {
  "section": "AP06",
  "file": "images/AP06_CHART_01.png",
  "kind": "γράφημα",
  "caption": "Γράφημα 1. Θνητότητα ανά βαθμολογία Boey στην προοπτική επικύρωση του δείκτη (Boey J και συν., Ann Surg 1987)."
 },
 "AP06_DIAG_01": {
  "section": "AP06",
  "file": "images/AP06_DIAG_01.png",
  "kind": "αλγόριθμος",
  "caption": "Αλγόριθμος 1. Από τη διάγνωση της διάτρησης στη χειρουργική στρατηγική ανάλογα με τη βαθμολογία Boey."
 },
 "AP06_TAB_01": {
  "section": "AP06",
  "file": "images/AP06_TAB_01.png",
  "kind": "πίνακας",
  "caption": "Πίνακας 1. Βαθμολόγηση του δείκτη Boey"
 },
 "AP06_TAB_02": {
  "section": "AP06",
  "file": "images/AP06_TAB_02.png",
  "kind": "πίνακας",
  "caption": "Πίνακας 2. Κατηγορίες κινδύνου"
 },
 "AP06_TAB_03": {
  "section": "AP06",
  "file": "images/AP06_TAB_03.png",
  "kind": "πίνακας",
  "caption": "Πίνακας 3. Έκβαση και χειρισμός ανά βαθμολογία"
 },
 "AP07_CHART_01": {
  "section": "AP07",
  "file": "images/AP07_CHART_01.png",
  "kind": "γράφημα",
  "caption": "Γράφημα 1. Κατανομή των λεμφαδενικών μεταστάσεων (μεσοθωράκιο έναντι κοιλίας) ανά τύπο Siewert, κατά προσέγγιση, όπως στο κείμενο."
 },
 "AP07_CHART_02": {
  "section": "AP07",
  "file": "images/AP07_CHART_02.png",
  "kind": "γράφημα",
  "caption": "Γράφημα 2. Επιβίωση στο αδενοκαρκίνωμα της GEJ: συνολικά (Siewert 2000) και ανά τύπο (Hasegawa 2010)."
 },
 "AP07_DIAG_01": {
  "section": "AP07",
  "file": "images/AP07_DIAG_01.png",
  "kind": "αλγόριθμος",
  "caption": "Αλγόριθμος 1. Από την ενδοσκοπική και απεικονιστική σταδιοποίηση στον τύπο Siewert και στη θεραπευτική στρατηγική."
 },
 "AP07_TAB_01": {
  "section": "AP07",
  "file": "images/AP07_TAB_01.png",
  "kind": "πίνακας",
  "caption": "Πίνακας 1. Οι τρεις τύποι Siewert"
 },
 "AP07_TAB_02": {
  "section": "AP07",
  "file": "images/AP07_TAB_02.png",
  "kind": "πίνακας",
  "caption": "Πίνακας 2. Κατηγορίες ανά κατεύθυνση θεραπείας"
 },
 "AP07_TAB_03": {
  "section": "AP07",
  "file": "images/AP07_TAB_03.png",
  "kind": "πίνακας",
  "caption": "Πίνακας 3. Αποτελέσματα και χειρισμός"
 },
 "AP08_CHART_01": {
  "section": "AP08",
  "file": "images/AP08_CHART_01.png",
  "kind": "γράφημα",
  "caption": "Γράφημα 1. Ενδεικτική 5ετής επιβίωση ανά στάδιο. Όπου οι πηγές δίνουν εύρος, σχεδιάζεται η μέση τιμή του εύρους (π.χ. IB 44%–66% → 55%, IIIA–IIIC 9%–15% → 12%)."
 },
 "AP08_DIAG_01": {
  "section": "AP08",
  "file": "images/AP08_DIAG_01.png",
  "kind": "αλγόριθμος",
  "caption": "Αλγόριθμος 1. Από τη διάγνωση και την κλινική σταδιοποίηση στην ενδοσκοπική, πολυπαραγοντική ή συστηματική θεραπεία."
 },
 "AP08_TAB_01": {
  "section": "AP08",
  "file": "images/AP08_TAB_01.png",
  "kind": "πίνακας",
  "caption": "Πίνακας 1. Ορισμοί πρωτοπαθούς όγκου (T), λεμφαδένων (N) και μεταστάσεων (M)"
 },
 "AP08_TAB_02": {
  "section": "AP08",
  "file": "images/AP08_TAB_02.png",
  "kind": "πίνακας",
  "caption": "Πίνακας 2. Παθολογοανατομική ομαδοποίηση σταδίων (pTNM, AJCC 8η έκδ.)"
 },
 "AP08_TAB_03": {
  "section": "AP08",
  "file": "images/AP08_TAB_03.png",
  "kind": "πίνακας",
  "caption": "Πίνακας 3. Επιβίωση και στρατηγική ανά στάδιο"
 },
 "AP09_CHART_01": {
  "section": "AP09",
  "file": "images/AP09_CHART_01.png",
  "kind": "γράφημα",
  "caption": "Γράφημα 1. Οι 4 γονιδιωματικοί υπότυποι του γαστρικού καρκίνου κατά TCGA (Άτλας του Γονιδιώματος του Καρκίνου, The Cancer Genome Atlas)· ο εντερικός τύπος εμπλουτίζεται στους CIN (χρωμοσωμική αστάθεια, chromosomal instability) και MSI-high (υψηλή μικροδορυφορική αστάθεια, high microsatellite instability), ο διάχυτος στον γονιδιωματικά σταθερό."
 },
 "AP09_DIAG_01": {
  "section": "AP09",
  "file": "images/AP09_DIAG_01.png",
  "kind": "αλγόριθμος",
  "caption": "Αλγόριθμος 1. Η θεραπευτική διακλάδωση με βάση τον τύπο Laurén και το στάδιο."
 },
 "AP09_TAB_01": {
  "section": "AP09",
  "file": "images/AP09_TAB_01.png",
  "kind": "πίνακας",
  "caption": "Πίνακας 1. Εντερικός, διάχυτος και μεικτός τύπος"
 },
 "AP09_TAB_02": {
  "section": "AP09",
  "file": "images/AP09_TAB_02.png",
  "kind": "πίνακας",
  "caption": "Πίνακας 2. Κατηγορίες και θεραπευτική σημασία"
 },
 "AP09_TAB_03": {
  "section": "AP09",
  "file": "images/AP09_TAB_03.png",
  "kind": "πίνακας",
  "caption": "Πίνακας 3. Κλινικά σενάρια και χειρισμός"
 },
 "AP10_CHART_01": {
  "section": "AP10",
  "file": "images/AP10_CHART_01.png",
  "kind": "γράφημα",
  "caption": "Γράφημα 1. Διαγνωστική ακρίβεια: μακροσκοπική ενδοσκοπική διάκριση, πρώτη σειρά βιοψιών (μέση τιμή του εύρους 49%–56%) και μέθοδος τεταρτημορίων."
 },
 "AP10_DIAG_01": {
  "section": "AP10",
  "file": "images/AP10_DIAG_01.png",
  "kind": "αλγόριθμος",
  "caption": "Αλγόριθμος 1. Από την ενδοσκοπική υποψία στη θεραπεία: εντοπισμένοι (I–II) έναντι διηθητικών (III–IV) τύπων."
 },
 "AP10_TAB_01": {
  "section": "AP10",
  "file": "images/AP10_TAB_01.png",
  "kind": "πίνακας",
  "caption": "Πίνακας 1. Οι τύποι Borrmann: μορφολογία, ιστολογία, απεικόνιση"
 },
 "AP10_TAB_02": {
  "section": "AP10",
  "file": "images/AP10_TAB_02.png",
  "kind": "πίνακας",
  "caption": "Πίνακας 2. Χειρουργική στρατηγική ανά τύπο"
 },
 "AP10_TAB_03": {
  "section": "AP10",
  "file": "images/AP10_TAB_03.png",
  "kind": "πίνακας",
  "caption": "Πίνακας 3. Αποτελέσματα και χειρισμός"
 },
 "AP11_CHART_01": {
  "section": "AP11",
  "file": "images/AP11_CHART_01.png",
  "kind": "γράφημα",
  "caption": "Γράφημα 1. Dutch D1/D2 trial (παρακολούθηση 15 ετών): το όφελος της D2 στην ογκολογική έκβαση και το κόστος της (με σπληνοπαγκρεατεκτομή ρουτίνας) στη νοσηρότητα και θνητότητα."
 },
 "AP11_DIAG_01": {
  "section": "AP11",
  "file": "images/AP11_DIAG_01.png",
  "kind": "αλγόριθμος",
  "caption": "Αλγόριθμος 1. Από την κλινική σταδιοποίηση στο επίπεδο της λεμφαδενεκτομής και στην τυποποιημένη σειρά καθαρισμού των σταθμών (Atlas of Laparoscopic Gastrectomy)."
 },
 "AP11_TAB_01": {
  "section": "AP11",
  "file": "images/AP11_TAB_01.png",
  "kind": "πίνακας",
  "caption": "Πίνακας 1. Οι κύριοι λεμφαδενικοί σταθμοί (JGCA 3η έκδ., 2011)"
 },
 "AP11_TAB_02": {
  "section": "AP11",
  "file": "images/AP11_TAB_02.png",
  "kind": "πίνακας",
  "caption": "Πίνακας 2. Έκταση της λεμφαδενεκτομής ανά είδος γαστρεκτομής και στάδιο"
 },
 "AP11_TAB_03": {
  "section": "AP11",
  "file": "images/AP11_TAB_03.png",
  "kind": "πίνακας",
  "caption": "Πίνακας 3. Οι μεγάλες μελέτες της λεμφαδενεκτομής"
 },
 "AP12_CHART_01": {
  "section": "AP12",
  "file": "images/AP12_CHART_01.png",
  "kind": "γράφημα",
  "caption": "Γράφημα 1. Διαγνωστική ακρίβεια στον πρώιμο γαστρικό καρκίνο. Για την 1η σειρά βιοψιών (49%–56%) και τον EUS miniprobe (71,7%–82%) σχεδιάζεται η μέση τιμή του εύρους."
 },
 "AP12_DIAG_01": {
  "section": "AP12",
  "file": "images/AP12_DIAG_01.png",
  "kind": "αλγόριθμος",
  "caption": "Αλγόριθμος 1. Από την ανίχνευση της επιφανειακής βλάβης στην ενδοσκοπική εκτομή ή στη γαστρεκτομή, και η απόφαση μετά την ιστολογία του παρασκευάσματος."
 },
 "AP12_TAB_01": {
  "section": "AP12",
  "file": "images/AP12_TAB_01.png",
  "kind": "πίνακας",
  "caption": "Πίνακας 1. Οι υπότυποι του τύπου 0"
 },
 "AP12_TAB_02": {
  "section": "AP12",
  "file": "images/AP12_TAB_02.png",
  "kind": "πίνακας",
  "caption": "Πίνακας 2. Αποτελέσματα και χειρισμός"
 },
 "EX01_CHART_01": {
  "section": "EX01",
  "file": "images/EX01_CHART_01.png",
  "kind": "γράφημα",
  "caption": "Γράφημα 1. Λεζάντα με την πηγή των αριθμών."
 },
 "EX01_DIAG_01": {
  "section": "EX01",
  "file": "images/EX01_DIAG_01.png",
  "kind": "αλγόριθμος",
  "caption": "Αλγόριθμος 1. Λεζάντα."
 },
 "EX01_TAB_01": {
  "section": "EX01",
  "file": "images/EX01_TAB_01.png",
  "kind": "πίνακας",
  "caption": "Πίνακας 1. Τίτλος πίνακα"
 }
};
const stomachosPhotoSlots = {
 "AP01_IMG_01": {
  "code": "AP01_IMG_01",
  "section": "AP01",
  "title": "Οι πέντε τύποι γαστρικού έλκους κατά Johnson.",
  "analysis": "Πέντε έγχρωμα σχήματα στομάχου–δωδεκαδακτύλου. Σε καθένα ένας κόκκινος κύκλος δείχνει την ακριβή θέση του έλκους.",
  "panels": [
   {
    "label": "Type I (lesser curve)",
    "html": "Το έλκος βρίσκεται στο μέσο του ελάσσονος τόξου, στη γωνιαία εντομή (incisura angularis), δηλαδή στη μεταβατική ζώνη σώματος–άντρου· δεν υπάρχει βλάβη στον πυλωρό ή στο δωδεκαδάκτυλο."
   },
   {
    "label": "Type II (combined gastric and duodenal)",
    "html": "Δύο σύγχρονα έλκη: ένα στο σώμα ή στο έλασσον τόξο του στομάχου και ένα στον βολβό του δωδεκαδακτύλου (ενεργό ή επουλωμένο με ουλή)."
   },
   {
    "label": "Type III (prepyloric)",
    "html": "Το έλκος βρίσκεται χαμηλά, στην προπυλωρική μοίρα του άντρου, ακριβώς πριν από τον πυλωρικό δακτύλιο."
   },
   {
    "label": "Type IV (juxtaesophageal)",
    "html": "Το έλκος βρίσκεται πολύ ψηλά στο έλασσον τόξο, αμέσως κάτω από τη γαστροοισοφαγική συμβολή (καρδία)· γι’ αυτό η εκτομή του είναι τεχνικά απαιτητική."
   },
   {
    "label": "Type V (drug related)",
    "html": "Το έλκος σχεδιάζεται στο άπω μείζον τόξο ή στο σώμα: τα έλκη από ΜΣΑΦ (μη στεροειδή αντιφλεγμονώδη φάρμακα) μπορούν να εμφανιστούν οπουδήποτε, συχνά προς το μείζον τόξο."
   }
  ],
  "find": "Εικόνα Βιβλίου 1: Cameron JL, Cameron AM. Current Surgical Therapy, 14th Edition (2023) — Κεφάλαιο: «Benign Gastric Ulcer», σελ. 82, FIG. 1 («Types of gastric ulcer», από Matthews JB & Silen W). (Επίσης: Textbook of Surgical Gastroenterology, 2016 — Κεφάλαιο 24: «Surgery for Peptic Ulcer Disease», σελ. 287, Table 2).",
  "keywords": [
   "Types of gastric ulcer",
   "lesser curve",
   "prepyloric",
   "juxtaesophageal",
   "drug related"
  ],
  "sourceHint": "Cameron Current Surgical Therapy 14th, Benign Gastric Ulcer, FIG. 1",
  "file": "images/AP01_IMG_01.jpg",
  "width": 80
 },
 "AP01_IMG_02": {
  "code": "AP01_IMG_02",
  "section": "AP01",
  "title": "Οι τρεις τύποι ανακατασκευής μετά από άπω γαστρεκτομή: Billroth I, Billroth II, Roux-en-Y.",
  "analysis": "Οι τρεις κλασικές μέθοδοι αποκατάστασης της συνέχειας του πεπτικού σωλήνα μετά από άπω γαστρεκτομή ή αντρεκτομή. Πίσω από το κολόβωμα φαίνονται ανατομικά ο χοληδόχος πόρος (πράσινος) και το πάγκρεας.",
  "panels": [
   {
    "label": "A — Billroth I",
    "html": "Γαστροδωδεκαδακτυλοστομία (τελικοτελική ή τελικοπλάγια): το δωδεκαδάκτυλο συνδέεται απευθείας με την πλευρά του μείζονος τόξου του γαστρικού κολοβώματος, ενώ το έλασσον τόξο έχει κλειστεί λοξά με συρραφή. Διατηρείται η φυσιολογική συνέχεια."
   },
   {
    "label": "B — Billroth II",
    "html": "Το δωδεκαδακτυλικό κολόβωμα κλείνει τυφλά και το γαστρικό κολόβωμα συνδέεται πλαγιοπλάγια με έλικα νήστιδας (γαστρονηστιδοστομία). Διακρίνονται η προσαγωγός έλικα (φέρνει χολή και παγκρεατικό υγρό) και η απαγωγός."
   },
   {
    "label": "C — Roux-en-Y",
    "html": "Το γαστρικό κολόβωμα συνδέεται με το περιφερικό άκρο διατμημένης έλικας νήστιδας· το σχήμα σημειώνει μήκος έλικας Roux <b>40–60 cm</b> μέχρι την τελικοπλάγια νηστιδονηστιδοστομία, ώστε να αποτρέπεται η αλκαλική (χολική) παλινδρόμηση."
   }
  ],
  "find": "Εικόνα Βιβλίου 2: Cameron JL, Cameron AM. Current Surgical Therapy, 14th Edition (2023) — Κεφάλαιο: «Benign Gastric Ulcer», σελ. 83, FIG. 2 («Three types of reconstruction after distal gastrectomy»). (Συμπληρωματικά: Harrison’s Gastroenterology and Hepatology, 18th Ed. (2013) — Figure 14-13 «Schematic representation of Billroth I and II procedures», & Sabiston Textbook of Surgery, 21st Ed. (2022) — FIG. 49.17 «Subtotal gastrectomy with a Billroth II anastomosis»).",
  "keywords": [
   "reconstruction after distal gastrectomy",
   "Billroth I",
   "Billroth II",
   "Roux-en-Y"
  ],
  "sourceHint": "Cameron Current Surgical Therapy 14th, Benign Gastric Ulcer, FIG. 2",
  "file": "images/AP01_IMG_02.jpg",
  "width": 80
 },
 "AP01_IMG_03": {
  "code": "AP01_IMG_03",
  "section": "AP01",
  "title": "Επεμβάσεις για γαστρικό έλκος Τύπου IV: Pauchet, Kelling–Madlener, Csendes.",
  "analysis": "Οι τρεις κλασικές λύσεις για τα υψηλά έλκη Τύπου IV, ώστε να αποφευχθεί η ολική γαστρεκτομή.",
  "panels": [
   {
    "label": "A — Επέμβαση Pauchet",
    "html": "Άπω γαστρεκτομή της οποίας η γραμμή εκτομής ανεβαίνει σε <b>γλωσσοειδή</b> επέκταση (tongue-shaped excision) κατά μήκος του ελάσσονος τόξου, ώστε το υψηλό έλκος να αφαιρεθεί σε συνέχεια· ο θόλος και το μείζον τόξο μένουν ανέπαφα."
   },
   {
    "label": "B — Επέμβαση Kelling–Madlener",
    "html": "Τυπική άπω γαστρεκτομή (αντρεκτομή)· το υψηλό έλκος <b>μένει in situ</b>, εκτός του παρασκευάσματος, με <b>υποχρεωτική βιοψία</b> για αποκλεισμό κακοήθειας."
   },
   {
    "label": "C — Επέμβαση Csendes",
    "html": "Δύο διαδοχικά σχήματα: πρώτα η υφολική εκτομή που φτάνει ως την καρδιοοισοφαγική συμβολή και περιλαμβάνει το παρακαρδιακό έλκος· έπειτα η ανακατασκευή με οισοφαγογαστρονηστιδοστομία Roux-en-Y (το μαύρο βέλος δείχνει την εγγύς αναστόμωση κάτω από τον μικρό εναπομείναντα θόλο)."
   },
   {
    "label": "Σημείωση (Textbook of Surgical Gastroenterology, Fig. 5D)",
    "html": "Προστίθεται η τεχνική <b>Schoemaker</b>: γλωσσοειδής εκτομή όπως η Pauchet, αλλά με αναστόμωση τύπου Billroth I προς το μείζον τόξο."
   }
  ],
  "find": "Εικόνα Βιβλίου 3: Cameron JL, Cameron AM. Current Surgical Therapy, 14th Edition (2023) — Κεφάλαιο: «Benign Gastric Ulcer», σελ. 83–84, FIG. 3 («Operations for a type 4 gastric ulcer»). (Επίσης: Textbook of Surgical Gastroenterology, 2016 — Κεφάλαιο 24, σελ. 287–288, Figures 5A to D «Surgical procedures for Type IV gastric ulcer»).",
  "keywords": [
   "Operations for a type 4 gastric ulcer",
   "Pauchet",
   "Kelling-Madlener",
   "Csendes"
  ],
  "sourceHint": "Cameron Current Surgical Therapy 14th, Benign Gastric Ulcer, FIG. 3",
  "file": "images/AP01_IMG_03.jpg",
  "width": 80
 },
 "AP01_IMG_04": {
  "code": "AP01_IMG_04",
  "section": "AP01",
  "title": "Στελεχιαία βαγοτομή και αντρεκτομή με Billroth I (εκλογής για Τύπο III και Τύπο II με υγιές δωδεκαδάκτυλο).",
  "analysis": "Η κλασική αντιοξική επέμβαση για τα έλκη με υπερέκκριση οξέος.",
  "panels": [
   {
    "label": "A",
    "html": "Με διαγράμμιση φαίνεται η εκτομή του άπω 40%–50% του στομάχου, με λοξή επέκταση ψηλότερα στο έλασσον τόξο."
   },
   {
    "label": "B",
    "html": "Διατομή και των δύο στελεχών του πνευμονογαστρικού νεύρου (στελεχιαία βαγοτομή) και γαστροδωδεκαδακτυλοστομία (Billroth I)."
   }
  ],
  "find": "Εικόνα Βιβλίου 3: An Internist’s Illustrated Guide to Gastrointestinal Surgery (2003) — Fig. 2, Fig. 3, Fig. 4, & Harrison’s Gastroenterology and Hepatology (2013) — Figure 14-13 («Billroth I and II»).",
  "keywords": [
   "truncal vagotomy",
   "antrectomy",
   "Billroth I"
  ],
  "sourceHint": "An Internist’s Illustrated Guide to Gastrointestinal Surgery 2003, Fig. 4",
  "file": "images/AP01_IMG_04.jpg",
  "width": 46
 },
 "AP01_IMG_05": {
  "code": "AP01_IMG_05",
  "section": "AP01",
  "title": "Υφολική γαστρεκτομή με Billroth II (προτιμάται στον Τύπο II με ουλώδες δωδεκαδάκτυλο).",
  "analysis": "Ισοπερισταλτική γαστρονηστιδοστομία, χωρίς βαγοτομή (ή με βαγοτομή στον Τύπο II). Η προσαγωγός έλικα είναι <b>βραχεία</b> και βρίσκεται πάνω από τον σύνδεσμο του Treitz, ώστε να αποφεύγεται η αγκύλωση (kinking).",
  "panels": [],
  "find": "Εικόνα Βιβλίου 3: An Internist’s Illustrated Guide to Gastrointestinal Surgery (2003) — Fig. 2, Fig. 3, Fig. 4, & Harrison’s Gastroenterology and Hepatology (2013) — Figure 14-13 («Billroth I and II»).",
  "keywords": [
   "subtotal gastrectomy",
   "Billroth II",
   "afferent limb"
  ],
  "sourceHint": "An Internist’s Illustrated Guide to Gastrointestinal Surgery 2003, Fig. 2",
  "file": "images/AP01_IMG_05.jpg",
  "width": 46
 },
 "AP01_IMG_06": {
  "code": "AP01_IMG_06",
  "section": "AP01",
  "title": "Στελεχιαία βαγοτομή και πυλωροπλαστική Heineke–Mikulicz.",
  "analysis": "Εναλλακτική επιλογή σε «θερμό» (επικίνδυνο) δωδεκαδάκτυλο στον Τύπο II, όπου η εκτομή θα ήταν επισφαλής.",
  "panels": [
   {
    "label": "A",
    "html": "Επιμήκης τομή 5 cm κατά μήκος του πυλωρού."
   },
   {
    "label": "B",
    "html": "Εγκάρσια σύγκλειση της τομής (Heineke–Mikulicz) μαζί με τη στελεχιαία βαγοτομή."
   }
  ],
  "find": "Εικόνα Βιβλίου 3: An Internist’s Illustrated Guide to Gastrointestinal Surgery (2003) — Fig. 2, Fig. 3, Fig. 4, & Harrison’s Gastroenterology and Hepatology (2013) — Figure 14-13 («Billroth I and II»).",
  "keywords": [
   "truncal vagotomy",
   "pyloroplasty",
   "Heineke-Mikulicz"
  ],
  "sourceHint": "An Internist’s Illustrated Guide to Gastrointestinal Surgery 2003, Fig. 3",
  "file": "images/AP01_IMG_06.jpg",
  "width": 46
 },
 "AP01_IMG_07": {
  "code": "AP01_IMG_07",
  "section": "AP01",
  "title": "Παραλλαγές της τεχνικής Billroth I (A–F).",
  "analysis": "Όλες οι τεχνικές παραλλαγές της γαστροδωδεκαδακτυλικής αναστόμωσης, που εφαρμόζονται στον Τύπο I και στον Τύπο IV (κατά Schoemaker).",
  "panels": [
   {
    "label": "A — κλασική Billroth I",
    "html": "Μερική σύγκλειση του ελάσσονος τόξου και τελικοτελική αναστόμωση στο κατώτερο (μείζον) χείλος."
   },
   {
    "label": "B — Kocher",
    "html": "Πλήρης σύγκλειση του κολοβώματος και τελικοπλάγια αναστόμωση του δωδεκαδακτύλου στο οπίσθιο τοίχωμα."
   },
   {
    "label": "C — Schoemaker",
    "html": "Το έλασσον τόξο συρράπτεται προοδευτικά ώσπου το άνοιγμα να φτάσει τη διάμετρο του δωδεκαδακτύλου — κλασική τεχνική για υψηλά έλκη."
   },
   {
    "label": "D — von Haberer–Finney",
    "html": "Πλαγιοτελική αναστόμωση όλου του ανοιχτού άκρου του στομάχου στο δωδεκαδάκτυλο."
   },
   {
    "label": "E — Horsley",
    "html": "Αναστόμωση στο έλασσον τόξο, με σύγκλειση του μείζονος τόξου."
   },
   {
    "label": "F — von Haberer",
    "html": "Πτύχωση (puckering) του στομάχου ώστε να ταιριάξει στη διάμετρο του δωδεκαδακτύλου."
   }
  ],
  "find": "Εικόνα Βιβλίου 4: Alexander’s Care of the Patient in Surgery, 17th Edition (2023), Part 1 — FIG. 11.16 (A–F) («Modifications of the Billroth I technique»).",
  "keywords": [
   "Modifications of the Billroth I technique",
   "Schoemaker",
   "von Haberer",
   "Horsley"
  ],
  "sourceHint": "Alexander’s Care of the Patient in Surgery 17th, FIG. 11.16",
  "file": "images/AP01_IMG_07.jpg",
  "width": 80
 },
 "AP01_IMG_08": {
  "code": "AP01_IMG_08",
  "section": "AP01",
  "title": "Γιγάντιο προπυλωρικό έλκος (Johnson Τύπου III) με συνοδό οισοφαγίτιδα (ενδοσκόπηση).",
  "analysis": "Ενδοσκοπικές όψεις επιπλεγμένου προπυλωρικού έλκους και των συνεπειών της προπυλωρικής στάσης.",
  "panels": [
   {
    "label": "a–d",
    "html": "Στην (a) παραμορφωμένος πυλωρός (μαύρο βέλος) και ευμέγεθες προπυλωρικό έλκος, καλυμμένο με αλλοιωμένο αίμα και θρόμβο (λευκό διακεκομμένο βέλος). Στις (b–d), μετά τον ενδοσκοπικό καθαρισμό, φαίνεται από κοντά ο βαθύς κρατήρας με οιδηματώδη, υπεραιμικά χείλη."
   },
   {
    "label": "e–h",
    "html": "Συνοδός βαριά οισοφαγίτιδα παλινδρόμησης στον ίδιο ασθενή: παχιά εξιδρώματα σε όλο τον οισοφάγο (e–g), που σχηματίζουν ψευδομεμβράνη στον ανώτερο οισοφάγο (h), λόγω της προπυλωρικής στάσης."
   }
  ],
  "find": "Εικόνα Βιβλίου 4: Atlas of Diagnostic Endoscopy, 3rd Edition (2020) — Figure 5.36 (a–h) & Figure 5.37 (a–f).",
  "keywords": [
   "prepyloric ulcer",
   "reflux esophagitis",
   "pseudomembrane"
  ],
  "sourceHint": "Atlas of Diagnostic Endoscopy 3rd, Figure 5.36",
  "file": "images/AP01_IMG_08.jpg",
  "width": 80
 },
 "AP01_IMG_09": {
  "code": "AP01_IMG_09",
  "section": "AP01",
  "title": "Στένωση του στομάχου «δίκην κλεψύδρας» από πολλαπλά έλκη (ενδοσκόπηση).",
  "analysis": "Ουλώδης ρίκνωση του σώματος του στομάχου (hour-glass contracture) από χρόνια έλκη και η εικόνα μετά τη θεραπεία.",
  "panels": [
   {
    "label": "a–c",
    "html": "Στην (a) πολλαπλά έλκη με έντονη ουλοποίηση (μαύρα βέλη) προκαλούν κυκλοτερή στένωση στο σώμα· στην (b) τα έλκη φαίνονται καθαρότερα σε αναστροφή (retroflexion)· στην (c) το άντρο είναι σχετικά υγιές."
   },
   {
    "label": "d–f",
    "html": "Επούλωση των ελκών μετά από 8 εβδομάδες PPI (αναστολείς της αντλίας πρωτονίων, proton pump inhibitors), με παραμένουσα ουλώδη ρικνωτική βλάβη (διακεκομμένο βέλος) και υπερτροφία του βλεννογόνου λόγω απόφραξης και υπεροξύτητας."
   }
  ],
  "find": "Εικόνα Βιβλίου 4: Atlas of Diagnostic Endoscopy, 3rd Edition (2020) — Figure 5.36 (a–h) & Figure 5.37 (a–f).",
  "keywords": [
   "hour-glass contracture",
   "gastric ulcer scarring",
   "retroflexion"
  ],
  "sourceHint": "Atlas of Diagnostic Endoscopy 3rd, Figure 5.37",
  "file": "images/AP01_IMG_09.jpg",
  "width": 80
 },
 "AP02_IMG_01": {
  "code": "AP02_IMG_01",
  "section": "AP02",
  "title": "Η ταξινόμηση Forrest σε ενδοσκοπικό πλέγμα αναφοράς (Ia–III).",
  "analysis": "Κλασικό ενδοσκοπικό πλέγμα 2 × 3 που δείχνει ταυτόχρονα και τις έξι βαθμίδες (συνοδεύει τον Table 6.6).",
  "panels": [
   {
    "label": "Ia — spurting bleed",
    "html": "Βαθύς, ωοειδής κρατήρας με οιδηματώδη, ομαλά χείλη. Από το κατώτερο τμήμα της βάσης εκτινάσσεται διαγώνια προς τα πάνω-δεξιά λεπτό, ζωηρό κόκκινο ρεύμα αρτηριακού αίματος (πίδακας): ρήξη αρτηριδίου υψηλής πίεσης."
   },
   {
    "label": "Ib — oozing bleed",
    "html": "Το πάνω-αριστερό τμήμα καλύπτεται από νωπό κόκκινο αίμα που αναβλύζει διάχυτα, χωρίς παλμικό πίδακα, από ακανόνιστη κιτρινωπή-ερυθρή ελκωτική επιφάνεια κάτω δεξιά· τα όρια του κρατήρα θολώνουν."
   },
   {
    "label": "IIa — non-bleeding visible vessel",
    "html": "Επιμήκης, καλά περιγεγραμμένος κρατήρας με καθαρή λευκογκρίζα βάση ινικής. Πάνω δεξιά προβάλλει στρογγυλό, επηρμένο, σκούρο φαιοερυθρό οζίδιο (το διαβρωμένο αγγείο/ψευδοανεύρυσμα), χωρίς ενεργό ροή."
   },
   {
    "label": "IIb — adherent clot",
    "html": "Ευμεγέθης, σκούρος κοκκινόμαυρος, γυαλιστερός θρόμβος καλύπτει σχεδόν όλο το έλκος· γύρω του υπεραιμικές, οιδηματώδεις πτυχές τον εγκλωβίζουν."
   },
   {
    "label": "IIc — flat spot",
    "html": "Μικρός, στρογγυλός κρατήρας με καθαρή λευκοκίτρινη βάση και μία μικρή, επίπεδη, στικτή μελαγχρωματική κηλίδα αιματίνης στο κέντρο, χωρίς αγγειακή προεξοχή· στο βάθος κάτω αριστερά ο σκοτεινός αυλός."
   },
   {
    "label": "III — clean base ulcer",
    "html": "Ωοειδής κρατήρας με ομοιόμορφη, λεία, λευκοκίτρινη ινώδη βάση και ελαφρώς υπεραιμικά χείλη· καθόλου αίμα, θρόμβος, αγγείο ή κηλίδα."
   }
  ],
  "find": "Εικόνα Βιβλίου 1: Stuart Bloom, George Webster, Daniel Marks (eds). Oxford Handbook of Gastroenterology and Hepatology (2022) — Κεφάλαιο 6, Plate 16 («Forrest classification», συνοδεύει το Table 6.6).",
  "keywords": [
   "Forrest classification",
   "spurting",
   "oozing",
   "visible vessel",
   "adherent clot",
   "clean base"
  ],
  "sourceHint": "Oxford Handbook of Gastroenterology and Hepatology 2022, Plate 16",
  "file": "images/AP02_IMG_01.jpg",
  "width": 80
 },
 "AP02_IMG_02": {
  "code": "AP02_IMG_02",
  "section": "AP02",
  "title": "Forrest Ia σε έλκος του βολβού (D1): αιμόσταση με αδρεναλίνη και εικόνα στις 48 ώρες.",
  "analysis": "Ενεργός αρτηριακή αιμορραγία, η αντιμετώπισή της και η μετάπτωση σε χαμηλότερη βαθμίδα.",
  "panels": [
   {
    "label": "a",
    "html": "Από τη βάση έλκους στην 1η μοίρα του δωδεκαδακτύλου (κάτω αριστερά, μαύρο βέλος) εκτινάσσεται διαγώνια ισχυρός αρτηριακός πίδακας που διασχίζει τον αυλό· γύρω νωπό αίμα."
   },
   {
    "label": "b",
    "html": "Αμέσως μετά την υποβλεννογόνια έγχυση αδρεναλίνης σε φυσιολογικό ορό γύρω από τη βάση (μαύρο βέλος), η εκτόξευση έχει σταματήσει· ο βλεννογόνος είναι ωχρός και οιδηματώδης από τον τοπικό επιπωματισμό (tamponade)."
   },
   {
    "label": "c",
    "html": "Στον επανέλεγχο στις 48 ώρες ο βλεννογόνος είναι καθαρός (κιτρινωπό χολικό υγρό πάνω δεξιά) και στη βάση φαίνεται πλέον το μη αιμορραγούν ορατό αγγείο (μαύρο βέλος): <b>μετάπτωση σε Forrest IIa</b>."
   }
  ],
  "find": "Εικόνα Βιβλίου 2: Atlas of Diagnostic Endoscopy, 3rd Edition (2020) — Κεφάλαιο 6, Figure 6.20 (a–c) & Figure 6.21 (a–d) (Ενεργός Αιμορραγία Forrest Ia/Ib & Ενδοσκοπική Αιμόσταση).",
  "keywords": [
   "spurting duodenal ulcer",
   "adrenaline injection",
   "visible vessel 48 hours"
  ],
  "sourceHint": "Atlas of Diagnostic Endoscopy 3rd, Figure 6.20",
  "file": "images/AP02_IMG_02.jpg",
  "width": 80
 },
 "AP02_IMG_03": {
  "code": "AP02_IMG_03",
  "section": "AP02",
  "title": "Forrest Ib (oozing) σε έλκος του βολβού (D1): αιμόσταση με έγχυση αδρεναλίνης.",
  "analysis": "Διάχυτη ενεργός αιμορραγία και ο έλεγχός της με ενδοσκοπική έγχυση.",
  "panels": [
   {
    "label": "a",
    "html": "Στο πάνω τμήμα του αυλού έλκος με σκούρο κόκκινο κεντρικό στίγμα και συνεχή, διάχυτη ροή αίματος που καλύπτει τα χείλη και λιμνάζει στο βάθος."
   },
   {
    "label": "b",
    "html": "Ο μπλε καθετήρας του εγχυτήρα προβάλλει από κάτω (θέση «6 ώρα») και εγχέει αδρεναλίνη 1:10.000 γύρω από το σημείο που αιμορραγεί → ορατή έπαρση του υποβλεννογόνιου ιστού."
   },
   {
    "label": "c, d",
    "html": "Μετά την έγχυση η αιμορραγία έχει ελεγχθεί· το τοίχωμα είναι ελαφρώς οιδηματώδες και ωχρό και στη βάση μένει σταθεροποιημένος, μη αιμορραγών σκούρος θρόμβος."
   }
  ],
  "find": "Εικόνα Βιβλίου 2: Atlas of Diagnostic Endoscopy, 3rd Edition (2020) — Κεφάλαιο 6, Figure 6.20 (a–c) & Figure 6.21 (a–d) (Ενεργός Αιμορραγία Forrest Ia/Ib & Ενδοσκοπική Αιμόσταση).",
  "keywords": [
   "oozing duodenal ulcer",
   "injection therapy",
   "epinephrine 1:10000"
  ],
  "sourceHint": "Atlas of Diagnostic Endoscopy 3rd, Figure 6.21",
  "file": "images/AP02_IMG_03.jpg",
  "width": 80
 },
 "AP02_IMG_04": {
  "code": "AP02_IMG_04",
  "section": "AP02",
  "title": "Forrest IIa: ορατό αγγείο σε βάση έλκους.",
  "analysis": "Το μαύρο βέλος δείχνει σαφώς επηρμένο, λευκοϊώδες αγγειακό οζίδιο (sentinel clot) που προβάλλει από οιδηματώδη βάση έλκους.",
  "panels": [],
  "find": "Εικόνα Βιβλίου 3: Atlas of Diagnostic Endoscopy, 3rd Edition (2020) — Κεφάλαιο 6, Figures 6.22, 6.24 (a, b), 6.28 (a, b), 6.29 (a, b) & 6.30 (a–d) (Φάσμα Forrest IIa → IIb → IIc).",
  "keywords": [
   "visible vessel",
   "sentinel clot"
  ],
  "sourceHint": "Atlas of Diagnostic Endoscopy 3rd, Figure 6.22",
  "file": "images/AP02_IMG_04.jpg",
  "width": 46
 },
 "AP02_IMG_05": {
  "code": "AP02_IMG_05",
  "section": "AP02",
  "title": "Forrest IIa: προέχον αγγείο στο χείλος καθαρής βάσης.",
  "analysis": "Το λευκό βέλος δείχνει διακριτό, σκούρο προέχον αγγείο στο χείλος μιας κατά τα άλλα καθαρής, λευκωπής βάσης έλκους (a, b).",
  "panels": [],
  "find": "Εικόνα Βιβλίου 3: Atlas of Diagnostic Endoscopy, 3rd Edition (2020) — Κεφάλαιο 6, Figures 6.22, 6.24 (a, b), 6.28 (a, b), 6.29 (a, b) & 6.30 (a–d) (Φάσμα Forrest IIa → IIb → IIc).",
  "keywords": [
   "visible vessel",
   "ulcer margin"
  ],
  "sourceHint": "Atlas of Diagnostic Endoscopy 3rd, Figure 6.24",
  "file": "images/AP02_IMG_05.jpg",
  "width": 46
 },
 "AP02_IMG_06": {
  "code": "AP02_IMG_06",
  "section": "AP02",
  "title": "Forrest IIb: προσκολλημένος θρόμβος στον βολβό.",
  "analysis": "Πρόσφατος θρόμβος που καλύπτει πλήρως το έλκος.",
  "panels": [
   {
    "label": "a",
    "html": "Ευμεγέθης, σφαιρικός, σκούρος κόκκινος θρόμβος που καταλαμβάνει όλο τον βολβό και καλύπτει πλήρως το έλκος."
   },
   {
    "label": "b",
    "html": "Από άλλη γωνία ο θρόμβος φαίνεται ελαφρώς πεπλατυσμένος και προσκολλημένος στο πρόσθιο τοίχωμα."
   }
  ],
  "find": "Εικόνα Βιβλίου 3: Atlas of Diagnostic Endoscopy, 3rd Edition (2020) — Κεφάλαιο 6, Figures 6.22, 6.24 (a, b), 6.28 (a, b), 6.29 (a, b) & 6.30 (a–d) (Φάσμα Forrest IIa → IIb → IIc).",
  "keywords": [
   "adherent clot",
   "duodenal bulb"
  ],
  "sourceHint": "Atlas of Diagnostic Endoscopy 3rd, Figure 6.28",
  "file": "images/AP02_IMG_06.jpg",
  "width": 46
 },
 "AP02_IMG_07": {
  "code": "AP02_IMG_07",
  "section": "AP02",
  "title": "Φυσική εξέλιξη από Forrest IIb σε IIc.",
  "analysis": "Η λύση του θρόμβου σε διάστημα 8 ημερών.",
  "panels": [
   {
    "label": "a",
    "html": "Παχύς, ακανόνιστος, σκούρος, σχεδόν μαύρος θρόμβος καλύπτει μερικώς βαθύ, κιτρινωπό έλκος."
   },
   {
    "label": "b",
    "html": "Οκτώ ημέρες αργότερα ο θρόμβος έχει απορροφηθεί/αποπέσει και αποκαλύπτεται καθαρή ινώδης βάση με μικρή, περιγεγραμμένη επίπεδη ερυθρή κηλίδα κάτω δεξιά (Forrest IIc)."
   }
  ],
  "find": "Εικόνα Βιβλίου 3: Atlas of Diagnostic Endoscopy, 3rd Edition (2020) — Κεφάλαιο 6, Figures 6.22, 6.24 (a, b), 6.28 (a, b), 6.29 (a, b) & 6.30 (a–d) (Φάσμα Forrest IIa → IIb → IIc).",
  "keywords": [
   "clot resolution",
   "flat spot"
  ],
  "sourceHint": "Atlas of Diagnostic Endoscopy 3rd, Figure 6.29",
  "file": "images/AP02_IMG_07.jpg",
  "width": 46
 },
 "AP02_IMG_08": {
  "code": "AP02_IMG_08",
  "section": "AP02",
  "title": "Forrest IIc: επίπεδη κηλίδα σε γιγάντιο δωδεκαδακτυλικό έλκος.",
  "analysis": "Εξέλιξη χαμηλού κινδύνου μέσα σε 24 ώρες.",
  "panels": [
   {
    "label": "a, b",
    "html": "Γιγάντιο έλκος του δωδεκαδακτύλου με μεγάλη λευκοκίτρινη βάση· στο κέντρο επίπεδη, στρογγυλή, σκούρα κόκκινη κηλίδα (μαύρο βέλος)."
   },
   {
    "label": "c, d",
    "html": "Είκοσι τέσσερις ώρες αργότερα η κηλίδα έχει επιπεδωθεί και αποχρωματιστεί περισσότερο: επιβεβαιώνεται επούλωση χαμηλού κινδύνου."
   }
  ],
  "find": "Εικόνα Βιβλίου 3: Atlas of Diagnostic Endoscopy, 3rd Edition (2020) — Κεφάλαιο 6, Figures 6.22, 6.24 (a, b), 6.28 (a, b), 6.29 (a, b) & 6.30 (a–d) (Φάσμα Forrest IIa → IIb → IIc).",
  "keywords": [
   "flat pigmented spot",
   "giant duodenal ulcer"
  ],
  "sourceHint": "Atlas of Diagnostic Endoscopy 3rd, Figure 6.30",
  "file": "images/AP02_IMG_08.jpg",
  "width": 46
 },
 "AP02_IMG_09": {
  "code": "AP02_IMG_09",
  "section": "AP02",
  "title": "Μείζονα στίγματα πρόσφατης αιμορραγίας και ενδοσκοπική θεραπεία με clips.",
  "analysis": "Από την ενεργό αιμορραγία στη μηχανική αιμόσταση.",
  "panels": [
   {
    "label": "A",
    "html": "Ενεργός αρτηριακός πίδακας (Forrest Ia) από γαστρικό έλκος· αιμοστατικό clip πλησιάζει το αγγείο για μηχανική σύγκλειση."
   },
   {
    "label": "B",
    "html": "«Ορατό αγγείο» (Forrest IIa, βέλος) σε προπυλωρικό έλκος· παθολογοανατομικά αντιστοιχεί σε ψευδοανεύρυσμα του τροφοδοτικού αγγείου."
   },
   {
    "label": "C",
    "html": "Πλήρης μηχανική αιμόσταση μετά την τοποθέτηση πολλαπλών μεταλλικών clips πάνω στο αγγείο."
   }
  ],
  "find": "Εικόνα Βιβλίου 4: Davidson’s Principles and Practice of Medicine (2014) — Κεφάλαιο 22, σελ. 855, Fig. 22.19 (A–C) («Major stigmata of recent haemorrhage and endoscopic treatment»). (Συμπληρωματικά: Gastroenterological Endoscopy, 2010 — Κεφάλαιο 25, Fig. 25.8 a–c «A gastric ulcer with a nonbleeding visible vessel before and after hemoclipping»).",
  "keywords": [
   "Major stigmata of recent haemorrhage",
   "endoscopic clips",
   "visible vessel"
  ],
  "sourceHint": "Davidson’s Principles and Practice of Medicine 2014, Fig. 22.19",
  "file": "images/AP02_IMG_09.jpg",
  "width": 80
 },
 "AP03_IMG_01": {
  "code": "AP03_IMG_01",
  "section": "AP03",
  "title": "Παθοφυσιολογικός μηχανισμός της οξείας μαζικής γαστρεντερικής αιμορραγίας.",
  "analysis": "Έγχρωμο αλγοριθμικό διάγραμμα της αλυσιδωτής παθοφυσιολογικής αντίδρασης που εξηγεί τη βαρύτητα της παραμέτρου «καταπληξία» και των συννοσηροτήτων στον δείκτη Rockall.",
  "panels": [
   {
    "label": "Κορυφή (πράσινα πλαίσια)",
    "html": "Ξεκινά από το πλαίσιο «Acute, massive GI (γαστρεντερικός, gastrointestinal) bleeding» (απώλεια 1.000 mL ή 20%–25% του όγκου αίματος σε λίγες ώρες). Αριστερά οι πηγές ανώτερου (οισοφαγικοί κιρσοί, αιμορραγούν έλκος, ρήξη Mallory–Weiss) και κατώτερου πεπτικού· δεξιά η συσσώρευση αίματος στον αυλό → αυξημένος περισταλτισμός/διάρροια, πέψη των πρωτεϊνών του αίματος και αύξηση της ουρίας (BUN [άζωτο ουρίας αίματος, blood urea nitrogen])."
   },
   {
    "label": "Κεντρικός άξονας (μπλε πλαίσια)",
    "html": "Η μείωση του όγκου αίματος οδηγεί σε ↓ καρδιακή παροχή με τα δύο κλινικά όρια του Rockall: ↓ ΣΑΠ (συστολική αρτηριακή πίεση · &lt; 100 mmHg) και ↑ σφύξεις (&gt; 100/min). Ακολουθεί αντιρροπιστική περιφερική αγγειοσύσπαση και, αν η απώλεια συνεχιστεί, ανεπάρκεια της αντιρρόπησης."
   },
   {
    "label": "Περιφερικές επιπτώσεις (κίτρινα πλαίσια)",
    "html": "↓ αιμάτωση δέρματος (ωχρότητα) · νεφρών (ολιγουρία/ανουρία, σωληναριακή νέκρωση, νεφρική ανεπάρκεια) · σπλάχνων (μεσεντέρια ανεπάρκεια, έμφρακτο εντέρου, ηπατική νέκρωση) · εγκεφάλου (άγχος, σύγχυση, λήθαργος, κώμα) · στεφανιαίων (στηθάγχη, έμφραγμα, πνευμονικό οίδημα, καρδιακή ανεπάρκεια, δυσρυθμίες)."
   },
   {
    "label": "Τελική κατάληξη (ροζ και κίτρινο πλαίσιο)",
    "html": "Η νεφρική και ιστική υποάρδευση οδηγεί σε μεταβολική/γαλακτική οξέωση, ανοξία και θάνατο."
   }
  ],
  "find": "Εικόνα Βιβλίου 1: Huether SE, McCance KL. Understanding Pathophysiology, 5th Edition (2012), Part 2 — Κεφάλαιο 34, Figure 34-1 (Παθοφυσιολογικός μηχανισμός οξείας μαζικής γαστρεντερικής αιμορραγίας).",
  "keywords": [
   "acute massive GI bleeding",
   "blood volume depletion",
   "compensatory failure"
  ],
  "sourceHint": "Huether & McCance, Understanding Pathophysiology 5th, Figure 34-1",
  "file": "images/AP03_IMG_01.jpg",
  "width": 80
 },
 "AP03_IMG_02": {
  "code": "AP03_IMG_02",
  "section": "AP03",
  "title": "Αίτια της οξείας αιμορραγίας ανώτερου πεπτικού.",
  "analysis": "Έγχρωμο ανατομικό σχήμα (οισοφάγος, στόμαχος, δωδεκαδάκτυλο, αορτικό μόσχευμα πίσω από το δωδεκαδάκτυλο) με τα αίτια της UGIB (αιμορραγία ανώτερου πεπτικού, upper gastrointestinal bleeding), που αντιστοιχούν στη μεταβλητή «Διάγνωση» του Rockall, και 8 κίτρινα πλαίσια συχνότητας.",
  "panels": [
   {
    "label": "Αριστερή στήλη",
    "html": "Οισοφαγίτιδα (10%, συνήθως με διαφραγματοκήλη) · πεπτικό έλκος (35%–50%, από ΜΣΑΦ [μη στεροειδή αντιφλεγμονώδη φάρμακα] και H. pylori [ελικοβακτηρίδιο του πυλωρού, Helicobacter pylori]· δύο στρογγυλοί κρατήρες στο δωδεκαδάκτυλο) · αγγειακές δυσπλασίες (5%, κυανοί αστερίσκοι στον στόμαχο και στο D2/D3) · αορτοδωδεκαδακτυλικό συρίγγιο (0,2%, από αορτικό μόσχευμα)."
   },
   {
    "label": "Δεξιά στήλη",
    "html": "Κιρσοί (2%–9%, από ηπατική νόσο ή θρόμβωση της πυλαίας· φλεβικές σπείρες στον άπω οισοφάγο) · ρήξη Mallory–Weiss (5%, από έντονο έμετο· γραμμοειδής ρήξη στη GEJ [γαστροοισοφαγική συμβολή, gastroesophageal junction] — <b>0 βαθμοί</b> διάγνωσης) · καρκίνος στομάχου ή οισοφάγου (2%, εξελκωμένη μάζα στο σώμα του στομάχου — <b>2 βαθμοί</b> διάγνωσης) · γαστρικές διαβρώσεις (10%–20%, από ΜΣΑΦ και αλκοόλ)."
   }
  ],
  "find": "Εικόνα Βιβλίου 2: Davidson’s Principles and Practice of Medicine (2014), Part 2A — Κεφάλαιο 22, Figure 22.18 («Causes of acute upper gastrointestinal haemorrhage»).",
  "keywords": [
   "causes of acute upper gastrointestinal haemorrhage",
   "Mallory-Weiss",
   "varices"
  ],
  "sourceHint": "Davidson’s Principles and Practice of Medicine 2014, Figure 22.18",
  "file": "images/AP03_IMG_02.jpg",
  "width": 80
 },
 "AP03_IMG_03": {
  "code": "AP03_IMG_03",
  "section": "AP03",
  "title": "Κλίμακες κινδύνου στην αιμορραγία από πεπτικό έλκος: Rockall και AIMS65 (δείκτης AIMS65, Albumin, INR, Mental status, Systolic BP, age ≥ 65).",
  "analysis": "Ενιαίος πίνακας με τις κλίμακες Rockall (επάνω) και AIMS65 (κάτω).",
  "panels": [
   {
    "label": "Rockall (άνω τμήμα)",
    "html": "Οι 5 μεταβλητές (ηλικία, καταπληξία, συννοσηρότητα, διάγνωση, μείζονα στίγματα) σε 4 στήλες βαθμών (0, 1, 2, 3)· στη βάση η κατηγοριοποίηση: χαμηλός κίνδυνος ≤ 3, μέτριος 4–7, υψηλός ≥ 8."
   },
   {
    "label": "Παρατήρηση",
    "html": "Στο τμήμα του AIMS65, η γραμμή της λευκωματίνης ορού έχει εκ παραδρομής τις τιμές ηλικίας (&lt; 60 / 60–79) του πρωτοτύπου· σωστό όριο: λευκωματίνη &lt; 3,0 g/dL. Το τμήμα του Rockall είναι ακριβές."
   }
  ],
  "find": "Εικόνα Βιβλίου 3: Textbook of Surgical Gastroenterology (2016), Part 1 — Table 4 («Risk scores used for classification of patients with bleeding peptic ulcer»).",
  "keywords": [
   "risk scores",
   "bleeding peptic ulcer",
   "Rockall",
   "AIMS65"
  ],
  "sourceHint": "Textbook of Surgical Gastroenterology 2016, Table 4",
  "file": "images/AP03_IMG_03.jpg",
  "width": 90
 },
 "AP03_IMG_04": {
  "code": "AP03_IMG_04",
  "section": "AP03",
  "title": "Αιμορραγούν έλκος δωδεκαδακτύλου στην ενδοσκόπηση.",
  "analysis": "Άφθονο, ζωηρό ερυθρό αίμα ρέει στο δεξιό-κάτω τεταρτημόριο του αυλού. Στο κέντρο–δεξιά φαίνεται βαθύς, ακανόνιστος κρατήρας έλκους με οιδηματώδη χείλη και ορατό αγγείο/θρόμβο στη βάση του — εύρημα που προσθέτει <b>+2 βαθμούς</b> στα στίγματα του Rockall. Στο άνω μισό διακρίνεται μεταλλικό ενδοσκοπικό εργαλείο που πλησιάζει για αιμόσταση.",
  "panels": [],
  "find": "Εικόνα Βιβλίου 4: Cameron JL, Cameron AM. Current Surgical Therapy, 14th Edition (2023), Part 1 — FIG. 6 («Bleeding duodenal ulcer», Courtesy Dr. Gregory Ginsberg).",
  "keywords": [
   "bleeding duodenal ulcer",
   "Ginsberg"
  ],
  "sourceHint": "Cameron Current Surgical Therapy 14th, FIG. 6",
  "file": "images/AP03_IMG_04.jpg",
  "width": 60
 },
 "AP03_IMG_05": {
  "code": "AP03_IMG_05",
  "section": "AP03",
  "title": "Διαστρωμάτωση κινδύνου στην αιμορραγία ανώτερου πεπτικού (πλαίσιο).",
  "analysis": "Συνοψίζει πρακτικά τις κατηγορίες βαθμολόγησης του Glasgow-Blatchford και του Rockall και τα ποσοστά θνητότητας αναφοράς του Rockall: <b>0–1 βαθμοί = 0%</b>, <b>5 βαθμοί = 10%</b>, <b>8+ βαθμοί = 40%</b>.",
  "panels": [],
  "find": "Εικόνα Βιβλίου 4 (συνέχεια): Cameron JL, Cameron AM. Current Surgical Therapy, 14th Edition (2023), Part 1 — BOX 2 («Risk Stratification for Upper Gastrointestinal Bleeding»), καθώς και TABLE 4 (σελ. 84).",
  "keywords": [
   "risk stratification",
   "upper gastrointestinal bleeding",
   "Glasgow-Blatchford"
  ],
  "sourceHint": "Cameron Current Surgical Therapy 14th, BOX 2",
  "file": "images/AP03_IMG_05.jpg",
  "width": 60
 },
 "AP03_IMG_06": {
  "code": "AP03_IMG_06",
  "section": "AP03",
  "title": "Αιμόσταση αιμορραγούντος γαστρικού έλκους με διπολικό καθετήρα (GOLD probe).",
  "analysis": "Ενδοσκοπική θεραπεία σε αιμορραγούν γαστρικό έλκος υψηλού κινδύνου (<b>+2 βαθμοί</b> στα μείζονα στίγματα του Rockall).",
  "panels": [
   {
    "label": "Κάτω αριστερά",
    "html": "Ο λευκός-μεταλλικός καθετήρας θερμοπηξίας (διπολικός καθετήρας επαφής) μπαίνει στον αυλό και το άκρο του ακουμπά στο σημείο που αιμορραγεί, πάνω σε γαστρική πτυχή."
   },
   {
    "label": "Δεξιά και άνω",
    "html": "Σκούρο αλλοιωμένο αίμα και αιματίνη πάνω στον βλεννογόνο: συνύπαρξη αίματος στον ανώτερο πεπτικό και ενεργού ενδοσκοπικής αιμόστασης."
   }
  ],
  "find": "Εικόνα Βιβλίου 5: RCSI Handbook of Clinical Medicine, V1, 2nd Edition (2020), Part 1 — FIGURE 7 («GOLD probe used to achieve haemostasis from a bleeding peptic ulcer in the stomach»).",
  "keywords": [
   "GOLD probe",
   "haemostasis",
   "bleeding peptic ulcer"
  ],
  "sourceHint": "RCSI Handbook of Clinical Medicine 2nd, FIGURE 7",
  "file": "images/AP03_IMG_06.jpg",
  "width": 60
 },
 "AP04_IMG_01": {
  "code": "AP04_IMG_01",
  "section": "AP04",
  "title": "Αιμορραγούν έλκος δωδεκαδακτύλου στην ενδοσκόπηση.",
  "analysis": "Το τελικό ενδοσκοπικό εύρημα ενός ασθενούς υψηλού κινδύνου στη διαλογή με τον GBS (δείκτης Glasgow-Blatchford, Glasgow-Blatchford score).",
  "panels": [
   {
    "label": "Ενδοσκοπική εικόνα",
    "html": "Δεξιά και κάτω άφθονη ροή ζωηρού, νωπού κόκκινου αίματος πάνω στον βλεννογόνο του δωδεκαδακτύλου. Στο κέντρο-δεξιά βαθύς, ακανόνιστος κρατήρας έλκους στο εγγύς δωδεκαδάκτυλο, με επηρμένα, οιδηματώδη χείλη και ορατό αγγείο/θρόμβο στη βάση. Εγκάρσια στο πάνω μισό του αυλού περνούν τα δύο λεπτά μεταλλικά σύρματα ενδοσκοπικού εργαλείου που πλησιάζει για αιμόσταση."
   }
  ],
  "find": "Εικόνα Βιβλίου 1: Cameron JL, Cameron AM. Current Surgical Therapy, 14th Edition (2023), Part 1 — FIG. 6 («Bleeding duodenal ulcer», Courtesy Dr. Gregory Ginsberg) & BOX 2 («Risk Stratification for Upper Gastrointestinal Bleeding»).",
  "keywords": [
   "bleeding duodenal ulcer",
   "Ginsberg"
  ],
  "sourceHint": "Cameron Current Surgical Therapy 14th, FIG. 6",
  "file": "images/AP04_IMG_01.jpg",
  "width": 46
 },
 "AP04_IMG_02": {
  "code": "AP04_IMG_02",
  "section": "AP04",
  "title": "Διαστρωμάτωση κινδύνου στην αιμορραγία ανώτερου πεπτικού (πλαίσιο).",
  "analysis": "Κλινικός οδηγός τσέπης με τα 8 κριτήρια του GBS (δείκτης Glasgow-Blatchford, Glasgow-Blatchford score) και τα εύρη βαθμών τους: αυξημένη ουρία 2–6, χαμηλή Hb (αιμοσφαιρίνη) 1–6, χαμηλή ΑΠ (αρτηριακή πίεση) 1–3, αυξημένες σφύξεις 1, μέλαινα 1, συγκοπή 2, ηπατική νόσος 2, καρδιακή ανεπάρκεια 2.",
  "panels": [
   {
    "label": "Υποσημείωση-κλειδί",
    "html": "«0 βαθμοί = εξωνοσοκομειακή διαχείριση· ≥ 6 βαθμοί = 50% ανάγκη ενδοσκοπικής αιμοστατικής θεραπείας»."
   }
  ],
  "find": "Εικόνα Βιβλίου 1: Cameron JL, Cameron AM. Current Surgical Therapy, 14th Edition (2023), Part 1 — FIG. 6 («Bleeding duodenal ulcer», Courtesy Dr. Gregory Ginsberg) & BOX 2 («Risk Stratification for Upper Gastrointestinal Bleeding»).",
  "keywords": [
   "Risk Stratification for Upper Gastrointestinal Bleeding",
   "Glasgow-Blatchford"
  ],
  "sourceHint": "Cameron Current Surgical Therapy 14th, BOX 2",
  "file": "images/AP04_IMG_02.jpg",
  "width": 46
 },
 "AP04_IMG_03": {
  "code": "AP04_IMG_03",
  "section": "AP04",
  "title": "Τροποποιημένος δείκτης Blatchford: διαστρωμάτωση κινδύνου στην οξεία αιμορραγία ανώτερου πεπτικού.",
  "analysis": "Όλες οι κατηγορίες τιμών του δείκτη, παράλληλα σε ευρωπαϊκές και αμερικανικές μονάδες: ουρία σε mmol/L και mg/dL (από &lt; 6,5 έως ≥ 25 mmol/L ή από &lt; 18,2 έως ≥ 70 mg/dL) και αιμοσφαιρίνη ανδρών και γυναικών σε g/L και g/dL.",
  "panels": [],
  "find": "Εικόνα Βιβλίου 2: Davidson’s Principles and Practice of Medicine (2014), Part 2A — Κεφάλαιο 22, Box 22.16 («Modified Blatchford score: risk stratification in acute upper GI bleeding») & Figure 22.18 («Causes of acute upper gastrointestinal haemorrhage»).",
  "keywords": [
   "Modified Blatchford score",
   "risk stratification",
   "acute upper GI bleeding"
  ],
  "sourceHint": "Davidson’s Principles and Practice of Medicine 2014, Box 22.16",
  "file": "images/AP04_IMG_03.jpg",
  "width": 46
 },
 "AP04_IMG_04": {
  "code": "AP04_IMG_04",
  "section": "AP04",
  "title": "Αίτια της οξείας αιμορραγίας ανώτερου πεπτικού.",
  "analysis": "Έγχρωμο ανατομικό σχήμα (οισοφάγος, στόμαχος, δωδεκαδάκτυλο και αορτικό μόσχευμα πίσω του) με 8 κίτρινα πλαίσια συχνότητας για κάθε αίτιο.",
  "panels": [
   {
    "label": "Αριστερά",
    "html": "Οισοφαγίτιδα (10%, συνήθως με διαφραγματοκήλη) · πεπτικό έλκος (35%–50%, από ΜΣΑΦ [μη στεροειδή αντιφλεγμονώδη φάρμακα] και H. pylori [ελικοβακτηρίδιο του πυλωρού, Helicobacter pylori]· δύο στρογγυλοί κρατήρες στο δωδεκαδάκτυλο) · αγγειακές δυσπλασίες (5%, κυανοί αστερίσκοι σε στόμαχο και D2/D3) · αορτοδωδεκαδακτυλικό συρίγγιο (0,2%, από αορτικό μόσχευμα)."
   },
   {
    "label": "Δεξιά",
    "html": "Κιρσοί (2%–9%, από ηπατική νόσο ή θρόμβωση της πυλαίας — αντιστοιχούν στους +2 βαθμούς «ηπατική νόσος» του GBS [δείκτης Glasgow-Blatchford, Glasgow-Blatchford score]) · ρήξη Mallory–Weiss (5%, γραμμοειδής ρήξη στη GEJ [γαστροοισοφαγική συμβολή, gastroesophageal junction]) · καρκίνος στομάχου ή οισοφάγου (2%, εξελκωμένη μάζα στο σώμα) · γαστρικές διαβρώσεις (10%–20%, από ΜΣΑΦ και αλκοόλ)."
   }
  ],
  "find": "Εικόνα Βιβλίου 2: Davidson’s Principles and Practice of Medicine (2014), Part 2A — Κεφάλαιο 22, Box 22.16 («Modified Blatchford score: risk stratification in acute upper GI bleeding») & Figure 22.18 («Causes of acute upper gastrointestinal haemorrhage»).",
  "keywords": [
   "Causes of acute upper gastrointestinal haemorrhage",
   "Mallory-Weiss",
   "varices"
  ],
  "sourceHint": "Davidson’s Principles and Practice of Medicine 2014, Figure 22.18",
  "file": "images/AP04_IMG_04.jpg",
  "width": 80
 },
 "AP04_IMG_05": {
  "code": "AP04_IMG_05",
  "section": "AP04",
  "title": "Ο δείκτης Glasgow-Blatchford (πίνακας βαθμολόγησης).",
  "analysis": "Ο πλήρης πίνακας βαθμολόγησης σε 3 στήλες (Marker, Range, Score), με σαφή διαχωρισμό της αιμοσφαιρίνης κατά φύλο (♂/♀) και των υπόλοιπων κλινικών παραμέτρων.",
  "panels": [],
  "find": "Εικόνα Βιβλίου 3: Stuart Bloom, George Webster, Daniel Marks (eds). Oxford Handbook of Gastroenterology and Hepatology (2022), Part 3 — Κεφάλαιο «Acute upper GI bleeding», σελ. 681 Table 6.3 («Glasgow-Blatchford score»), σελ. 683 Box 6.3 («Practice point: Scores and risk stratification») & σελ. 692 (Initial management algorithm, 692f).",
  "keywords": [
   "Glasgow-Blatchford score",
   "Marker",
   "Range",
   "Score"
  ],
  "sourceHint": "Oxford Handbook of Gastroenterology and Hepatology 2022, Table 6.3",
  "file": "images/AP04_IMG_05.jpg",
  "width": 46
 },
 "AP04_IMG_06": {
  "code": "AP04_IMG_06",
  "section": "AP04",
  "title": "Πρακτική επισήμανση: οι κλίμακες και η διαστρωμάτωση κινδύνου.",
  "analysis": "Πλαίσιο προειδοποίησης («Don’t be a slave to clinical grading systems»): ένας 80χρονος με πνευμονία και αμφίβολο έμετο «δίκην κατακαθιού καφέ» μπορεί να έχει υψηλό GBS (δείκτης Glasgow-Blatchford, Glasgow-Blatchford score) λόγω συννοσηρότητας και ουρίας χωρίς να χρειάζεται επικίνδυνη επείγουσα νυχτερινή ενδοσκόπηση.",
  "panels": [],
  "find": "Εικόνα Βιβλίου 3: Stuart Bloom, George Webster, Daniel Marks (eds). Oxford Handbook of Gastroenterology and Hepatology (2022), Part 3 — Κεφάλαιο «Acute upper GI bleeding», σελ. 681 Table 6.3 («Glasgow-Blatchford score»), σελ. 683 Box 6.3 («Practice point: Scores and risk stratification») & σελ. 692 (Initial management algorithm, 692f).",
  "keywords": [
   "Practice point",
   "Scores and risk stratification",
   "slave to clinical grading systems"
  ],
  "sourceHint": "Oxford Handbook of Gastroenterology and Hepatology 2022, Box 6.3",
  "file": "images/AP04_IMG_06.jpg",
  "width": 46
 },
 "AP04_IMG_07": {
  "code": "AP04_IMG_07",
  "section": "AP04",
  "title": "Αλγόριθμος αρχικής διαχείρισης της οξείας αιμορραγίας ανώτερου πεπτικού.",
  "analysis": "Βήμα προς βήμα: εκτίμηση αεραγωγού, αναπνοής και κυκλοφορίας → χρήση του GBS (δείκτης Glasgow-Blatchford, Glasgow-Blatchford score) για τη διάκριση εξωνοσοκομειακής από ενδονοσοκομειακή EGD (οισοφαγογαστροδωδεκαδακτυλοσκόπηση, esophagogastroduodenoscopy) → ενδοσκοπική αιμόσταση.",
  "panels": [],
  "find": "Εικόνα Βιβλίου 3: Stuart Bloom, George Webster, Daniel Marks (eds). Oxford Handbook of Gastroenterology and Hepatology (2022), Part 3 — Κεφάλαιο «Acute upper GI bleeding», σελ. 681 Table 6.3 («Glasgow-Blatchford score»), σελ. 683 Box 6.3 («Practice point: Scores and risk stratification») & σελ. 692 (Initial management algorithm, 692f).",
  "keywords": [
   "initial management",
   "acute upper GI bleeding",
   "algorithm"
  ],
  "sourceHint": "Oxford Handbook of Gastroenterology and Hepatology 2022, σελ. 692 (αλγόριθμος)",
  "file": "images/AP04_IMG_07.jpg",
  "width": 80
 },
 "AP04_IMG_08": {
  "code": "AP04_IMG_08",
  "section": "AP04",
  "title": "Αρχική εκτίμηση και εντόπιση της οξείας γαστρεντερικής αιμορραγίας (διάγραμμα ροής).",
  "analysis": "Ξεκινά από τα πλαίσια «Acute GI (γαστρεντερικός, gastrointestinal) hemorrhage → NGT with lavage» (ρινογαστρικός σωλήνας με έκπλυση) και χωρίζεται σε δύο βραχίονες ανάλογα με το υγρό της αναρρόφησης.",
  "panels": [
   {
    "label": "Αριστερός βραχίονας — υποψία UGIB",
    "html": "Καθαρό ή αιματηρό υγρό ή κλινικά σημεία UGIB (αιμορραγία ανώτερου πεπτικού, upper gastrointestinal bleeding) → απόφαση «αιμοδυναμικά ασταθής παρά την αναζωογόνηση;». <b>Όχι:</b> EGD (οισοφαγογαστροδωδεκαδακτυλοσκόπηση, esophagogastroduodenoscopy) εντός 24 ωρών (εδώ εφαρμόζεται ο GBS [δείκτης Glasgow-Blatchford, Glasgow-Blatchford score] για τον χρονισμό). <b>Ναι:</b> αν υπάρχουν στίγματα ή ιστορικό κίρρωσης/κιρσών (παράμετρος «ηπατική νόσος» του GBS) → επιπωματισμός με μπαλόνι ως γέφυρα και επείγουσα TIPS (διασφαγιτιδική ενδοηπατική πυλαιοσυστηματική αναστόμωση, transjugular intrahepatic portosystemic shunt)· αν όχι → απευθείας χειρουργείο με διεγχειρητική αγγειογραφία."
   },
   {
    "label": "Δεξιός βραχίονας — υποψία κατώτερης αιμορραγίας",
    "html": "Χολώδες υγρό → υποψία αιμορραγίας κατώτερου πεπτικού → αξονική αγγειογραφία (σε αστάθεια) ή προετοιμασία εντέρου και κολονοσκόπηση (σε σταθερότητα)."
   }
  ],
  "find": "Εικόνα Βιβλίου 4: Sabiston Textbook of Surgery, 21st Edition (2022), Part 3 — Κεφάλαιο 47 («Acute Gastrointestinal Hemorrhage»), Διάγραμμα Ροής Αρχικής Εκτίμησης & Εντόπισης («Acute GI hemorrhage → NGT with lavage»).",
  "keywords": [
   "Acute GI hemorrhage",
   "NGT with lavage",
   "hemodynamically unstable"
  ],
  "sourceHint": "Sabiston Textbook of Surgery 21st, κεφ. 47, διάγραμμα ροής",
  "file": "images/AP04_IMG_08.jpg",
  "width": 80
 },
 "AP05_IMG_01": {
  "code": "AP05_IMG_01",
  "section": "AP05",
  "title": "Κλίμακες κινδύνου στο αιμορραγούν πεπτικό έλκος: Rockall και AIMS65 (δείκτης AIMS65, Albumin, INR, Mental status, Systolic BP, age ≥ 65).",
  "analysis": "Ενιαίος διμερής πίνακας (με γαλαζοπράσινη κεφαλίδα) με δύο από τα βασικά συστήματα διαστρωμάτωσης.",
  "panels": [
   {
    "label": "Άνω τμήμα — Rockall",
    "html": "Οι 5 μεταβλητές (ηλικία, καταπληξία, συννοσηρότητα, διάγνωση, μείζονα στίγματα πρόσφατης αιμορραγίας) σε στήλες 0, 1, 2, 3· στη βάση: χαμηλός κίνδυνος ≤ 3, μέτριος 4–7, υψηλός ≥ 8."
   },
   {
    "label": "Κάτω τμήμα — AIMS65",
    "html": "Οι 5 μεταβλητές σε 2 στήλες (0 και 1): λευκωματίνη ορού (1η γραμμή) · INR (διεθνής κανονικοποιημένη σχέση, international normalized ratio) &lt; 1,5 (0) έναντι &gt; 1,5 (1) · επίπεδο συνείδησης φυσιολογικό (0) έναντι διαταραγμένου (1) · συστολική ΑΠ (αρτηριακή πίεση) &gt; 90 (0) έναντι ≤ 90 (1) · ηλικία ≤ 65 (0) έναντι &gt; 65 (1). Στη βάση: «Low risk &lt; 2, High risk ≥ 2»."
   },
   {
    "label": "Παρατήρηση (σφάλμα του βιβλίου)",
    "html": "Στη γραμμή της λευκωματίνης έχουν τυπωθεί κατά λάθος οι τιμές &lt; 60 και 60–79, αντιγραμμένες από τη γραμμή «Age» του Rockall από πάνω. Το σωστό κριτήριο είναι λευκωματίνη &lt; 3,0 g/dL."
   }
  ],
  "find": "Εικόνα Βιβλίου 1: 2016_Textbook of surgical gastroenterology — PART 1 of 4, Table 4 («Risk scores used for classification of patients with bleeding peptic ulcer»).",
  "keywords": [
   "Risk scores",
   "bleeding peptic ulcer",
   "AIMS65",
   "Rockall"
  ],
  "sourceHint": "Textbook of Surgical Gastroenterology 2016, Table 4",
  "file": "images/AP05_IMG_01.jpg",
  "width": 80
 },
 "AP05_IMG_02": {
  "code": "AP05_IMG_02",
  "section": "AP05",
  "title": "Αίτια της οξείας αιμορραγίας ανώτερου πεπτικού.",
  "analysis": "Έγχρωμο ανατομικό διάγραμμα (οισοφάγος, στόμαχος, δωδεκαδάκτυλο έως τη νήστιδα και οπίσθιο ενδαγγειακό αορτικό μόσχευμα) με 8 κίτρινα πλαίσια συχνότητας.",
  "panels": [
   {
    "label": "Αριστερή στήλη (από πάνω προς τα κάτω)",
    "html": "Οισοφαγίτιδα (10%, συνήθως με διαφραγματοκήλη· η γραμμή δείχνει τον άπω οισοφάγο) · πεπτικό έλκος (35%–50%, από ΜΣΑΦ [μη στεροειδή αντιφλεγμονώδη φάρμακα] και H. pylori [ελικοβακτηρίδιο του πυλωρού, Helicobacter pylori]· δύο στρογγυλοί κρατήρες στο δωδεκαδάκτυλο) · αγγειακές δυσπλασίες (5%, μικροί κυανοί αστερίσκοι στον στόμαχο και στη 2η–3η μοίρα του δωδεκαδακτύλου) · αορτοδωδεκαδακτυλικό συρίγγιο (0,2%, από αορτικό μόσχευμα πίσω από την οριζόντια μοίρα)."
   },
   {
    "label": "Δεξιά στήλη (από πάνω προς τα κάτω)",
    "html": "Κιρσοί (2%–9%, από ηπατική νόσο ή θρόμβωση της πυλαίας· διατεταμένες φλεβικές σπείρες στον κατώτερο οισοφάγο) — η κατεξοχήν αιτία που ενεργοποιεί τα κριτήρια λευκωματίνη, INR (διεθνής κανονικοποιημένη σχέση, international normalized ratio) και επίπεδο συνείδησης του AIMS65 (δείκτης AIMS65, Albumin, INR, Mental status, Systolic BP, age ≥ 65) · ρήξη Mallory–Weiss (5%, από έντονο έμετο· γραμμοειδής ρήξη στη GEJ [γαστροοισοφαγική συμβολή, gastroesophageal junction]) · καρκίνος στομάχου ή οισοφάγου (2%, εξελκωμένη μάζα στο σώμα) · γαστρικές διαβρώσεις (10%–20%, από ΜΣΑΦ και αλκοόλ)."
   }
  ],
  "find": "Εικόνα Βιβλίου 2: Davidson’s Principles and Practice of Medicine (2014), PART 2A — Κεφάλαιο 22, Figure 22.18 («Causes of acute upper gastrointestinal haemorrhage»).",
  "keywords": [
   "Causes of acute upper gastrointestinal haemorrhage",
   "varices",
   "peptic ulcer"
  ],
  "sourceHint": "Davidson’s Principles and Practice of Medicine 2014, Figure 22.18",
  "file": "images/AP05_IMG_02.jpg",
  "width": 80
 },
 "AP05_IMG_03": {
  "code": "AP05_IMG_03",
  "section": "AP05",
  "title": "Αλγόριθμος αντιμετώπισης της υποψίας κιρσικής αιμορραγίας.",
  "analysis": "Ο AIMS65 (δείκτης AIMS65, Albumin, INR, Mental status, Systolic BP, age ≥ 65) εντοπίζει με ευαισθησία τους ασθενείς με ηπατική δυσλειτουργία (υπολευκωματιναιμία, παράταση INR [διεθνής κανονικοποιημένη σχέση, international normalized ratio], εγκεφαλοπάθεια)· ο αλγόριθμος δείχνει τι ακολουθεί όταν υπάρχει υποψία κιρσικής αιμορραγίας.",
  "panels": [
   {
    "label": "Κορυφή (πράσινο και κίτρινα πλαίσια)",
    "html": "«Suspected variceal haemorrhage» → έναρξη IV τερλιπρεσίνης και αντιβιοτικής προφύλαξης → επείγουσα ανώτερη ενδοσκόπηση."
   },
   {
    "label": "1ο σημείο απόφασης — υπάρχουν κιρσοί;",
    "html": "<b>Ναι</b> (μπλε κύκλος αριστερά): ενδοσκοπική θεραπεία (απολίνωση, σκληροθεραπεία). <b>Όχι</b> (ροζ κύκλος δεξιά): διακοπή της τερλιπρεσίνης και αντιμετώπιση ως μη κιρσικής αιμορραγίας (~30% των κιρρωτικών με UGIB [αιμορραγία ανώτερου πεπτικού, upper gastrointestinal bleeding] αιμορραγούν από μη κιρσική εστία)."
   },
   {
    "label": "2ο σημείο απόφασης — επιτεύχθηκε αιμόσταση;",
    "html": "<b>Ναι</b> (κάτω αριστερά): τερλιπρεσίνη έως 72 ώρες, β-αποκλειστής ως δευτερογενής προφύλαξη και πρόγραμμα απολινώσεων μέχρι την εξάλειψη των κιρσών. <b>Όχι</b> (κάτω δεξιά): νέα ενδοσκοπική θεραπεία, επιπωματισμός με μπαλόνι ή επείγουσα TIPS (διασφαγιτιδική ενδοηπατική πυλαιοσυστηματική αναστόμωση, transjugular intrahepatic portosystemic shunt)."
   }
  ],
  "find": "Εικόνα Βιβλίου 3: Davidson’s Principles and Practice of Medicine (2014), PART 2A — Κεφάλαιο 23, Figure 23.17 (Αλγόριθμος αντιμετώπισης υποψίας κιρσικής αιμορραγίας — «Suspected variceal haemorrhage»).",
  "keywords": [
   "Suspected variceal haemorrhage",
   "terlipressin",
   "variceal banding",
   "TIPSS"
  ],
  "sourceHint": "Davidson’s Principles and Practice of Medicine 2014, Figure 23.17",
  "file": "images/AP05_IMG_03.jpg",
  "width": 80
 },
 "AP05_IMG_04": {
  "code": "AP05_IMG_04",
  "section": "AP05",
  "title": "Αρχική εκτίμηση της οξείας γαστρεντερικής αιμορραγίας (διάγραμμα ροής).",
  "analysis": "Ξεκινά από τα πλαίσια «Acute GI (γαστρεντερικός, gastrointestinal) hemorrhage → NGT with lavage» (ρινογαστρικός σωλήνας με έκπλυση).",
  "panels": [
   {
    "label": "Αριστερός βραχίονας — υποψία UGIB",
    "html": "Καθαρό ή αιματηρό υγρό → «αιμοδυναμικά ασταθής παρά την αναζωογόνηση;» (στον AIMS65 [δείκτης AIMS65, Albumin, INR, Mental status, Systolic BP, age ≥ 65] αντιστοιχεί η ΣΑΠ [συστολική αρτηριακή πίεση] ≤ 90 mmHg). <b>Όχι:</b> EGD (οισοφαγογαστροδωδεκαδακτυλοσκόπηση, esophagogastroduodenoscopy) εντός 24 ωρών (εντός 12 ωρών σε υψηλό κίνδυνο). <b>Ναι:</b> «στίγματα ή ιστορικό κίρρωσης/κιρσών;» (εδώ βοηθούν η λευκωματίνη, το INR [διεθνής κανονικοποιημένη σχέση, international normalized ratio] και το επίπεδο συνείδησης) → ναι: μπαλόνι ως γέφυρα και επείγουσα TIPS (διασφαγιτιδική ενδοηπατική πυλαιοσυστηματική αναστόμωση, transjugular intrahepatic portosystemic shunt) · όχι: χειρουργείο με διεγχειρητική αγγειογραφία."
   },
   {
    "label": "Δεξιός βραχίονας — υποψία κατώτερης αιμορραγίας",
    "html": "Χολώδες υγρό → σταθερός: προετοιμασία εντέρου και κολονοσκόπηση · ασταθής: αξονική αγγειογραφία και, αν δεν είναι διαγνωστική, ενδοσκόπηση με κάψουλα, εντεροσκόπηση, σπινθηρογράφημα ή χειρουργείο."
   }
  ],
  "find": "Εικόνα Βιβλίου 4: Sabiston Textbook of Surgery, 21st Edition (2022), PART 3 — Κεφάλαιο 47 («Acute Gastrointestinal Hemorrhage»), Fig. 47.2 («Acute GI hemorrhage → NGT with lavage»).",
  "keywords": [
   "Acute GI hemorrhage",
   "NGT with lavage",
   "emergent TIPS"
  ],
  "sourceHint": "Sabiston Textbook of Surgery 21st, Fig. 47.2",
  "file": "images/AP05_IMG_04.jpg",
  "width": 80
 },
 "AP05_IMG_05": {
  "code": "AP05_IMG_05",
  "section": "AP05",
  "title": "Αιμορραγούν έλκος δωδεκαδακτύλου στην ενδοσκόπηση.",
  "analysis": "Ενδοσκοπική εικόνα ασθενούς υψηλού κινδύνου: δεξιά και κάτω άφθονη ροή ζωηρού, νωπού αίματος· στο κέντρο-δεξιά βαθύς, ακανόνιστος κρατήρας με οιδηματώδη χείλη και ορατό αγγείο/θρόμβο στη βάση· εγκάρσια στο πάνω μισό του αυλού τα δύο λεπτά μεταλλικά σκέλη ενδοσκοπικού εργαλείου που πλησιάζει για αιμόσταση.",
  "panels": [],
  "find": "Εικόνα Βιβλίου 5: Cameron JL, Cameron AM. Current Surgical Therapy, 14th Edition (2023), PART 1 — FIG. 6 («Bleeding duodenal ulcer», Courtesy Dr. Gregory Ginsberg).",
  "keywords": [
   "bleeding duodenal ulcer",
   "Ginsberg"
  ],
  "sourceHint": "Cameron Current Surgical Therapy 14th, FIG. 6",
  "file": "images/AP05_IMG_05.jpg",
  "width": 60
 },
 "AP06_IMG_01": {
  "code": "AP06_IMG_01",
  "section": "AP06",
  "title": "Ελεύθερος αέρας κάτω από το διάφραγμα (όρθια ακτινογραφία).",
  "analysis": "Λεπτά, ημισεληνοειδή τόξα ελεύθερου ενδοπεριτοναϊκού αέρα (λευκά βέλη) κάτω από τα δύο ημιδιαφράγματα: δεξιά ανάμεσα στο ήπαρ και στο διάφραγμα (συμπαγές βέλος), αριστερά πάνω από τη φυσιολογική γαστρική φυσαλίδα «S» (διακεκομμένο βέλος).",
  "panels": [],
  "find": "Εικόνα Βιβλίου 1: Learning Radiology, 5th Edition — Fig. 15.1 & Fig. 15.2 («Free Air Beneath the Diaphragm / Large Amount of Free Air» in perforated gastric ulcer), και Emergency Radiology Imaging of Acute Pathologies, 3rd Ed. (2024) — Fig. 27.1 («Cupola sign»).",
  "keywords": [
   "Free Air Beneath the Diaphragm",
   "pneumoperitoneum",
   "upright chest radiograph"
  ],
  "sourceHint": "Learning Radiology 5th, Fig. 15.1",
  "file": "images/AP06_IMG_01.jpg",
  "width": 46
 },
 "AP06_IMG_02": {
  "code": "AP06_IMG_02",
  "section": "AP06",
  "title": "Μεγάλο πνευμοπεριτόναιο από διάτρηση γαστρικού έλκους (ακτινογραφία και αξονική).",
  "analysis": "Τα ακτινολογικά σημεία μεγάλης ποσότητας ελεύθερου αέρα.",
  "panels": [
   {
    "label": "Πάνω δεξιά — ακτινογραφία",
    "html": "Άφθονος ελεύθερος αέρας (FA, λευκά βέλη) κάτω από το διάφραγμα· <b>σημείο Rigler</b> (double-wall sign, συμπαγές μαύρο βέλος): φαίνονται και η έσω και η έξω επιφάνεια του τοιχώματος της σπληνικής καμπής· <b>σημείο θόλου</b> (cupola sign, διακεκομμένο μαύρο βέλος): τοξοειδής συλλογή αέρα κάτω από τον κεντρικό τένοντα του διαφράγματος."
   },
   {
    "label": "Κάτω δεξιά — αξονική τομογραφία",
    "html": "Πρόσθιες φυσαλίδες εξωαυλικού αέρα (λευκά βέλη) αμέσως κάτω από το πρόσθιο κοιλιακό τοίχωμα, μπροστά από τον στόμαχο, με ελεύθερο υγρό και πάχυνση. Η όρθια ακτινογραφία ανιχνεύει έως και 1 mL αέρα, αλλά είναι ψευδώς αρνητική στο 10%–15% (σε ορισμένες σειρές έως 50%)· γι’ αυτό εξέταση εκλογής είναι η αξονική."
   }
  ],
  "find": "Εικόνα Βιβλίου 1: Learning Radiology, 5th Edition — Fig. 15.1 & Fig. 15.2 («Free Air Beneath the Diaphragm / Large Amount of Free Air» in perforated gastric ulcer), και Emergency Radiology Imaging of Acute Pathologies, 3rd Ed. (2024) — Fig. 27.1 («Cupola sign»).",
  "keywords": [
   "Large Amount of Free Air",
   "Rigler sign",
   "cupola sign",
   "perforated gastric ulcer"
  ],
  "sourceHint": "Learning Radiology 5th, Fig. 15.2",
  "file": "images/AP06_IMG_02.jpg",
  "width": 46
 },
 "AP06_IMG_03": {
  "code": "AP06_IMG_03",
  "section": "AP06",
  "title": "Σημείο θόλου (cupola sign) στο πνευμοπεριτόναιο.",
  "analysis": "Τοξοειδής συλλογή ελεύθερου αέρα κάτω από τον κεντρικό τένοντα του διαφράγματος, ορατή στην ύπτια ακτινογραφία· σημείο μεγάλου πνευμοπεριτοναίου, όπως στη διάτρηση πεπτικού έλκους.",
  "panels": [],
  "find": "Εικόνα Βιβλίου 1: Learning Radiology, 5th Edition — Fig. 15.1 & Fig. 15.2 («Free Air Beneath the Diaphragm / Large Amount of Free Air» in perforated gastric ulcer), και Emergency Radiology Imaging of Acute Pathologies, 3rd Ed. (2024) — Fig. 27.1 («Cupola sign»).",
  "keywords": [
   "Cupola sign",
   "central tendon",
   "pneumoperitoneum"
  ],
  "sourceHint": "Emergency Radiology Imaging of Acute Pathologies 3rd, Fig. 27.1",
  "file": "images/AP06_IMG_03.jpg",
  "width": 46
 },
 "AP06_IMG_04": {
  "code": "AP06_IMG_04",
  "section": "AP06",
  "title": "Αλγόριθμος αντιμετώπισης της διάτρησης δωδεκαδακτυλικού έλκους.",
  "analysis": "Η κλινική διακλάδωση αμέσως μετά την εκτίμηση του ασθενούς με διάτρηση.",
  "panels": [
   {
    "label": "Κορυφή",
    "html": "PERFORATED DUODENAL ULCER."
   },
   {
    "label": "Αριστερός βραχίονας — χειρουργική οδός",
    "html": "Περιτονίτιδα ή/και συστηματική σήψη (αντιστοιχούν σε Boey ≥ 1 λόγω καταπληξίας ή καθυστέρησης), ή γενικευμένη περιτονίτιδα με καρδιαγγειακή σταθερότητα → ανοικτός ή λαπαροσκοπικός έλεγχος → εμβάλωμα επιπλόου (Graham). Στη βάση οι ενδείξεις για προσθήκη εκλεκτικής τοιχωματικής βαγοτομής (PCV [βαγοτομή τοιχωματικών κυττάρων, parietal cell vagotomy]) ή άλλης οριστικής επέμβασης (χρόνιο έλκος, αποτυχία θεραπείας H. pylori [ελικοβακτηρίδιο του πυλωρού, Helicobacter pylori], μη συμμόρφωση, ηλικία &lt; 40 ετών) — μόνο σε ασθενείς χαμηλού κινδύνου (Boey 0)."
   },
   {
    "label": "Δεξιός βραχίονας — επιλεκτική συντηρητική οδός (Taylor/Wangensteen)",
    "html": "Μόνο εντοπισμένος πόνος χωρίς γενικευμένη περιτονίτιδα → ακτινογραφία με υδατοδιαλυτό σκιαγραφικό από τον ρινογαστρικό σωλήνα. Μη περιχαρακωμένη διάτρηση ή ηλικία &gt; 70 ετών → χειρουργική σύγκλειση. Περιχαρακωμένη/αυτοσφραγισμένη διάτρηση και ηλικία &lt; 70 (ουσιαστικά σταθερός Boey 0) → συντηρητικά: IV υγρά, IV αντιβιοτικά, ρινογαστρικός σωλήνας, PPI (αναστολείς της αντλίας πρωτονίων, proton pump inhibitors), εκρίζωση H. pylori."
   }
  ],
  "find": "Εικόνα Βιβλίου 2: Fischer’s Mastery of Surgery, 6th Edition (2012), Part 3 — Fig. 1 («Algorithm for management of perforated duodenal ulcer»).",
  "keywords": [
   "Algorithm for management of perforated duodenal ulcer",
   "omental patch",
   "contained perforation"
  ],
  "sourceHint": "Fischer’s Mastery of Surgery 6th, Fig. 1",
  "file": "images/AP06_IMG_04.jpg",
  "width": 80
 },
 "AP06_IMG_05": {
  "code": "AP06_IMG_05",
  "section": "AP06",
  "title": "Τεχνική τοποθέτησης των ραφών στη διάτρηση του δωδεκαδακτύλου (A–C).",
  "analysis": "Τα βήματα της σύγκλεισης με εμβάλωμα επιπλόου.",
  "panels": [
   {
    "label": "A",
    "html": "Πρόσθια επιφάνεια της 1ης μοίρας του δωδεκαδακτύλου με το στρογγυλό, οιδηματώδες έλλειμμα· το μείζον επίπλουν ανασηκώνεται από κάτω. Ο βελονοκάτοχος περνά διατοιχωματική ραφή (μετάξι 2-0) σε υγιές τοίχωμα κοντά στο χείλος."
   },
   {
    "label": "B",
    "html": "Η βελόνα περνά από το απέναντι υγιές χείλος, σε επαρκή απόσταση από τα εύθρυπτα χείλη, ώστε το τοίχωμα να μη σχιστεί στο δέσιμο."
   },
   {
    "label": "C",
    "html": "Οι ραφές (συνήθως 3) γεφυρώνουν το άνω και το κάτω χείλος· τα άκρα μένουν μακριά για να καθηλώσουν το επίπλουν πάνω στο έλλειμμα."
   }
  ],
  "find": "Εικόνα Βιβλίου 3: Fischer’s Mastery of Surgery, 7th Edition (2019), Part 7 — Figure 87.15 (A–C) (Τεχνική τοποθέτησης ραφών στη διάτρηση 12δακτύλου) και TABLE 87.1 («Perforated Ulcer Patients Who May Require Procedures Other Than Graham Patch Closure»).",
  "keywords": [
   "perforated duodenal ulcer",
   "suture placement",
   "omental patch"
  ],
  "sourceHint": "Fischer’s Mastery of Surgery 7th, Figure 87.15",
  "file": "images/AP06_IMG_05.jpg",
  "width": 80
 },
 "AP06_IMG_06": {
  "code": "AP06_IMG_06",
  "section": "AP06",
  "title": "Ασθενείς με διάτρηση που μπορεί να χρειαστούν άλλη επέμβαση εκτός από το εμβάλωμα Graham (πίνακας).",
  "analysis": "Οι 6 καταστάσεις όπου το απλό εμβάλωμα δεν αρκεί: μεγάλη διάτρηση (&gt; 2,0 cm — εμβάλωμα Thal ή εκτομή/αντρεκτομή με Billroth II) · ταυτόχρονη αιμορραγία και διάτρηση · χρόνια συμπτώματα με αρνητικό H. pylori (ελικοβακτηρίδιο του πυλωρού, Helicobacter pylori) · εξάρτηση από ΜΣΑΦ (μη στεροειδή αντιφλεγμονώδη φάρμακα) · αποτυχία εκρίζωσης του H. pylori · προηγούμενες επιπλοκές.",
  "panels": [],
  "find": "Εικόνα Βιβλίου 3: Fischer’s Mastery of Surgery, 7th Edition (2019), Part 7 — Figure 87.15 (A–C) (Τεχνική τοποθέτησης ραφών στη διάτρηση 12δακτύλου) και TABLE 87.1 («Perforated Ulcer Patients Who May Require Procedures Other Than Graham Patch Closure»).",
  "keywords": [
   "Perforated Ulcer Patients Who May Require Procedures Other Than Graham Patch Closure"
  ],
  "sourceHint": "Fischer’s Mastery of Surgery 7th, TABLE 87.1",
  "file": "images/AP06_IMG_06.jpg",
    "extraHtml": "<div class=\"tbl-block\" style=\"margin:10px 0 4px;\"><div class=\"tbl-caption\" style=\"margin:4px 0 6px;\">Μετάφραση Πίνακα 87.1 (Ελληνική ορολογία) <span class=\"zoom-hint\" onclick=\"openTableZoom(this.parentElement.nextElementSibling)\"><i class=\"fa-solid fa-magnifying-glass-plus\"></i> Ζουμ πίνακα</span></div><div class=\"tbl-wrap\"><table class=\"med-zoomable\" data-title=\"Πίνακας 87.1 — Μετάφραση από Fischer’s Mastery of Surgery 7th\"><thead><tr><th style=\"width:36%;\">Κλινική κατάσταση</th><th>Ενδεικνυόμενη χειρουργική αντιμετώπιση</th></tr></thead><tbody><tr><td>1. Μεγάλη διάτρηση (&gt; 2,0 cm)</td><td>Εμβάλωμα Thal (Εικ. 87.8) ή, σπανιότερα, βαγοτομή, αντρεκτομή και ανακατασκευή κατά Billroth II.</td></tr><tr><td>2. Ταυτόχρονη αιμορραγία &amp; διάτρηση</td><td>Βαγοτομή, εκτομή της διάτρησης, πυλωροπλαστική και αιμόσταση οπίσθιας αιμορραγίας με ραφή σχήματος U (U-stitch).</td></tr><tr><td>3. Χρόνια συμπτώματα έλκους, αρνητικό <i>H. pylori</i></td><td>Σύγκλειση με εμβάλωμα, υπερεκλεκτική βαγοτομή (τοιχωματικών κυττάρων), ή βαγοτομή και πυλωροπλαστική με εκτομή του έλκους.</td></tr><tr><td>4. Εξάρτηση από ΜΣΑΦ (ή μη συμμορφούμενος ασθενής)</td><td>Σύγκλειση με εμβάλωμα, υπερεκλεκτική βαγοτομή (τοιχωματικών κυττάρων), ή βαγοτομή, πυλωροπλαστική και εκτομή του έλκους.</td></tr><tr><td>5. Αποτυχία εκρίζωσης <i>H. pylori</i> ή γνωστός <i>H. pylori</i>-αρνητικός ασθενής</td><td>Σύγκλειση με εμβάλωμα, υπερεκλεκτική βαγοτομή (τοιχωματικών κυττάρων), ή βαγοτομή, πυλωροπλαστική και εκτομή του έλκους.</td></tr><tr><td>6. Προηγούμενες επιπλοκές έλκους</td><td>Σύγκλειση με εμβάλωμα, υπερεκλεκτική βαγοτομή (τοιχωματικών κυττάρων), ή βαγοτομή, πυλωροπλαστική και εκτομή του έλκους.</td></tr></tbody></table></div><div class=\"tbl-abbr\" style=\"font-style:italic;color:#0f766e;\"><strong>Μετάφραση από το βιβλίο:</strong> Fischer’s Mastery of Surgery, 7th Edition — Table 87.1 (Perforated Ulcer Patients Who May Require Procedures Other Than Graham Patch Closure).</div></div>",
  "width": 60
 },
 "AP06_IMG_07": {
  "code": "AP06_IMG_07",
  "section": "AP06",
  "title": "Εμβάλωμα Graham σε διάτρηση δωδεκαδακτυλικού έλκους: λάθος και σωστή τεχνική.",
  "analysis": "Εγκάρσια τομή της ραφής ελεύθερου ή μισχωτού τμήματος επιπλόου πάνω στη διάτρηση.",
  "panels": [
   {
    "label": "Αριστερά — λάθος",
    "html": "Πρώτα κλείνεται το έλκος και μετά δένεται το επίπλουν με τα ίδια ράμματα → μένει κενό ανάμεσα στον ορογόνο του δωδεκαδακτύλου και στο επίπλουν (space between duodenal serosa and omentum)."
   },
   {
    "label": "Δεξιά — σωστό",
    "html": "Το επίπλουν μπαίνει χωρίς τάση μέσα στο έλλειμμα πριν δεθούν οι γεφυρωτικές ραφές (ulcer perforation plugged with omentum) → στεγανή απόφραξη."
   }
  ],
  "find": "Εικόνα Βιβλίου 4: Cameron JL, Cameron AM. Current Surgical Therapy, 14th Edition (2023), Part 1 — FIG. 2 («Graham patch of perforated duodenal ulcer», από Sabiston 21st ed. Fig. 49.13) & FIG. 3 («Better apposition between omentum and duodenum», από Yeo CJ, Shackleford’s).",
  "keywords": [
   "Graham patch of perforated duodenal ulcer",
   "omentum",
   "plugged"
  ],
  "sourceHint": "Cameron Current Surgical Therapy 14th, FIG. 2",
  "file": "images/AP06_IMG_07.jpg",
  "width": 46
 },
 "AP06_IMG_08": {
  "code": "AP06_IMG_08",
  "section": "AP06",
  "title": "Καλύτερη επαφή επιπλόου και δωδεκαδακτύλου.",
  "analysis": "Εγκάρσια διατομή της βέλτιστης επαφής (apposition) ορογόνου και επιπλόου: οι ορομυϊκές ραφές Lembert μπαίνουν σε υγιή ιστό εκατέρωθεν της διάτρησης και δένονται ήπια — σφιχτά, αλλά χωρίς ισχαιμία του επιπλόου.",
  "panels": [],
  "find": "Εικόνα Βιβλίου 4: Cameron JL, Cameron AM. Current Surgical Therapy, 14th Edition (2023), Part 1 — FIG. 2 («Graham patch of perforated duodenal ulcer», από Sabiston 21st ed. Fig. 49.13) & FIG. 3 («Better apposition between omentum and duodenum», από Yeo CJ, Shackleford’s).",
  "keywords": [
   "Better apposition between omentum and duodenum",
   "Lembert sutures"
  ],
  "sourceHint": "Cameron Current Surgical Therapy 14th, FIG. 3",
  "file": "images/AP06_IMG_08.jpg",
  "width": 46
 },
 "AP06_IMG_09": {
  "code": "AP06_IMG_09",
  "section": "AP06",
  "title": "Εμβάλωμα επιπλόου (omental patch).",
  "analysis": "Μετωπιαία όψη του στομάχου με τα στελέχη του πνευμονογαστρικού κατά μήκος του ελάσσονος τόξου· το μισχωτό επίπλουν αναδιπλώνεται προς τα πάνω και καλύπτει την πρόσθια διάτρηση του βολβού με διακεκομμένες ραφές.",
  "panels": [],
  "find": "Εικόνα Βιβλίου 5: 2003_An Internist’s Illustrated Guide to Gastrointestinal Surgery — Fig. 7 («Omental patch») & Fischer’s Mastery of Surgery (2019), Part 7 — Figure 87.19 (Jordan & Thornby, Ann Surg 1995: Επιπωματισμός με ορομυϊκές ραφές Lembert + εκλεκτική τοιχωματική βαγοτομή).",
  "keywords": [
   "Omental patch",
   "vagus"
  ],
  "sourceHint": "An Internist’s Illustrated Guide to Gastrointestinal Surgery 2003, Fig. 7",
  "file": "images/AP06_IMG_09.jpg",
  "width": 46
 },
 "AP06_IMG_10": {
  "code": "AP06_IMG_10",
  "section": "AP06",
  "title": "Επιπωματισμός με ορομυϊκές ραφές Lembert και εκλεκτική τοιχωματική βαγοτομή.",
  "analysis": "Εναλλακτική τεχνική περιμετρικής καθήλωσης του επιπλόου με ραφές Lembert (ξεκινώντας υποχρεωτικά από το κατώτερο χείλος, για να αποφευχθεί διαφυγή), μαζί με εκλεκτική τοιχωματική βαγοτομή κατά μήκος του ελάσσονος τόξου — οριστική αντιελκωτική προσθήκη που επιτρέπεται <b>μόνο σε Boey = 0</b>.",
  "panels": [],
  "find": "Εικόνα Βιβλίου 5: 2003_An Internist’s Illustrated Guide to Gastrointestinal Surgery — Fig. 7 («Omental patch») & Fischer’s Mastery of Surgery (2019), Part 7 — Figure 87.19 (Jordan & Thornby, Ann Surg 1995: Επιπωματισμός με ορομυϊκές ραφές Lembert + εκλεκτική τοιχωματική βαγοτομή).",
  "keywords": [
   "Lembert",
   "parietal cell vagotomy",
   "Jordan Thornby"
  ],
  "sourceHint": "Fischer’s Mastery of Surgery 7th, Figure 87.19",
  "file": "images/AP06_IMG_10.jpg",
  "width": 46
 },
 "AP07_IMG_01": {
  "code": "AP07_IMG_01",
  "section": "AP07",
  "title": "Κατάταξη των καρκινωμάτων της γαστροοισοφαγικής συμβολής κατά Siewert.",
  "analysis": "Τοπογραφική απεικόνιση της ζώνης των 10 cm εκατέρωθεν της ανατομικής GEJ (γαστροοισοφαγική συμβολή, gastroesophageal junction · 5 cm πάνω έως 5 cm κάτω), με τα τρία διαμερίσματα του επικέντρου: άνω τμήμα (Τύπος I, 1–5 cm πάνω), στενή ζώνη της καρδίας (Τύπος II, 1 cm πάνω έως 2 cm κάτω) και υποκαρδιακή γαστρική ζώνη (Τύπος III, 2–5 cm κάτω). Το κείμενο του βιβλίου τονίζει ότι οι Τύποι I και II ταξινομούνται πλέον ως νεοπλάσματα του οισοφάγου.",
  "panels": [],
  "find": "Εικόνα Βιβλίου 1: ΑΠΘ Γενική Χειρουργική — 2η Έκδοση (2017), Part 2 — Σχήμα 21.12 («Κατάταξη των καρκινωμάτων της γαστροοισοφαγικής συμβολής κατά Siewert»).",
  "keywords": [
   "Siewert",
   "γαστροοισοφαγική συμβολή",
   "Σχήμα 21.12"
  ],
  "sourceHint": "ΑΠΘ Γενική Χειρουργική 2η έκδ. 2017, Σχήμα 21.12",
  "file": "images/AP07_IMG_01.jpg",
  "width": 70
 },
 "AP07_IMG_02": {
  "code": "AP07_IMG_02",
  "section": "AP07",
  "title": "Λεμφαδενικοί σταθμοί κατά AJCC (Αμερικανική Μικτή Επιτροπή για τον Καρκίνο, American Joint Committee on Cancer · A) και κατά την Ιαπωνική Εταιρεία Οισοφαγικών Νόσων (B).",
  "analysis": "Μετωπιαία και πλάγια απεικόνιση των λεμφαδενικών σταθμών από τον τράχηλο έως τον κοιλιακό άξονα, με τα τρία πεδία μεσοθωρακικής λεμφαδενεκτομής: τυπική (κάτω από τον διχασμό της τραχείας, infracarinal — διακεκομμένο μπλε πλαίσιο ΒΙ), εκτεταμένη (ΒΙΙ) και πλήρης/τριών πεδίων (ΒΙΙΙ).",
  "panels": [
   {
    "label": "Σημασία για τη GEJ",
    "html": "Τα κύρια πεδία διασποράς είναι οι περιφερικοί σταθμοί: κοιλιακός άξονας (20), αριστερή γαστρική (17) και παραοισοφαγικοί (8L, 8M, 15, 16). Άνω μεσοθωρακική ή τραχηλική λεμφαδενεκτομή χρειάζεται σπάνια."
   }
  ],
  "find": "Εικόνα Βιβλίου 2: Fischer’s Mastery of Surgery, 7th Edition (2019), Part 6 — Figure 77.1 (A, B) («Nodal stations according to the AJCC manual (A) and the Japan Society for Esophageal Diseases (B)») & Fig. 17 (6th Edition, Part 2 — Akiyama: ποσοστά λεμφαδενικής διήθησης σε όγκους κατώτερου οισοφάγου).",
  "keywords": [
   "Nodal stations",
   "AJCC manual",
   "Japan Society for Esophageal Diseases"
  ],
  "sourceHint": "Fischer’s Mastery of Surgery 7th, Figure 77.1",
  "file": "images/AP07_IMG_02.jpg",
  "width": 80
 },
 "AP07_IMG_03": {
  "code": "AP07_IMG_03",
  "section": "AP07",
  "title": "Λεμφαδενική διήθηση στους όγκους του κατώτερου οισοφάγου (Akiyama).",
  "analysis": "Σχηματική απεικόνιση με αναλογικούς κύκλους (n = 65): καρδία/παρακαρδιακοί <b>41,5%</b> · κάτω μεσοθωρακικοί <b>27,4%</b> · αριστερή γαστρική/έλασσον τόξο <b>21,2%</b> · θόλος/μείζον τόξο <b>15,8%</b> · κοιλιακός άξονας <b>9,8%</b>.",
  "panels": [],
  "find": "Εικόνα Βιβλίου 2: Fischer’s Mastery of Surgery, 7th Edition (2019), Part 6 — Figure 77.1 (A, B) («Nodal stations according to the AJCC manual (A) and the Japan Society for Esophageal Diseases (B)») & Fig. 17 (6th Edition, Part 2 — Akiyama: ποσοστά λεμφαδενικής διήθησης σε όγκους κατώτερου οισοφάγου).",
  "keywords": [
   "Akiyama",
   "lymph node metastasis",
   "lower esophagus"
  ],
  "sourceHint": "Fischer’s Mastery of Surgery 6th, Fig. 17",
  "file": "images/AP07_IMG_03.jpg",
  "width": 60
 },
 "AP07_IMG_04": {
  "code": "AP07_IMG_04",
  "section": "AP07",
  "title": "Χειρουργική του αδενοκαρκινώματος της γαστροοισοφαγικής συμβολής (πίνακας).",
  "analysis": "Τέσσερις στήλες (Siewert type, Visceral resection, Lymph node clearance, Approach) με τη χειρουργική αντιστοίχιση κάθε τύπου.",
  "panels": [
   {
    "label": "Siewert I",
    "html": "Υφολική οισοφαγεκτομή + γαστρικός σωλήνας· καθαρισμός οπίσθιων μεσοθωρακικών, παρακαρδιακών, ελάσσονος τόξου και αριστερής γαστρικής· δεξιά οπισθοπλάγια θωρακοτομή (ή διαδιαφραγματικά)."
   },
   {
    "label": "Siewert II",
    "html": "Άπω οισοφαγεκτομή + εγγύς/ολική γαστρεκτομή· καθαρισμός παρακαρδιακών, ελάσσονος τόξου, αριστερής γαστρικής, κοιλιακού άξονα, κοινής ηπατικής (τυπική D2) και οπίσθιων μεσοθωρακικών· κατά προτίμηση διαδιαφραγματικά (θωρακοτομή αν η διήθηση του οισοφάγου ξεπερνά τα 1,5–2 cm)."
   },
   {
    "label": "Siewert III",
    "html": "Άπω οισοφαγεκτομή + ολική γαστρεκτομή· D2 και οπίσθιοι μεσοθωρακικοί· ίδια διακοιλιακή/διαδιαφραγματική προσπέλαση (θωρακοτομή σε εκτεταμένη οισοφαγική διήθηση)."
   }
  ],
  "find": "Εικόνα Βιβλίου 3: 2016_Textbook of surgical gastroenterology, Part 1 — Table 4 («Surgery for adenocarcinoma of the esophagogastric junction»).",
  "keywords": [
   "Surgery for adenocarcinoma of the esophagogastric junction",
   "Visceral resection",
   "Lymph node clearance"
  ],
  "sourceHint": "Textbook of Surgical Gastroenterology 2016, Table 4",
  "file": "images/AP07_IMG_04.jpg",
  "width": 80
 },
 "AP07_IMG_05": {
  "code": "AP07_IMG_05",
  "section": "AP07",
  "title": "Η ταξινόμηση Siewert (πίνακας).",
  "analysis": "Ο κλασικός ορισμός των τριών τύπων· για τον Τύπο III σημειώνεται ρητά ότι θεωρείται γαστρικός καρκίνος και ακολουθεί τον αλγόριθμο του γαστρικού καρκίνου.",
  "panels": [],
  "find": "Εικόνα Βιβλίου 4: Cameron JL, Cameron AM. Current Surgical Therapy, 14th Edition (2023), Part 1 — FIG. 1 («Staging of esophageal cancer, AJCC eighth edition», Rice et al., J Thorac Oncol 2017) & Table 1 («Siewert Classification»).",
  "keywords": [
   "Siewert Classification"
  ],
  "sourceHint": "Cameron Current Surgical Therapy 14th, Table 1",
  "file": "images/AP07_IMG_05.jpg",
  "width": 46
 },
 "AP07_IMG_06": {
  "code": "AP07_IMG_06",
  "section": "AP07",
  "title": "Σταδιοποίηση του καρκίνου του οισοφάγου, AJCC (Αμερικανική Μικτή Επιτροπή για τον Καρκίνο, American Joint Committee on Cancer) 8η έκδοση.",
  "analysis": "Οι πίνακες pTNM (παθολογοανατομική σταδιοποίηση TNM) της 8ης έκδοσης για το αδενοκαρκίνωμα του οισοφάγου (ισχύουν για τους Τύπους I και II), με ενσωμάτωση του βαθμού διαφοροποίησης (G1, G2, G3) για την παθολογοανατομική σταδιοποίηση των αρχικών σταδίων (pT1–T2 N0).",
  "panels": [],
  "find": "Εικόνα Βιβλίου 4: Cameron JL, Cameron AM. Current Surgical Therapy, 14th Edition (2023), Part 1 — FIG. 1 («Staging of esophageal cancer, AJCC eighth edition», Rice et al., J Thorac Oncol 2017) & Table 1 («Siewert Classification»).",
  "keywords": [
   "Staging of esophageal cancer",
   "AJCC eighth edition",
   "Rice"
  ],
  "sourceHint": "Cameron Current Surgical Therapy 14th, FIG. 1",
  "file": "images/AP07_IMG_06.jpg",
  "width": 46
 },
 "AP08_IMG_01": {
  "code": "AP08_IMG_01",
  "section": "AP08",
  "title": "Ενδοσκοπικός υπερηχογράφος: φυσιολογικός στόμαχος (A), γαστρικός καρκίνος T1N0 (B) και T3N1 (C).",
  "analysis": "Ο ρόλος του EUS (ενδοσκοπικός υπέρηχος, endoscopic ultrasound) στην προεγχειρητική σταδιοποίηση cT και cN: ξεχωρίζει τις στιβάδες του γαστρικού τοιχώματος.",
  "panels": [
   {
    "label": "A — φυσιολογικός στόμαχος",
    "html": "Γύρω από τον κεντρικό ηχοβολέα, ομόκεντρες, ευκρινείς υπερηχογενείς και υποηχογενείς στιβάδες: βλεννογόνος (MM), υποβλεννογόνιος (SM) και ιδίως μυϊκός χιτώνας (MP), χωρίς διακοπή."
   },
   {
    "label": "B — T1N0",
    "html": "Πάνω δεξιά υποηχογενής μάζα (Mass) που διηθεί την επιπολής στιβάδα (SM)· η βαθύτερη υποηχογενής ζώνη του μυϊκού χιτώνα (MP) μένει ακέραιη και συνεχής."
   },
   {
    "label": "C — T3N1",
    "html": "Η μάζα έχει περάσει τον ιδίως μυϊκό χιτώνα (MP) προς τον υπορογόνιο ιστό (T3)· έξω από το τοίχωμα φαίνεται στρογγυλός, υποηχογενής, ύποπτος περιοχικός λεμφαδένας (L. node, N1)."
   }
  ],
  "find": "Εικόνα Βιβλίου 1: Sabiston Textbook of Surgery, 21st Edition (2022), Part 3 — Κεφάλαιο 49 («Stomach»), FIG. 49.23 (A–C) («Endoscopic ultrasound views of normal stomach (A), T1N0 gastric cancer (B), and T3N1 gastric cancer (C)», Courtesy Dr. Rajesh Keswani).",
  "keywords": [
   "Endoscopic ultrasound",
   "T1N0 gastric cancer",
   "T3N1 gastric cancer",
   "Keswani"
  ],
  "sourceHint": "Sabiston Textbook of Surgery 21st, FIG. 49.23",
  "file": "images/AP08_IMG_01.jpg",
  "width": 80
 },
 "AP08_IMG_02": {
  "code": "AP08_IMG_02",
  "section": "AP08",
  "title": "Λεμφαδενικοί σταθμοί του στομάχου: περιγαστρικοί (D1, σταθμοί 1–6) και περιοχικοί (D2/D3, σταθμοί 7–16).",
  "analysis": "Το TNM (όγκος – λεμφαδένες – μεταστάσεις, Tumour – Node – Metastasis) μετρά τον αριθμό των θετικών λεμφαδένων, αλλά η ανατομική χαρτογράφηση των σταθμών είναι αυτή που επιτρέπει την εξαίρεση ≥ 15–16 λεμφαδένων.",
  "panels": [
   {
    "label": "A — περιγαστρικοί σταθμοί 1–6",
    "html": "Μετωπιαία όψη: 1 δεξιοί παρακαρδιακοί · 2 αριστεροί παρακαρδιακοί · 3 ελάσσονος τόξου · 4sa/4sb/4d μείζονος τόξου · 5 υπερπυλωρικοί · 6 υποπυλωρικοί."
   },
   {
    "label": "B — σταθμοί 7–16",
    "html": "Με τον στόμαχο ανασηκωμένο: 7 αριστερή γαστρική αρτηρία · 8 κοινή ηπατική · 9 κοιλιακός άξονας · 10 πύλη του σπλήνα · 11 σπληνική αρτηρία · 12 ηπατοδωδεκαδακτυλικός σύνδεσμος · 13–16 οπισθοπαγκρεατικοί, μεσεντέριοι και παρααορτικοί."
   }
  ],
  "find": "Εικόνα Βιβλίου 2: Fischer’s Mastery of Surgery, 7th Edition (2019), Part 7 — Figure 88.2 (A, B) («Lymph node stations including (A) the perigastric, or D1, lymph nodes (stations 1 to 6) and (B) the regional, or D2 and D3, lymph nodes (stations 7 to 16)») & Figure 88.9 (A, B) («The D2 lymphadenectomy»).",
  "keywords": [
   "Lymph node stations",
   "perigastric",
   "D1",
   "D2",
   "D3"
  ],
  "sourceHint": "Fischer’s Mastery of Surgery 7th, Figure 88.2",
  "file": "images/AP08_IMG_02.jpg",
  "width": 80
 },
 "AP08_IMG_03": {
  "code": "AP08_IMG_03",
  "section": "AP08",
  "title": "Η λεμφαδενεκτομή D2.",
  "analysis": "Με τον στόμαχο ανυψωμένο, η εκτομή των εξωπεριγαστρικών σταθμών κατά μήκος της αριστερής γαστρικής (7), της κοινής ηπατικής (8), του κοιλιακού άξονα (9), της σπληνικής αρτηρίας (11) και του ηπατοδωδεκαδακτυλικού συνδέσμου (12), που εξασφαλίζει τη συγκομιδή ≥ 16 λεμφαδένων.",
  "panels": [],
  "find": "Εικόνα Βιβλίου 2: Fischer’s Mastery of Surgery, 7th Edition (2019), Part 7 — Figure 88.2 (A, B) («Lymph node stations including (A) the perigastric, or D1, lymph nodes (stations 1 to 6) and (B) the regional, or D2 and D3, lymph nodes (stations 7 to 16)») & Figure 88.9 (A, B) («The D2 lymphadenectomy»).",
  "keywords": [
   "The D2 lymphadenectomy"
  ],
  "sourceHint": "Fischer’s Mastery of Surgery 7th, Figure 88.9",
  "file": "images/AP08_IMG_03.jpg",
  "width": 80
 },
 "AP08_IMG_04": {
  "code": "AP08_IMG_04",
  "section": "AP08",
  "title": "Διεγχειρητική απεικόνιση με πράσινο της ινδοκυανίνης (ICG): περιγαστρικοί λεμφαδένες και λεμφαγγεία.",
  "analysis": "Σύγχρονη διεγχειρητική χαρτογράφηση για καλύτερη λεμφαδενεκτομή και συγκομιδή ≥ 16 λεμφαδένων.",
  "panels": [
   {
    "label": "a — με γυμνό μάτι",
    "html": "Λαπαροσκοπική όψη του περιγαστρικού ιστού· το εργαλείο παρασκευής (μαύρο βέλος) πλησιάζει τη λεμφαδενική ζώνη."
   },
   {
    "label": "b, c — απεικόνιση ICG (συστήματα CLARA και SPECTA)",
    "html": "Σε φθορίζον πεδίο τα λεμφαγγεία και οι περιοχικοί λεμφαδένες φαίνονται ως έντονες, σκούρες/φθορίζουσες δομές (μαύρο βέλος) → διευκολύνεται η πλήρης en bloc αφαίρεση και η ακριβής σταδιοποίηση pN."
   }
  ],
  "find": "Εικόνα Βιβλίου 3: Atlas of Laparoscopic Gastrectomy for Gastric Cancer (2019) — Fig. 1.25 (a–c) («Intraoperative ICG imaging showing gastric peripheral LNs and lymphangion»).",
  "keywords": [
   "Intraoperative ICG imaging",
   "gastric peripheral LNs",
   "lymphangion"
  ],
  "sourceHint": "Atlas of Laparoscopic Gastrectomy for Gastric Cancer 2019, Fig. 1.25",
  "file": "images/AP08_IMG_04.jpg",
  "width": 80
 },
 "AP08_IMG_05": {
  "code": "AP08_IMG_05",
  "section": "AP08",
  "title": "Διάχυτος τύπος γαστρικού αδενοκαρκινώματος με βλεννοπαραγωγά κύτταρα «δίκην σφραγιστήρος δακτυλίου».",
  "analysis": "Ιστολογική τομή (αιματοξυλίνη–ηωσίνη) με μεμονωμένα κύτταρα signet ring. Εξηγεί γιατί ο διάχυτος τύπος συμπεριφέρεται επιθετικότερα: συχνά χαμηλή ευαισθησία στο PET (τομογραφία εκπομπής ποζιτρονίων)/CT (αξονική τομογραφία, computed tomography), μεγάλη τάση για υποβλεννογόνια διήθηση (όρια εκτομής ≥ 5 cm και ταχεία βιοψία) και συχνότερη περιτοναϊκή διασπορά.",
  "panels": [],
  "find": "Εικόνα Βιβλίου 4: Mayo Clinic Gastroenterology and Hepatology Board Review, 6th Edition — Figure 6.2 («Diffuse Type of Gastric Adenocarcinoma With Mucus-Producing Signet Ring Cells»).",
  "keywords": [
   "Diffuse Type of Gastric Adenocarcinoma",
   "Signet Ring Cells"
  ],
  "sourceHint": "Mayo Clinic Gastroenterology and Hepatology Board Review 6th, Figure 6.2",
  "file": "images/AP08_IMG_05.jpg",
  "width": 60
 },
 "AP09_IMG_01": {
  "code": "AP09_IMG_01",
  "section": "AP09",
  "title": "Η ακολουθία Correa στην καρκινογένεση του γαστρικού αδενοκαρκινώματος.",
  "analysis": "Οριζόντιο διάγραμμα ροής 6 σταδίων, από αριστερά προς τα δεξιά: φυσιολογικός βλεννογόνος → χρόνια γαστρίτιδα → γαστρική ατροφία → εντερική μεταπλασία → δυσπλασία → καρκίνωμα (η παθογένεια του εντερικού τύπου).",
  "panels": [
   {
    "label": "Εκλυτικοί παράγοντες (πάνω από τις μεταβάσεις)",
    "html": "<ul><li>H. pylori (ελικοβακτηρίδιο του πυλωρού, Helicobacter pylori): από τον φυσιολογικό βλεννογόνο στη χρόνια γαστρίτιδα.</li><li>Βακτηριακός πολλαπλασιασμός και σχηματισμός νιτροζαμινών: από την ατροφία στην εντερική μεταπλασία.</li><li>νιτροζοενώσεις (N-nitroso καρκινογόνα): από την εντερική μεταπλασία στη δυσπλασία.</li></ul>"
   }
  ],
  "find": "Εικόνα Βιβλίου 1: Mayo Clinic Gastroenterology and Hepatology Board Review, 6th Edition — Κεφάλαιο 6, Figure 6.1 («Correa Cascade of Gastric Adenocarcinoma Carcinogenesis») & Figure 6.2 («Diffuse Type of Gastric Adenocarcinoma With Mucus-Producing Signet Ring Cells»).",
  "keywords": [
   "Correa Cascade",
   "Gastric Adenocarcinoma Carcinogenesis"
  ],
  "sourceHint": "Mayo Clinic Gastroenterology and Hepatology Board Review 6th, Figure 6.1",
  "file": "images/AP09_IMG_01.jpg",
  "width": 80
 },
 "AP09_IMG_02": {
  "code": "AP09_IMG_02",
  "section": "AP09",
  "title": "Διάχυτος τύπος γαστρικού αδενοκαρκινώματος με κύτταρα «δίκην σφραγιστήρος δακτυλίου».",
  "analysis": "Ιστολογική τομή (αιματοξυλίνη–ηωσίνη): διάχυτη διήθηση του στρώματος από μεμονωμένα, μη συνεκτικά νεοπλασματικά κύτταρα, χωρίς αδένες· η άφθονη ενδοκυττάρια βλέννη σπρώχνει τον πυρήνα στην περιφέρεια και δίνει την κλασική μορφή signet ring.",
  "panels": [],
  "find": "Εικόνα Βιβλίου 1: Mayo Clinic Gastroenterology and Hepatology Board Review, 6th Edition — Κεφάλαιο 6, Figure 6.1 («Correa Cascade of Gastric Adenocarcinoma Carcinogenesis») & Figure 6.2 («Diffuse Type of Gastric Adenocarcinoma With Mucus-Producing Signet Ring Cells»).",
  "keywords": [
   "Diffuse Type",
   "Signet Ring Cells",
   "mucus-producing"
  ],
  "sourceHint": "Mayo Clinic Gastroenterology and Hepatology Board Review 6th, Figure 6.2",
  "file": "images/AP09_IMG_02.jpg",
  "width": 60
 },
 "AP09_IMG_03": {
  "code": "AP09_IMG_03",
  "section": "AP09",
  "title": "Μακροσκοπική ταξινόμηση Borrmann του γαστρικού καρκίνου.",
  "analysis": "Σχηματική εγκάρσια διατομή του γαστρικού τοιχώματος (βλεννογόνος, υποβλεννογόνιος, γραμμωτός μυϊκός χιτώνας) με τους τέσσερις μακροσκοπικούς τύπους, που συσχετίζονται με τον τύπο Laurén.",
  "panels": [
   {
    "label": "Type 1 (protruded)",
    "html": "Εξωφυτική, πολυποειδής μάζα που προβάλλει έντονα στον αυλό — τυπική μακροσκοπική εικόνα του εντερικού τύπου."
   },
   {
    "label": "Type 2 (fungating) και Type 3 (depressed/ulcerating)",
    "html": "Εξελκωμένες βλάβες με επηρμένα ή διηθητικά χείλη που φτάνουν ως τον μυϊκό χιτώνα."
   },
   {
    "label": "Type 4 (diffusely infiltrating)",
    "html": "Διάχυτη ενδοτοιχωματική διήθηση (linitis plastica) κατά μήκος του υποβλεννογόνιου και του μυϊκού — η μακροσκοπική έκφραση του διάχυτου τύπου."
   }
  ],
  "find": "Εικόνα Βιβλίου 2: Sabiston Textbook of Surgery, 21st Edition (2022), Part 3 — Κεφάλαιο 49, FIG. 49.20 («Borrmann pathologic classification of gastric cancer based on gross appearance»).",
  "keywords": [
   "Borrmann pathologic classification",
   "gross appearance"
  ],
  "sourceHint": "Sabiston Textbook of Surgery 21st, FIG. 49.20",
  "file": "images/AP09_IMG_03.jpg",
  "width": 80
 },
 "AP09_IMG_04": {
  "code": "AP09_IMG_04",
  "section": "AP09",
  "title": "Γαστρικό αδενοκαρκίνωμα: πολυποειδής μάζα στην αξονική τομογραφία.",
  "analysis": "Εγκάρσια τομή αξονικής κοιλίας με ενδοφλέβιο και από του στόματος σκιαγραφικό: σαφώς περιγεγραμμένη, στρογγυλή πολυποειδής ενδοαυλική μάζα (μαύρος αστερίσκος) μέσα στον σκιαγραφημένο αυλό — εικόνα που ταιριάζει στον εντερικό τύπο.",
  "panels": [],
  "find": "Εικόνα Βιβλίου 3: Introduction to Diagnostic Radiology (2014), Part 1 — Fig. C6.1 («Gastric adenocarcinoma», polypoid mass) & Rapid Review of Radiology, 2nd Ed. (2026), Part 9 («Linitis plastica»).",
  "keywords": [
   "Gastric adenocarcinoma",
   "polypoid mass",
   "CT"
  ],
  "sourceHint": "Introduction to Diagnostic Radiology 2014, Fig. C6.1",
  "file": "images/AP09_IMG_04.jpg",
  "width": 46
 },
 "AP09_IMG_05": {
  "code": "AP09_IMG_05",
  "section": "AP09",
  "title": "Linitis plastica στο βαριούχο γεύμα (διάχυτος τύπος).",
  "analysis": "Πτωχή διάταση και ακαμψία του σώματος και του άντρου, με ανώμαλο βλεννογόνο και σχετική φειδώ της καρδίας: τυπική εικόνα σκιρρώδους/διάχυτου καρκινώματος. Στον EUS (ενδοσκοπικός υπέρηχος, endoscopic ultrasound) ο διάχυτος τύπος φαίνεται ως διάχυτη πάχυνση με παχιές, παραμορφωμένες στιβάδες και σχετικά διατηρημένο εξωτερικό όριο.",
  "panels": [],
  "find": "Εικόνα Βιβλίου 3: Introduction to Diagnostic Radiology (2014), Part 1 — Fig. C6.1 («Gastric adenocarcinoma», polypoid mass) & Rapid Review of Radiology, 2nd Ed. (2026), Part 9 («Linitis plastica»).",
  "keywords": [
   "Linitis plastica",
   "barium meal"
  ],
  "sourceHint": "Rapid Review of Radiology 2nd, Part 9 (Linitis plastica)",
  "file": "images/AP09_IMG_05.jpg",
  "width": 46
 },
 "AP09_IMG_06": {
  "code": "AP09_IMG_06",
  "section": "AP09",
  "title": "Αλγόριθμος διάγνωσης, σταδιοποίησης και θεραπείας του γαστρικού καρκίνου.",
  "analysis": "Από την ενδοσκόπηση με EUS (ενδοσκοπικός υπέρηχος, endoscopic ultrasound) και βιοψία (όπου ορίζεται ο τύπος Laurén) στη θεραπεία.",
  "panels": [
   {
    "label": "Μετά την αξονική (± PET)",
    "html": "Το PET (τομογραφία εκπομπής ποζιτρονίων) έχει χαμηλή ευαισθησία στον διάχυτο τύπο."
   },
   {
    "label": "T1",
    "html": "EMR (ενδοσκοπική βλεννογονεκτομή, endoscopic mucosal resection · μόνο αν είναι εντερικού τύπου) ή μερική γαστρεκτομή ± βιοψία λεμφαδένα-φρουρού."
   },
   {
    "label": "T2–T4 ή N+",
    "html": "Υποχρεωτική διαγνωστική λαπαροσκόπηση με περιτοναϊκή κυτταρολογία (κρίσιμη στον διάχυτο τύπο, λόγω πρώιμης περιτοναϊκής διασποράς) πριν από την προεγχειρητική ΧΘ (χημειοθεραπεία) και τη γαστρεκτομή."
   }
  ],
  "find": "Εικόνα Βιβλίου 4: Fischer’s Mastery of Surgery, 7th Edition (2019), Part 7 — Figure 88.1 («Algorithm for the diagnosis, staging, and treatment of gastric cancer»).",
  "keywords": [
   "Algorithm for the diagnosis, staging, and treatment of gastric cancer"
  ],
  "sourceHint": "Fischer’s Mastery of Surgery 7th, Figure 88.1",
  "file": "images/AP09_IMG_06.jpg",
  "width": 80
 },
 "AP10_IMG_01": {
  "code": "AP10_IMG_01",
  "section": "AP10",
  "title": "Παθολογοανατομική ταξινόμηση Borrmann με βάση την αδρή εικόνα.",
  "analysis": "Σχηματική εγκάρσια διατομή του γαστρικού τοιχώματος (βλεννογόνος, υποβλεννογόνιος, ιδίως μυϊκός χιτώνας, ορογόνος) με τα τέσσερα πρότυπα ανάπτυξης.",
  "panels": [
   {
    "label": "Type 1 (protruded)",
    "html": "Εξωφυτική, παχιά μάζα ευρείας βάσης που προβάλλει έντονα στον αυλό και διηθεί το ανώτερο τμήμα του τοιχώματος με σαφή όρια."
   },
   {
    "label": "Type 2 (μυκητοειδής / περιγεγραμμένο έλκος)",
    "html": "Εξελκωμένος κρατήρας με παχιά, επηρμένα, απότομα αφοριζόμενα χείλη, που φτάνει ως τον μυϊκό χιτώνα."
   },
   {
    "label": "Type 3 (depressed/ulcerating)",
    "html": "Βαθύ έλκος με βάση και ασαφή, διηθημένα όρια που επεκτείνονται ανώμαλα μέσα στον μυϊκό χιτώνα."
   },
   {
    "label": "Type 4 (διάχυτος)",
    "html": "Εκτεταμένη, επίπεδη πάχυνση και διήθηση κατά μήκος του υποβλεννογόνιου και του μυϊκού, χωρίς εξωφυτικό όγκο ή βαθύ κρατήρα."
   }
  ],
  "find": "Εικόνα Βιβλίου 1: Sabiston Textbook of Surgery, 21st Edition (2022), Part 3 — Κεφάλαιο 49 («Stomach»), FIG. 49.20 («Borrmann pathologic classification of gastric cancer based on gross appearance», από Iriyama K. et al., Arch Surg. 1989).",
  "keywords": [
   "Borrmann pathologic classification",
   "gross appearance",
   "Iriyama"
  ],
  "sourceHint": "Sabiston Textbook of Surgery 21st, FIG. 49.20",
  "file": "images/AP10_IMG_01.jpg",
  "width": 80
 },
 "AP10_IMG_02": {
  "code": "AP10_IMG_02",
  "section": "AP10",
  "title": "Σχηματική ταξινόμηση Borrmann (ενδοσκοπικό σύγγραμμα).",
  "analysis": "Σχηματική απόδοση των τύπων I–IV, ως εισαγωγή στις ενδοσκοπικές εικόνες που ακολουθούν.",
  "panels": [],
  "find": "Εικόνα Βιβλίου 2: Gastroenterological Endoscopy, 2nd Edition (2010), Part 2 — Κεφάλαιο 43, Fig. 43.87 (Σχηματική ταξινόμηση Borrmann), Fig. 43.88 (Borrmann Type I), Fig. 43.89 (Borrmann Type II), Fig. 43.90 (Borrmann Type III) & Fig. 43.91a–c (Borrmann Type IV — limited & diffuse linitis plastica), και Atlas of Diagnostic Endoscopy, 3rd Ed. (2020) — Figures 9.28–9.31.",
  "keywords": [
   "Borrmann classification",
   "schematic"
  ],
  "sourceHint": "Gastroenterological Endoscopy 2nd, Fig. 43.87",
  "file": "images/AP10_IMG_02.jpg",
  "width": 46
 },
 "AP10_IMG_03": {
  "code": "AP10_IMG_03",
  "section": "AP10",
  "title": "Borrmann τύπος I στην ενδοσκόπηση.",
  "analysis": "Μεγάλη, λοβωτή, πολυποειδής μάζα που προβάλλει στον αυλό του άντρου/πυλωρού, με εύθρυπτη, υπεραιμική επιφάνεια και σαφή διαχωρισμό από τον γειτονικό υγιή βλεννογόνο.",
  "panels": [],
  "find": "Εικόνα Βιβλίου 2: Gastroenterological Endoscopy, 2nd Edition (2010), Part 2 — Κεφάλαιο 43, Fig. 43.87 (Σχηματική ταξινόμηση Borrmann), Fig. 43.88 (Borrmann Type I), Fig. 43.89 (Borrmann Type II), Fig. 43.90 (Borrmann Type III) & Fig. 43.91a–c (Borrmann Type IV — limited & diffuse linitis plastica), και Atlas of Diagnostic Endoscopy, 3rd Ed. (2020) — Figures 9.28–9.31.",
  "keywords": [
   "Borrmann Type I",
   "polypoid"
  ],
  "sourceHint": "Gastroenterological Endoscopy 2nd, Fig. 43.88",
  "file": "images/AP10_IMG_03.jpg",
  "width": 46
 },
 "AP10_IMG_04": {
  "code": "AP10_IMG_04",
  "section": "AP10",
  "title": "Borrmann τύπος II στην ενδοσκόπηση.",
  "analysis": "Ογκώδης, περιγεγραμμένη εξελκωμένη βλάβη με επηρμένα, οζώδη χείλη («δίκην αναχώματος») και κεντρικό νεκρωτικό έλκος, που σταματά απότομα στην περιφέρεια.",
  "panels": [],
  "find": "Εικόνα Βιβλίου 2: Gastroenterological Endoscopy, 2nd Edition (2010), Part 2 — Κεφάλαιο 43, Fig. 43.87 (Σχηματική ταξινόμηση Borrmann), Fig. 43.88 (Borrmann Type I), Fig. 43.89 (Borrmann Type II), Fig. 43.90 (Borrmann Type III) & Fig. 43.91a–c (Borrmann Type IV — limited & diffuse linitis plastica), και Atlas of Diagnostic Endoscopy, 3rd Ed. (2020) — Figures 9.28–9.31.",
  "keywords": [
   "Borrmann Type II",
   "fungating"
  ],
  "sourceHint": "Gastroenterological Endoscopy 2nd, Fig. 43.89",
  "file": "images/AP10_IMG_04.jpg",
  "width": 46
 },
 "AP10_IMG_05": {
  "code": "AP10_IMG_05",
  "section": "AP10",
  "title": "Borrmann τύπος III στην ενδοσκόπηση.",
  "analysis": "Ανώμαλο, ακανόνιστο έλκος με αιμορραγική βάση και παχιά, άκαμπτα χείλη που χάνονται σταδιακά μέσα στο οιδηματώδες, διηθημένο τοίχωμα.",
  "panels": [],
  "find": "Εικόνα Βιβλίου 2: Gastroenterological Endoscopy, 2nd Edition (2010), Part 2 — Κεφάλαιο 43, Fig. 43.87 (Σχηματική ταξινόμηση Borrmann), Fig. 43.88 (Borrmann Type I), Fig. 43.89 (Borrmann Type II), Fig. 43.90 (Borrmann Type III) & Fig. 43.91a–c (Borrmann Type IV — limited & diffuse linitis plastica), και Atlas of Diagnostic Endoscopy, 3rd Ed. (2020) — Figures 9.28–9.31.",
  "keywords": [
   "Borrmann Type III",
   "ulcerating infiltrating"
  ],
  "sourceHint": "Gastroenterological Endoscopy 2nd, Fig. 43.90",
  "file": "images/AP10_IMG_05.jpg",
  "width": 46
 },
 "AP10_IMG_06": {
  "code": "AP10_IMG_06",
  "section": "AP10",
  "title": "Borrmann τύπος IV: περιορισμένη και διάχυτη linitis plastica.",
  "analysis": "Η ενδοσκοπική εικόνα του διάχυτα διηθητικού καρκίνου.",
  "panels": [
   {
    "label": "a",
    "html": "Περιορισμένη linitis plastica."
   },
   {
    "label": "b, c",
    "html": "Διάχυτη linitis plastica: παχιές, οζώδεις, άκαμπτες πτυχές που <b>δεν επιπεδώνονται</b> με την εμφύσηση αέρα, στενός αυλός, βλεννογόνος με εστιακή υπεραιμία χωρίς βαθιά εξέλκωση."
   }
  ],
  "find": "Εικόνα Βιβλίου 2: Gastroenterological Endoscopy, 2nd Edition (2010), Part 2 — Κεφάλαιο 43, Fig. 43.87 (Σχηματική ταξινόμηση Borrmann), Fig. 43.88 (Borrmann Type I), Fig. 43.89 (Borrmann Type II), Fig. 43.90 (Borrmann Type III) & Fig. 43.91a–c (Borrmann Type IV — limited & diffuse linitis plastica), και Atlas of Diagnostic Endoscopy, 3rd Ed. (2020) — Figures 9.28–9.31.",
  "keywords": [
   "Borrmann Type IV",
   "linitis plastica",
   "limited",
   "diffuse"
  ],
  "sourceHint": "Gastroenterological Endoscopy 2nd, Fig. 43.91",
  "file": "images/AP10_IMG_06.jpg",
  "width": 80
 },
 "AP10_IMG_07": {
  "code": "AP10_IMG_07",
  "section": "AP10",
  "title": "Προχωρημένος γαστρικός καρκίνος: ενδοσκοπικές εικόνες τύπων I–III (άτλαντας).",
  "analysis": "Συμπληρωματικές ενδοσκοπικές εικόνες: πολυποειδείς μάζες τύπου I (Figures 9.28 και 9.30), περιγεγραμμένο έλκος τύπου II (Figure 9.31) και ακανόνιστο διηθητικό έλκος τύπου III (Figure 9.29).",
  "panels": [],
  "find": "Εικόνα Βιβλίου 2: Gastroenterological Endoscopy, 2nd Edition (2010), Part 2 — Κεφάλαιο 43, Fig. 43.87 (Σχηματική ταξινόμηση Borrmann), Fig. 43.88 (Borrmann Type I), Fig. 43.89 (Borrmann Type II), Fig. 43.90 (Borrmann Type III) & Fig. 43.91a–c (Borrmann Type IV — limited & diffuse linitis plastica), και Atlas of Diagnostic Endoscopy, 3rd Ed. (2020) — Figures 9.28–9.31.",
  "keywords": [
   "advanced gastric cancer",
   "Borrmann"
  ],
  "sourceHint": "Atlas of Diagnostic Endoscopy 3rd, Figures 9.28–9.31",
  "file": "images/AP10_IMG_07.jpg",
  "width": 80
 },
 "AP10_IMG_08": {
  "code": "AP10_IMG_08",
  "section": "AP10",
  "title": "Γαστρικό αδενοκαρκίνωμα: πολυποειδής μάζα στην αξονική (τύπος I).",
  "analysis": "Εγκάρσια τομή αξονικής κοιλίας με σκιαγραφικό: σαφώς περιγεγραμμένη ενδοαυλική πολυποειδής μάζα στον στόμαχο.",
  "panels": [],
  "find": "Εικόνα Βιβλίου 3: Introduction to Diagnostic Radiology (2014), Part 1 — Fig. C6.1 («Gastric adenocarcinoma», polypoid mass) & Fig. C6.2 («Linitis plastica / water bottle stomach»), και ΑΠΘ Γενική Χειρουργική (2017), Part 2 — Σχ. 26.10 («Κατάταξη κατά Borrmann»).",
  "keywords": [
   "Gastric adenocarcinoma",
   "polypoid mass"
  ],
  "sourceHint": "Introduction to Diagnostic Radiology 2014, Fig. C6.1",
  "file": "images/AP10_IMG_08.jpg",
  "width": 46
 },
 "AP10_IMG_09": {
  "code": "AP10_IMG_09",
  "section": "AP10",
  "title": "Linitis plastica: «στόμαχος δίκην ασκού ύδατος» (τύπος IV).",
  "analysis": "Ο κλασικός «water bottle stomach»: διάχυτη κυκλοτερής στένωση, πάχυνση του τοιχώματος και απώλεια της διατασιμότητας του σώματος και του άντρου, με ακανόνιστες πτυχές.",
  "panels": [],
  "find": "Εικόνα Βιβλίου 3: Introduction to Diagnostic Radiology (2014), Part 1 — Fig. C6.1 («Gastric adenocarcinoma», polypoid mass) & Fig. C6.2 («Linitis plastica / water bottle stomach»), και ΑΠΘ Γενική Χειρουργική (2017), Part 2 — Σχ. 26.10 («Κατάταξη κατά Borrmann»).",
  "keywords": [
   "Linitis plastica",
   "water bottle stomach"
  ],
  "sourceHint": "Introduction to Diagnostic Radiology 2014, Fig. C6.2",
  "file": "images/AP10_IMG_09.jpg",
  "width": 46
 },
 "AP10_IMG_10": {
  "code": "AP10_IMG_10",
  "section": "AP10",
  "title": "Κατάταξη κατά Borrmann (ελληνικό σύγγραμμα).",
  "analysis": "Διδακτική ομαδοποίηση των τεσσάρων τύπων σε δύο κλινικές κατηγορίες: <b>εντοπισμένες</b> μορφές (τύπος I πολυποειδής, τύπος II ελκωτικός) και <b>διηθητικές</b> μορφές (τύπος III ελκωτικός διηθητικός, τύπος IV διάχυτα διηθητικός — πλαστική λινίτιδα).",
  "panels": [],
  "find": "Εικόνα Βιβλίου 3: Introduction to Diagnostic Radiology (2014), Part 1 — Fig. C6.1 («Gastric adenocarcinoma», polypoid mass) & Fig. C6.2 («Linitis plastica / water bottle stomach»), και ΑΠΘ Γενική Χειρουργική (2017), Part 2 — Σχ. 26.10 («Κατάταξη κατά Borrmann»).",
  "keywords": [
   "Κατάταξη κατά Borrmann",
   "Σχ. 26.10"
  ],
  "sourceHint": "ΑΠΘ Γενική Χειρουργική 2017, Σχ. 26.10",
  "file": "images/AP10_IMG_10.jpg",
  "width": 60
 },
 "AP10_IMG_11": {
  "code": "AP10_IMG_11",
  "section": "AP10",
  "title": "Ενδοσκοπικός υπερηχογράφος σε πεπαχυμένες γαστρικές πτυχές: γαστρίτιδα μεγάλων πτυχών ή linitis plastica/λέμφωμα.",
  "analysis": "Όταν η ενδοσκόπηση δείχνει γιγάντιες πτυχές χωρίς σαφές έλκος και οι επιφανειακές βιοψίες είναι αρνητικές, ο EUS (ενδοσκοπικός υπέρηχος, endoscopic ultrasound) ξεχωρίζει αμέσως τις καλοήθεις παθήσεις από τη linitis plastica.",
  "panels": [
   {
    "label": "Νόσος Ménétrier (Fig. 22.53)",
    "html": "Η πάχυνση περιορίζεται <b>μόνο στις δύο έσω (βλεννογόνιες) στιβάδες</b>."
   },
   {
    "label": "Borrmann IV (και λέμφωμα)",
    "html": "Προσβάλλονται οι <b>βαθύτερες ή όλες</b> οι στιβάδες, με διαταραχή ή καταστροφή της στιβαδικής αρχιτεκτονικής."
   }
  ],
  "find": "Εικόνα Βιβλίου 4: Gastroenterological Endoscopy, 2nd Ed. (2010), Part 1 — Fig. 22.53 & Ενότητα EUS επί πεπαχυμένων πτυχών («Large-fold gastritis vs Linitis plastica / Lymphoma»).",
  "keywords": [
   "Large-fold gastritis",
   "Linitis plastica",
   "Lymphoma",
   "Ménétrier",
   "EUS"
  ],
  "sourceHint": "Gastroenterological Endoscopy 2nd, Fig. 22.53",
  "file": "images/AP10_IMG_11.jpg",
  "width": 60
 },
 "AP11_IMG_01": {
  "code": "AP11_IMG_01",
  "section": "AP11",
  "title": "Λεμφαδενικοί σταθμοί του στομάχου: περιγαστρικοί (D1, 1–6) και περιοχικοί (D2/D3, 7–16).",
  "analysis": "Τα δύο ανατομικά σχήματα της χαρτογράφησης JGCA (Ιαπωνική Εταιρεία Γαστρικού Καρκίνου, Japanese Gastric Cancer Association).",
  "panels": [
   {
    "label": "A — περιγαστρικοί σταθμοί 1–6",
    "html": "Ο στόμαχος στη θέση του με τους σταθμούς σε κύκλους: 1 δεξιοί παρακαρδιακοί · 2 αριστεροί παρακαρδιακοί · 3 ελάσσονος τόξου · 4sa βραχέων γαστρικών · 4sb αριστερών γαστροεπιπλοϊκών · 4d δεξιών γαστροεπιπλοϊκών · 5 υπερπυλωρικοί · 6 υποπυλωρικοί."
   },
   {
    "label": "B — σταθμοί 7–16",
    "html": "Με τον άπω στόμαχο ανασηκωμένο: 7 αριστερή γαστρική · 8 κοινή ηπατική · 9 κοιλιακός άξονας · 10 πύλη του σπλήνα · 11 σπληνική αρτηρία στο άνω χείλος του παγκρέατος · 12 ηπατοδωδεκαδακτυλικός σύνδεσμος · 13 οπισθοπαγκρεατικοί · 14 άνω μεσεντέρια αγγεία · 15 μέσα κολικά · 16 παρααορτικοί."
   }
  ],
  "find": "Εικόνα Βιβλίου 1: Fischer’s Mastery of Surgery, 7th Edition (2019), Part 7 — Figure 88.2 (A, B) («Lymph node stations including (A) the perigastric, or D1, lymph nodes (stations 1 to 6) and (B) the regional, or D2 and D3, lymph nodes (stations 7 to 16)»).",
  "keywords": [
   "Lymph node stations",
   "perigastric",
   "regional",
   "D1",
   "D2"
  ],
  "sourceHint": "Fischer’s Mastery of Surgery 7th, Figure 88.2",
  "file": "images/AP11_IMG_01.jpg",
  "width": 80
 },
 "AP11_IMG_02": {
  "code": "AP11_IMG_02",
  "section": "AP11",
  "title": "Υποπυλωρικός καθαρισμός (σταθμός 6).",
  "analysis": "Με το επίπλουν και τον στόμαχο ανασηκωμένα, απολίνωση της δεξιάς γαστροεπιπλοϊκής φλέβας στη συμβολή της με το γαστροκολικό στέλεχος (Henle) και en bloc παρασκευή των (πράσινων) λεμφαδένων του σταθμού 6 προς τα πάνω, μαζί με το παρασκεύασμα (A, B).",
  "panels": [],
  "find": "Εικόνα Βιβλίου 2: Fischer’s Mastery of Surgery, 7th Edition (2019), Part 7 — Figure 88.6 (A, B) (Σταθμός 6), Figure 88.7 (Σταθμός 5) & Figure 88.9 (A, B) («The D2 lymphadenectomy» — σταθμοί 7, 8, 9, 10, 11, 12).",
  "keywords": [
   "station 6",
   "infrapyloric",
   "gastrocolic trunk of Henle"
  ],
  "sourceHint": "Fischer’s Mastery of Surgery 7th, Figure 88.6",
  "file": "images/AP11_IMG_02.jpg",
  "width": 46
 },
 "AP11_IMG_03": {
  "code": "AP11_IMG_03",
  "section": "AP11",
  "title": "Υπερπυλωρικός καθαρισμός (σταθμός 5).",
  "analysis": "Απολίνωση της δεξιάς γαστρικής αρτηρίας και ενσωμάτωση των λεμφαδένων του σταθμού 5 στο παρασκεύασμα.",
  "panels": [],
  "find": "Εικόνα Βιβλίου 2: Fischer’s Mastery of Surgery, 7th Edition (2019), Part 7 — Figure 88.6 (A, B) (Σταθμός 6), Figure 88.7 (Σταθμός 5) & Figure 88.9 (A, B) («The D2 lymphadenectomy» — σταθμοί 7, 8, 9, 10, 11, 12).",
  "keywords": [
   "station 5",
   "suprapyloric",
   "right gastric artery"
  ],
  "sourceHint": "Fischer’s Mastery of Surgery 7th, Figure 88.7",
  "file": "images/AP11_IMG_03.jpg",
  "width": 46
 },
 "AP11_IMG_04": {
  "code": "AP11_IMG_04",
  "section": "AP11",
  "title": "Η λεμφαδενεκτομή D2 (κεντρικός καθαρισμός).",
  "analysis": "Μετά τη διατομή του δωδεκαδακτύλου, λεπτομερές έγχρωμο σχέδιο με τους (πράσινους) σταθμούς 12 (ηπατοδωδεκαδακτυλικός σύνδεσμος), 8 (κοινή ηπατική), 9 (κοιλιακός άξονας), 7 (αριστερή γαστρική), 11 (άνω χείλος του παγκρέατος, σπληνική αρτηρία) και 10 (πύλη του σπλήνα, με διατήρηση του σπλήνα) (A, B).",
  "panels": [],
  "find": "Εικόνα Βιβλίου 2: Fischer’s Mastery of Surgery, 7th Edition (2019), Part 7 — Figure 88.6 (A, B) (Σταθμός 6), Figure 88.7 (Σταθμός 5) & Figure 88.9 (A, B) («The D2 lymphadenectomy» — σταθμοί 7, 8, 9, 10, 11, 12).",
  "keywords": [
   "The D2 lymphadenectomy",
   "stations 7 8 9 10 11 12"
  ],
  "sourceHint": "Fischer’s Mastery of Surgery 7th, Figure 88.9",
  "file": "images/AP11_IMG_04.jpg",
  "width": 80
 },
 "AP11_IMG_05": {
  "code": "AP11_IMG_05",
  "section": "AP11",
  "title": "Ανατομικοί σταθμοί κατά JGCA (Ιαπωνική Εταιρεία Γαστρικού Καρκίνου, Japanese Gastric Cancer Association · 14η έκδοση).",
  "analysis": "Η επίσημη αγγειοτοπογραφική χαρτογράφηση: (a) επιφανειακοί σταθμοί 1–6 · (b) εν τω βάθει σταθμοί 7, 8a, 8p, 9, 11p, 11d, 12a, 13, 14v πάνω στη σπληνική, στην κοινή ηπατική και στα άνω μεσεντέρια αγγεία.",
  "panels": [],
  "find": "Εικόνα Βιβλίου 3: Chassin’s Operative Strategy in General Surgery (2014), Part 1 — Fig. 37.3 (a, b) (Ανατομικοί σταθμοί κατά JGCA 14th ed. Table 5) & Cameron’s Current Surgical Therapy, 14th Ed. (2023), Part 1 — FIG. 4 («Proximal gastrectomy» — λεμφαδενικοί σταθμοί).",
  "keywords": [
   "JGCA stations",
   "Table 5",
   "lymph node stations"
  ],
  "sourceHint": "Chassin’s Operative Strategy in General Surgery 2014, Fig. 37.3",
  "file": "images/AP11_IMG_05.jpg",
  "width": 80
 },
 "AP11_IMG_06": {
  "code": "AP11_IMG_06",
  "section": "AP11",
  "title": "Εγγύς γαστρεκτομή: λεμφαδενικοί σταθμοί.",
  "analysis": "Σε επιλεγμένους μικρούς όγκους κοντά στη GEJ (γαστροοισοφαγική συμβολή, gastroesophageal junction), η διακεκομμένη γραμμή εκτομής περιλαμβάνει τους σκιασμένους σταθμούς (κατά JGCA [Ιαπωνική Εταιρεία Γαστρικού Καρκίνου, Japanese Gastric Cancer Association] 1, 2, 3a, 4sa, 4sb, 7–9, 11p) και αφήνει ανέπαφους τους υπερπυλωρικούς (5) και υποπυλωρικούς (6), που σπάνια προσβάλλονται στους εγγύς πρώιμους όγκους.",
  "panels": [],
  "find": "Εικόνα Βιβλίου 3: Chassin’s Operative Strategy in General Surgery (2014), Part 1 — Fig. 37.3 (a, b) (Ανατομικοί σταθμοί κατά JGCA 14th ed. Table 5) & Cameron’s Current Surgical Therapy, 14th Ed. (2023), Part 1 — FIG. 4 («Proximal gastrectomy» — λεμφαδενικοί σταθμοί).",
  "keywords": [
   "Proximal gastrectomy",
   "lymph node stations"
  ],
  "sourceHint": "Cameron Current Surgical Therapy 14th, FIG. 4",
  "file": "images/AP11_IMG_06.jpg",
  "width": 60
 },
 "AP11_IMG_07": {
  "code": "AP11_IMG_07",
  "section": "AP11",
  "title": "Διεγχειρητική χαρτογράφηση με πράσινο της ινδοκυανίνης (ICG) στη λαπαροσκοπική D2.",
  "analysis": "Στο γυμνό μάτι (a) οι λεμφαδένες καλύπτονται από λίπος· στις φθορίζουσες λειτουργίες CLARA (b) και SPECTA (c) τα λεμφαγγεία και οι σταθμοί διαγράφονται με έντονη αντίθεση (μαύρο βέλος) → πλήρης en bloc καθαρισμός χωρίς τραυματισμό των αγγείων.",
  "panels": [],
  "find": "Εικόνα Βιβλίου 4: Atlas of Laparoscopic Gastrectomy for Gastric Cancer (2019) — Fig. 1.25 (a–c) («ICG imaging showing gastric peripheral LNs and lymphangion»).",
  "keywords": [
   "ICG imaging",
   "gastric peripheral LNs",
   "lymphangion"
  ],
  "sourceHint": "Atlas of Laparoscopic Gastrectomy for Gastric Cancer 2019, Fig. 1.25",
  "file": "images/AP11_IMG_07.jpg",
  "width": 80
 },
 "AP12_IMG_01": {
  "code": "AP12_IMG_01",
  "section": "AP12",
  "title": "Ταξινόμηση του πρώιμου γαστρικού καρκίνου κατά την Ιαπωνική Εταιρεία Γαστρεντερικής Ενδοσκόπησης.",
  "analysis": "Σχηματικά, σε εγκάρσια διατομή βλεννογόνου και υποβλεννογονίου, οι τρεις κατηγορίες του τύπου 0: (1) προέχων (protruded), (2) επιφανειακός με τις υποκατηγορίες (a) επηρμένος, (b) επίπεδος, (c) εμβυθισμένος και (3) εξελκωμένος (excavated)· ταυτόχρονα διαχωρίζεται το βλεννογόνιο βάθος (τύπος M) από την υποβλεννογόνια διήθηση (τύπος SM).",
  "panels": [],
  "find": "Εικόνα Βιβλίου 1: Gastroenterological Endoscopy, 2nd Edition (2010), Part 2 — Fig. 43.80 («The classification of early gastric cancers according to the Japanese Society for Gastrointestinal Endoscopy»), Fig. 43.81 (a, b) («Early gastric cancer, type 1 and types 2a and 2b») & Fig. 43.82 («The malignant cycle of gastric ulceration, according to Sakita et al.»).",
  "keywords": [
   "classification of early gastric cancers",
   "Japanese Society for Gastrointestinal Endoscopy"
  ],
  "sourceHint": "Gastroenterological Endoscopy 2nd, Fig. 43.80",
  "file": "images/AP12_IMG_01.jpg",
  "width": 80
 },
 "AP12_IMG_02": {
  "code": "AP12_IMG_02",
  "section": "AP12",
  "title": "Πρώιμος γαστρικός καρκίνος: τύπος 1 και τύποι 2a και 2b (ενδοσκόπηση).",
  "analysis": "Κλινικές ενδοσκοπικές εικόνες πρώιμου γαστρικού καρκίνου: (a) προέχων τύπος 1 · (b) συνδυασμένοι επιφανειακοί τύποι 2a και 2b.",
  "panels": [],
  "find": "Εικόνα Βιβλίου 1: Gastroenterological Endoscopy, 2nd Edition (2010), Part 2 — Fig. 43.80 («The classification of early gastric cancers according to the Japanese Society for Gastrointestinal Endoscopy»), Fig. 43.81 (a, b) («Early gastric cancer, type 1 and types 2a and 2b») & Fig. 43.82 («The malignant cycle of gastric ulceration, according to Sakita et al.»).",
  "keywords": [
   "Early gastric cancer type 1",
   "types 2a and 2b"
  ],
  "sourceHint": "Gastroenterological Endoscopy 2nd, Fig. 43.81",
  "file": "images/AP12_IMG_02.jpg",
  "width": 46
 },
 "AP12_IMG_03": {
  "code": "AP12_IMG_03",
  "section": "AP12",
  "title": "Ο «κακοήθης κύκλος» της γαστρικής εξέλκωσης κατά Sakita.",
  "analysis": "Σχηματική απόδοση της κυκλικής μετάβασης ανάμεσα στην ελκωτική φάση (0-III) και στη φάση επούλωσης (0-IIc) ενός πρώιμου καρκίνου.",
  "panels": [],
  "find": "Εικόνα Βιβλίου 1: Gastroenterological Endoscopy, 2nd Edition (2010), Part 2 — Fig. 43.80 («The classification of early gastric cancers according to the Japanese Society for Gastrointestinal Endoscopy»), Fig. 43.81 (a, b) («Early gastric cancer, type 1 and types 2a and 2b») & Fig. 43.82 («The malignant cycle of gastric ulceration, according to Sakita et al.»).",
  "keywords": [
   "malignant cycle of gastric ulceration",
   "Sakita"
  ],
  "sourceHint": "Gastroenterological Endoscopy 2nd, Fig. 43.82",
  "file": "images/AP12_IMG_03.jpg",
  "width": 46
 },
 "AP12_IMG_04": {
  "code": "AP12_IMG_04",
  "section": "AP12",
  "title": "Πρώιμος γαστρικός καρκίνος 0-IIa + IIc στο έλασσον τόξο του μέσου στομάχου.",
  "analysis": "Η διαγνωστική προσέγγιση ενδοβλεννογόνιου καρκίνου 10 mm σε τέσσερις διαδοχικές εικόνες.",
  "panels": [
   {
    "label": "a — λευκό φως",
    "html": "Ελαφρώς επηρμένη επίπεδη βλάβη (κίτρινα βέλη) με ελαφρώς ερυθρό, εμβυθισμένο κέντρο."
   },
   {
    "label": "b — indigo carmine",
    "html": "Η χρωστική τονίζει την τοπογραφία και οριοθετεί σαφώς τα πλάγια όρια και την κεντρική εμβύθιση."
   },
   {
    "label": "c — NBI",
    "html": "Το εμβυθισμένο τμήμα (IIc) φαίνεται ως καφεοειδής (brownish) περιοχή."
   },
   {
    "label": "d — NBI με μεγέθυνση",
    "html": "Ακριβής αναγνώριση της γραμμής οριοθέτησης (demarcation line) ανάμεσα σε φυσιολογικό και καρκινικό βλεννογόνο, με βάση το αγγειακό και το αδενικό πρότυπο."
   }
  ],
  "find": "Εικόνα Βιβλίου 2: Gastroenterological Endoscopy, 2nd Edition (2010), Part 1 — Fig. 30.1 (a–d) («A lesion in a patient with early gastric cancer located in the lesser curvature of the mid-region of the stomach» — grade 0 IIa + IIc)",
  "keywords": [
   "early gastric cancer",
   "lesser curvature",
   "0 IIa + IIc",
   "NBI",
   "indigo carmine"
  ],
  "sourceHint": "Gastroenterological Endoscopy 2nd, Fig. 30.1",
  "file": "images/AP12_IMG_04.jpg",
  "width": 80
 },
 "AP12_IMG_05": {
  "code": "AP12_IMG_05",
  "section": "AP12",
  "title": "Ενδοσκοπικός υπερηχογράφος: φυσιολογικός στόμαχος, πρώιμος καρκίνος T1N0 και προχωρημένος T3N1.",
  "analysis": "Οι 5 εναλλασσόμενες υπερηχογενείς/υποηχογενείς στιβάδες του φυσιολογικού τοιχώματος (A)· πρώιμος καρκίνος T1N0 στις τρεις έσω στιβάδες (βλεννογόνος, υποβλεννογόνιος) με ακέραιη την 4η (μυϊκός χιτώνας) (B)· σε αντιδιαστολή, προχωρημένος T3N1 (C).",
  "panels": [],
  "find": "Εικόνα Βιβλίου 3: Sabiston Textbook of Surgery, 21st Edition (2022), Part 3 — FIG. 49.23 (A–C) (EUS σταδιοποίηση), FIG. 49.24 («Endoscopic mucosal resection by strip biopsy») & FIG. 49.25 (Ενδοσκοπική υποβλεννογόνια διατομή — ESD).",
  "keywords": [
   "Endoscopic ultrasound",
   "T1N0",
   "T3N1"
  ],
  "sourceHint": "Sabiston Textbook of Surgery 21st, FIG. 49.23",
  "file": "images/AP12_IMG_05.jpg",
  "width": 80
 },
 "AP12_IMG_06": {
  "code": "AP12_IMG_06",
  "section": "AP12",
  "title": "Ενδοσκοπική βλεννογονεκτομή με την τεχνική «strip biopsy» (EMR).",
  "analysis": "Τέσσερα διαδοχικά σχήματα: (1) υποβλεννογόνια έγχυση φυσιολογικού ορού για ανύψωση της βλάβης · (2–3) έλξη της κορυφής με λαβίδα και τοποθέτηση βρόχου στη βάση · (4) ηλεκτροδιαθερμική εκτομή.",
  "panels": [],
  "find": "Εικόνα Βιβλίου 3: Sabiston Textbook of Surgery, 21st Edition (2022), Part 3 — FIG. 49.23 (A–C) (EUS σταδιοποίηση), FIG. 49.24 («Endoscopic mucosal resection by strip biopsy») & FIG. 49.25 (Ενδοσκοπική υποβλεννογόνια διατομή — ESD).",
  "keywords": [
   "Endoscopic mucosal resection",
   "strip biopsy"
  ],
  "sourceHint": "Sabiston Textbook of Surgery 21st, FIG. 49.24",
  "file": "images/AP12_IMG_06.jpg",
  "width": 60
 },
 "AP12_IMG_07": {
  "code": "AP12_IMG_07",
  "section": "AP12",
  "title": "Η διαδικασία της ενδοσκοπικής υποβλεννογόνιας διατομής (ESD [ενδοσκοπική υποβλεννογόνια διατομή, endoscopic submucosal dissection]) σε πρώιμο καρκίνο 0-IIa + IIc.",
  "analysis": "Οκτώ έγχρωμες ενδοσκοπικές εικόνες ESD σε βλάβη του ελάσσονος τόξου του άντρου.",
  "panels": [
   {
    "label": "A, B",
    "html": "Εντοπισμός της βλάβης IIa + IIc · ψεκασμός με indigo carmine."
   },
   {
    "label": "C",
    "html": "Περιμετρική σήμανση (marking dots) 5 mm έξω από τα όρια."
   },
   {
    "label": "D",
    "html": "Υποβλεννογόνια έγχυση (φυσιολογικός ορός / αδρεναλίνη / indigo carmine) και κυκλοτερής τομή του βλεννογόνου."
   },
   {
    "label": "E, F",
    "html": "Διατομή του υποβλεννογόνιου ιστού κάτω από τη βλάβη με ηλεκτροχειρουργικό μαχαιρίδιο (insulation-tipped knife)."
   },
   {
    "label": "G, H",
    "html": "Το τεχνητό έλκος μετά την εκτομή · το ενιαίο (en bloc) παρασκεύασμα."
   }
  ],
  "find": "Εικόνα Βιβλίου 3: Sabiston Textbook of Surgery, 21st Edition (2022), Part 3 — FIG. 49.24 («Endoscopic mucosal resection by strip biopsy») & FIG. 49.25 (A–H) («Procedure of endoscopic submucosal dissection» of a IIa + IIc early gastric cancer), και Gastroenterological Endoscopy (2010), Part 2 — Fig. 43.86 (a–d).",
  "keywords": [
   "Procedure of endoscopic submucosal dissection",
   "IIa + IIc"
  ],
  "sourceHint": "Sabiston Textbook of Surgery 21st, FIG. 49.25",
  "file": "images/AP12_IMG_07.jpg",
  "width": 80
 },
 "AP12_IMG_08": {
  "code": "AP12_IMG_08",
  "section": "AP12",
  "title": "Τα στάδια της ESD (ενδοσκοπική υποβλεννογόνια διατομή, endoscopic submucosal dissection): από την ανύψωση ως την πλήρη αποκόλληση.",
  "analysis": "Τέσσερα στάδια (a–d): από την ανύψωση της βλάβης έως την πλήρη αποκόλλησή της από τον μυϊκό χιτώνα.",
  "panels": [],
  "find": "Εικόνα Βιβλίου 3: Sabiston Textbook of Surgery, 21st Edition (2022), Part 3 — FIG. 49.24 («Endoscopic mucosal resection by strip biopsy») & FIG. 49.25 (A–H) («Procedure of endoscopic submucosal dissection» of a IIa + IIc early gastric cancer), και Gastroenterological Endoscopy (2010), Part 2 — Fig. 43.86 (a–d).",
  "keywords": [
   "endoscopic submucosal dissection",
   "steps"
  ],
  "sourceHint": "Gastroenterological Endoscopy 2nd, Fig. 43.86",
  "file": "images/AP12_IMG_08.jpg",
  "width": 60
 },
 "AP12_IMG_09": {
  "code": "AP12_IMG_09",
  "section": "AP12",
  "title": "Πρώιμος γαστρικός καρκίνος T1 με μικροκαθετήρα EUS (ενδοσκοπικός υπέρηχος, endoscopic ultrasound · 20 MHz).",
  "analysis": "Ο υψίσυχνος μικροκαθετήρας δίνει καλύτερη ευκρίνεια των επιφανειακών στιβάδων από τον συμβατικό EUS και βοηθά να ξεχωρίσει η βλεννογόνια (T1a) από την υποβλεννογόνια (T1b) διήθηση πριν από την ενδοσκοπική εκτομή.",
  "panels": [],
  "find": "Εικόνα Βιβλίου 4: Endoscopic Ultrasound: An Introductory Manual and Atlas (2011), Part 1 — Fig. 13.19 («T1 gastric cancer, imaged with an EUS miniprobe» — 20 MHz) & Atlas of Diagnostic Endoscopy, 3rd Ed. (2020), Part 2 — Figure 9.32 (a, b) («Superficial spreading carcinoma involving the body and antrum»).",
  "keywords": [
   "T1 gastric cancer",
   "EUS miniprobe",
   "20 MHz"
  ],
  "sourceHint": "Endoscopic Ultrasound: An Introductory Manual and Atlas 2011, Fig. 13.19",
  "file": "images/AP12_IMG_09.jpg",
  "width": 46
 },
 "AP12_IMG_10": {
  "code": "AP12_IMG_10",
  "section": "AP12",
  "title": "Επιφανειακά επεκτεινόμενο καρκίνωμα στο σώμα και στο άντρο.",
  "analysis": "Επιφανειακό καρκίνωμα που καταλαμβάνει εκτεταμένη περιοχή του σώματος και του άντρου (a, b)· λόγω μεγέθους ξεπερνά τα όρια της EMR (ενδοσκοπική βλεννογονεκτομή, endoscopic mucosal resection) και χρειάζεται ESD (ενδοσκοπική υποβλεννογόνια διατομή, endoscopic submucosal dissection · αν πληροί τα διευρυμένα κριτήρια) ή χειρουργείο.",
  "panels": [],
  "find": "Εικόνα Βιβλίου 4: Endoscopic Ultrasound: An Introductory Manual and Atlas (2011), Part 1 — Fig. 13.19 («T1 gastric cancer, imaged with an EUS miniprobe» — 20 MHz) & Atlas of Diagnostic Endoscopy, 3rd Ed. (2020), Part 2 — Figure 9.32 (a, b) («Superficial spreading carcinoma involving the body and antrum»).",
  "keywords": [
   "Superficial spreading carcinoma",
   "body and antrum"
  ],
  "sourceHint": "Atlas of Diagnostic Endoscopy 3rd, Figure 9.32",
  "file": "images/AP12_IMG_10.jpg",
  "width": 46
 },
 "AP12_IMG_11": {
  "code": "AP12_IMG_11",
  "section": "AP12",
  "title": "Επιφανειακός προπυλωρικός καρκίνος και η εικόνα μετά την EMR (ενδοσκοπική βλεννογονεκτομή, endoscopic mucosal resection).",
  "analysis": "(A) Μικρό επιφανειακό προπυλωρικό καρκίνωμα στην ενδοσκόπηση · (B) η περιοχή μετά την πλήρη αφαίρεση με EMR.",
  "panels": [],
  "find": "Εικόνα Βιβλίου 4: Endoscopic Ultrasound: An Introductory Manual and Atlas (2011), Part 1 — Fig. 13.19 («T1 gastric cancer, imaged with an EUS miniprobe» — 20 MHz) & Davidson’s Principles and Practice of Medicine (2014) — Fig. 22.37 (A, B) («Gastric carcinoma — superficial pre-pyloric cancer & appearance after EMR»).",
  "keywords": [
   "superficial pre-pyloric cancer",
   "after EMR"
  ],
  "sourceHint": "Davidson’s Principles and Practice of Medicine 2014, Fig. 22.37",
  "file": "images/AP12_IMG_11.jpg",
  "width": 60
 }
};
if (typeof module !== 'undefined') module.exports = { stomachosData, stomachosImages, stomachosPhotoSlots };
