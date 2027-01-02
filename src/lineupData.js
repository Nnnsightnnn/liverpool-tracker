// ─── Lineup & Formation Data ────────────────────────────────────────────────
// Slot coordinates are percentages (0-100) on a vertical pitch where Liverpool
// attacks UP (y=0 = opposition goal, y=100 = own goal). Each formation declares
// its 11 named slots + the default starting XI (player IDs by slot key).

export const FORMATIONS = {
  "4-3-3": {
    label: "4-3-3",
    slots: {
      GK:  { x: 50, y: 92, role: "GK" },
      LB:  { x: 14, y: 72, role: "DEF" },
      LCB: { x: 36, y: 80, role: "DEF" },
      RCB: { x: 64, y: 80, role: "DEF" },
      RB:  { x: 86, y: 72, role: "DEF" },
      LCM: { x: 26, y: 54, role: "MID" },
      CM:  { x: 50, y: 60, role: "MID" },
      RCM: { x: 74, y: 54, role: "MID" },
      LW:  { x: 18, y: 22, role: "FWD" },
      ST:  { x: 50, y: 14, role: "FWD" },
      RW:  { x: 82, y: 22, role: "FWD" },
    },
    // Tue 20 Oct (morning, matchday): ONE personnel change in all three shapes, Araujo back for Gomez at RB (3-4-3: Araujo RWB, Gomez RCB):
    //   every overnight preview found (SI 1am Tue; Rush The Kop; EFE via Infobae; Liverpool Offside; FutbolFantasy) starts Araujo there. Munoz (knee brace, Sports Mole) held out.
    // Mon 19 Oct (morning): ONE personnel change in all three shapes, Gakpo for Munoz on the right, following Sports Mole (Mon 4.34am) and The Stats Zone (Sun 5.22pm).
    // Sat 17 Oct (evening): all three shapes now point at VILLARREAL AT HOME (UCL, Tue 20 Oct, 8pm) after Brentford 1-2 Liverpool.
    //   Gravenberch in for the injured Szoboszlai, Isak in for Koumas; Frimpong injured. Endo and Chiesa are not UEFA-registered (SI, 4 Sep).
    // Sat 17 Oct (morning): all three shapes pointed at BRENTFORD AWAY (PL, 3pm); the notes below are history.
    // IDs from playerData.js. This 4-3-3 is the backup look; the default is the
    // 4-2-3-1 below. Reviewed Wed Sep 23 (evening; re-checked Wed Oct 7 morning), after Bournemouth 0-1 Liverpool at the
    // Vitality, a third consecutive Premier League clean sheet and a rise from tenth to sixth.
    // Now pointed at Manchester City at home, Sunday 11 October, 4.30pm, Anfield, Sky Sports
    // Main Event, the first fixture after a three-week international break. The XI below is the
    // side that actually started at Bournemouth, per ESPN and the BBC: Alisson; Araujo, Jacquet,
    // Van Dijk, Kerkez; Mac Allister, Szoboszlai; Gakpo, Wirtz, Barcola; Isak (Munoz now replaces Gakpo; Jacquet a hamstring
    // doubt since Mon Oct 5 evening, sent back by France for assessment on Tue Oct 6). One deviation from
    // every published preview: Gakpo took the RIGHT flank and Barcola the left, not the reverse.
    // Out: Ekitike (Achilles, January at the earliest), Bradley (knee, no club date; FotMob now
    // lists early January 2027), Leoni (ACL; Iraola, 15 Oct: group training now in the November break) and
    // Chiesa is no longer out: back with the group on Thu 8 Oct (Liverpool Echo via RotoWire), status doubtful, no minutes yet.
    // Fri 9 Oct (evening): Iraola ruled Isak (thigh) and Gakpo (ankle) OUT of City; both now status injured. Jacquet fit.
    // Sat 10 Oct (morning): Barcola moves to ST and Ngumoha comes in at LW, following Sports Mole, This Is Anfield and Opta Analyst; Koumas to the bench.
    // Sun 11 Oct (evening): City played, lost 0-3. Re-pointed at LASK Linz away (UCL, Wed 14 Oct). Baseline is the XI that started v City:
    //   Koumas ST, Barcola LW, Gravenberch in for Szoboszlai (tight hamstring, out). Rotation likely: four games in ten days (Iraola).
    // Tue 20 Oct (evening): Villarreal played, Liverpool won 4-3 (Sky Sports). Re-pointed at BRIGHTON AT HOME (PL, Sun 25 Oct, 2pm GMT),
    //   following Squawka's Brighton XI (Mon 19 Oct) with Ngumoha for Munoz (not in Tuesday's squad, RotoWire) on the right.
    // Sun 25 Oct (evening): Brighton played, Liverpool won 2-0 (ESPN). Re-pointed at CHELSEA AT HOME (Carabao Cup R4, Wed 28 Oct, 8pm GMT),
    //   following The False 9's Sunday-evening XI: Nyoni for Wirtz (ankle, doubt), Ngumoha left and Barcola right; Gakpo rested.
    // Wed 28 Oct (evening): Chelsea played, Liverpool won 6-5 on penalties after 1-1 (ESPN). Re-pointed at ARSENAL AT HOME (PL, Sun 1 Nov,
    //   4.30pm GMT): the eleven that started v Brighton, which The False 9 (Mon) and OG (Wed) both predict.
    // Thu 29 Oct (evening): unchanged. The False 9 (Thu) keeps the Brighton XI; the Evening Standard has Munoz for Gakpo at LW,
    //   but calls him a doubt, so Gakpo stays. Van Dijk's 72nd-minute exit v Chelsea was managed minutes (Evening Standard via AOL).
    // Sun 1 Nov (evening): Arsenal played, Liverpool lost 0-1 (AP). Re-pointed at Fenerbahçe away, UCL, Wed 4 Nov, 5.45pm GMT. Baseline is the
    //   eleven that started at Anfield (Liverpool FC): Nyoni for Gravenberch. No preview for Istanbul yet; Endo and Chiesa not UEFA-registered.
    // Thu 5 Nov (evening): unchanged in all three shapes. The Evening Standard (via Yahoo, 3.56pm) and Brit Brief (3.08pm) both publish this eleven.
    // Fri 6 Nov (morning): unchanged; the Liverpool Echo's latest XI (via Yahoo) matches.
    // Sun 8 Nov (evening): Palace played, Liverpool won 3-1 (ESPN) with exactly this eleven. Re-pointed at MANCHESTER UNITED AT HOME (PL, Sun 22 Nov,
    //   4.30pm GMT, Sky Sports). No personnel change; Szoboszlai (knee, 'not 100%', ESPN) held in with Nyoni the first alternative.
    // Sun 22 Nov (evening): United played, Liverpool won 4-0 (ESPN). Re-pointed at CLUB BRUGGE AWAY (UCL, Wed 25 Nov, 8pm GMT). Baseline is the eleven
    //   that started v United (Liverpool FC): Ngumoha left and Barcola right for the injured Gakpo. Endo and Chiesa not UEFA-registered (SI).
    // Tue 24 Nov (morning): Kerkez back for Tsimikas at LB in all three shapes; Tuesday's previews (RotoWire; Evening Standard via AOL; Premier League News Now) name the United XI.
    // Wed 25 Nov (morning, matchday): TWO changes in all three shapes, Tsimikas for Kerkez at LB (every XI found this morning) and Frimpong for Araujo at RB
    //   (Sports Mole; The Football Faithful). Szoboszlai and Isak held, as in ESPN's XI; Sports Mole and The Football Faithful prefer Nyoni and Koumas.
    // Wed 25 Nov (evening): Club Brugge played, Liverpool won 3-0 (ESPN). Re-pointed at EVERTON AWAY (PL, Sun 29 Nov, 12pm GMT) on Read Everton's
    //   derby XI (24 Nov): Kerkez, Van Dijk, Mac Allister and Ngumoha in; Munoz (knee, assessed Thursday) and Gakpo (soleus) out.
    // Thu 26 Nov (morning): flanks swapped in all three shapes, Barcola left and Ngumoha right, as Read Everton lists them and as Ngumoha played
    //   after Munoz went off in Bruges (Read Liverpool); The False 9 expects Ngumoha to start whatever Munoz's assessment shows. No personnel change.
    // Fri 27 Nov (morning): ONE change in the back-four shapes, Araujo for Frimpong at RB, as in RotoWire's and The Stats Zone's derby XIs (both 26 Nov,
    //   newer than Read Everton's); the 3-4-3 already has both. Munoz: no structural ligament damage reported (Marca via CaughtOffside), still held out.
    // Fri 27 Nov (evening): no personnel change; Opta Analyst, SI and Khel Now name this eleven. Munoz 'a big knock' (Iraola), not trained Friday, held out.
    // Sun 29 Nov (evening): Everton played, 1-1 (ESPN). Re-pointed at SUNDERLAND AT HOME (PL, Wed 2 Dec, 7.30pm GMT) on the eleven that started the derby
    //   (The False 9; Fantasy Football Scout): ONE change, Frimpong for Araujo at RB, as Araujo's fever kept him on the bench. No Sunderland preview XI yet.
    // Mon 30 Nov (morning): no personnel change. Statz (7am) names this eleven; Starting 11 (00:17) has Araujo at RB and the flanks swapped. Held.
    // Mon 30 Nov (evening): ONE personnel change, Araujo for Frimpong at RB. Every Liverpool XI published on Monday evening (Sports Mole 10.04pm; Football365;
    //   The 4th Official via Yardbarker; The Stats Zone; Khel Now) restores him after the illness; The 4th Official benches Frimpong.
    // Tue 1 Dec (evening): ONE personnel change, Nyoni for Mac Allister. Iraola ruled out Gakpo and Gravenberch and spoke of choosing moments to rest players, citing
    //   Mac Allister (Brit Brief); all three updated Tuesday XIs (SI; Sports Mole; The Hard Tackle) start Nyoni with Araujo at RB.
    // Wed 2 Dec (evening): Sunderland played, Liverpool won 2-1 (Flashscore; Sky Sports). Re-pointed at CHELSEA AWAY (PL, Sat 5 Dec, 12.30pm GMT) on the eleven that
    //   started v Sunderland (Liverpool FC; The False 9): Tsimikas, Nyoni and Munoz in, Kerkez and Barcola out. No Chelsea-week preview yet; confidence Low.
    // Thu 3 Dec (morning): FOUR personnel changes, following FotMob's Saturday XI (the only one published) and Araujo's possible hamstring strain
    //   (Liverpool.com via Yahoo Sports): Kerkez for Tsimikas, Frimpong for Araujo, Mac Allister for Nyoni, Barcola for Munoz on the right.
    // Thu Dec 3 (evening): no personnel change. Five Saturday XIs match ten of eleven; Frimpong held at RB (Opta Analyst) against four that start Araujo (suspected hamstring, Football365).
    // Sat Dec 5 (morning, matchday): no personnel change; every Saturday-morning XI read (The Standard; Brit Brief; Anfield Index via Yahoo Sports) names these eleven.
    // Sat Dec 5 (evening): Chelsea played, Liverpool lost 3-0. Re-pointed at PORTO AT HOME (UCL, Wed 9 Dec, 8pm GMT) on the eleven that started at Stamford Bridge (Liverpool FC):
    //   ONE change from the morning sheet, Munoz for Ngumoha on the left. Mac Allister and Barcola are banned for Leeds, not for Europe. No Porto-week preview yet; confidence Low.
    // Wed Dec 9 (morning, matchday): no personnel change; Van Dijk load-managed on Tuesday but expected to start (Read Liverpool).
    // Tue Dec 8 (evening): TWO personnel changes to match all three Tuesday XIs (The False 9; Evening Standard via Yahoo Sports; Brit Brief): Tsimikas for Kerkez, Nyoni for Szoboszlai.
    // Wed Dec 9 (evening): Porto played, Liverpool lost 1-2. Re-pointed at LEEDS AT HOME (PL, Sat 12 Dec, 3pm GMT). Mac Allister and Barcola banned; Van Dijk back
    //   (Athlon Sports), Isak back up front, Kerkez and Munoz per Forza Football's XI, Szoboszlai into midfield.
    // Thu Dec 10 (morning): no personnel change. Iraola says Van Dijk missed Porto with a swollen knee, not workload (Sports Mole); held at LCB as a minor doubt.
    //   Statz's Thursday XI names these eleven exactly; Squawka's matches except the two suspended players.
    // Fri Dec 11 (morning): no personnel change; RotoWire, Goal and Khel Now all name this eleven, Van Dijk included, ahead of Iraola's 11am presser.
    // Fri Dec 11 (evening): no personnel change; Van Dijk held though 'day to day' after missing Thursday's training (Iraola, Liverpool FC).
    // Sat Dec 12 (morning, matchday): ONE personnel change, Gomez in at RB and Araujo inside for Van Dijk, as in both XIs published after Iraola's
    //   press conference (Last Word On Football; The Hard Tackle, which has Frimpong at RB). Van Dijk stays doubtful, not ruled out.
    // Mon Dec 14 (morning): no personnel change; Van Dijk a major doubt (Sports Mole), Araujo held inside. No named cup preview yet.
    // Tue Dec 15 (morning): THREE personnel changes, Tsimikas, Frimpong and Ngumoha for Kerkez, Gomez and Gakpo, per Sports Mole and The False 9 (both overnight).
    // Thu 17 Dec (morning): Bournemouth played, Liverpool won 4-2 (ESPN). Re-pointed at TOTTENHAM AT HOME (PL, Sat 19 Dec, 5.30pm GMT) on WhoScored's and Statz's eleven.
    // Thu 17 Dec (evening): ONE personnel change, Nyoni for Mac Allister, per Opta Analyst, Sports Mole and Brit Brief (all Thursday). This is now the eleven that started v Leeds.
    // Fri 18 Dec (evening): no personnel change after Iraola's press conference; Van Dijk 'difficult' (Liverpool FC). Sports Mole's evening eleven matches this one exactly.
    // Sat 19 Dec (evening): Tottenham played, Liverpool won 2-1 (Sky Sports; ESPN). Re-pointed at HULL AWAY (PL, Sat 26 Dec, 5.30pm GMT). No preview yet; built from the eleven that
    //   started v Spurs (FotMob; SI) with ONE forced change, Gomez for the suspended Araujo (Goal via 7msport). Szoboszlai held at RB as on Saturday, Mac Allister into the three.
    // Sat 26 Dec (evening): Hull 1-1 Liverpool (Liverpool FC). Re-pointed at ASTON VILLA AWAY (PL, Wed 30 Dec, 8.15pm GMT) on the eleven that started at Hull, which is also Squawka's predicted Liverpool eleven (Squawka).
    // Sun 27 Dec (morning): ONE forced change, Tsimikas for Kerkez, suspended for Villa after his fifth league booking, for simulation, at Hull (Liverpool FC; SI).
    // Tue 29 Dec (morning): ONE personnel change, Araujo for Gomez at LCB, as in The False 9's Tuesday eleven and Monday's Brit Brief and Anfield Index previews.
    // Tue 29 Dec (morning, auditor fix): this 4-3-3 now mirrors The False 9's eleven exactly, Wirtz LW and Ngumoha RW, Munoz out.
    // Tue 29 Dec (evening): unchanged; The False 9's eleven held as the 4-3-3, SI's evening sheet drives the default 4-2-3-1 instead.
    // Wed 30 Dec (morning, matchday): unchanged; Opta Analyst's 4-3-3 (28 Dec) differs only at LW/RW (Ngumoha, Munoz), held on The False 9's sheet.
    // Wed 30 Dec (evening): Aston Villa 2-5 Liverpool (Liverpool FC). Re-pointed at COVENTRY AT HOME (PL, Sat 2 Jan, 3pm GMT) on the Villa Park eleven with TWO changes,
    //   Kerkez back from his ban for Tsimikas, and Ngumoha, on at half-time, on the right for Barcola (replaced on 69', reported injured: Sky Sports; DaveOCKOP).
    // Thu 31 Dec (morning): unchanged; Barcola could not walk unaided (RotoWire) and stays out. Premier League News Now's 4-2-3-1 drives the default shape.
    // Sat 2 Jan (morning, matchday): matched to The False 9's updated eleven (4.08am): Szoboszlai to RB, Wirtz into the three, Ngumoha LW, Chiesa RW; Frimpong to the bench.
    defaultXI: {
      GK: 1, // Alisson (started at Villa Park)
      LB: 7, // Kerkez (ban served; in The False 9's eleven)
      LCB: 29, // Araujo (started at Villa Park)
      RCB: 11, // Jacquet (started at Villa Park)
      RB: 15, // Szoboszlai (The False 9's right-back)
      LCM: 13, // Mac Allister (scored the equaliser at Villa Park)
      CM: 20, // Nyoni (scored at Villa Park)
      RCM: 18, // Wirtz (scored and assisted at Villa Park)
      LW: 25, // Ngumoha (wide left in The False 9's eleven)
      ST: 23, // Isak (started at Villa Park)
      RW: 26, // Chiesa (wide right in The False 9's eleven)
    },

  },

  "4-2-3-1": {
    label: "4-2-3-1",
    slots: {
      GK:  { x: 50, y: 92, role: "GK" },
      LB:  { x: 14, y: 72, role: "DEF" },
      LCB: { x: 36, y: 80, role: "DEF" },
      RCB: { x: 64, y: 80, role: "DEF" },
      RB:  { x: 86, y: 72, role: "DEF" },
      LDM: { x: 38, y: 60, role: "MID" },
      RDM: { x: 62, y: 60, role: "MID" },
      LAM: { x: 22, y: 36, role: "MID" },
      CAM: { x: 50, y: 32, role: "MID" },
      RAM: { x: 78, y: 36, role: "MID" },
      ST:  { x: 50, y: 14, role: "FWD" },
    },
    // The default shape, the 4-2-3-1 Iraola has used in every league game, now pointed at
    // Manchester City at home on Sunday 11 October, 4.30pm at Anfield (Bournemouth beaten 1-0 away
    // on Sep 20 through Isak on 57; Tottenham beaten 3-1 in the Carabao Cup on Sep 15 with ten
    // changes; Fulham drawn 0-0 on Sep 12; Atletico beaten 2-1 on Sep 9; Ipswich beaten 2-0 away on
    // Sep 4; Forest drawn 2-2 on Aug 29; Newcastle drawn 2-2 away on Aug 23). Reviewed Wed Sep 23 (re-checked Tue Oct 6 morning: Jacquet hamstring doubt, Haaland reported fit for City)
    // (evening). The XI below is no longer a prediction assembled from previews: it is the eleven
    // that started at Bournemouth, confirmed by ESPN and the BBC. The one thing every preview got
    // wrong was the front three, where Gakpo played the right and Barcola the left. Substitutions:
    // Munoz for Barcola and Nyoni for Wirtz on 72; Gravenberch for Szoboszlai and Koumas for Isak
    // on 81. Unused: Mamardashvili, Gomez, Tsimikas, Frimpong, Ngumoha. Three weeks of international
    // football now separate this sheet from the fixture it points at, so treat it as a baseline. One
    // slot stays contested: Carragher argued Wirtz should not start at CAM against City, but Iraola
    // has since defended him on Sky Sports and the player replied on Instagram, so the slot holds the
    // incumbent pending October team news rather than flipping on a pundit's call.
    // Sun 11 Oct (evening): re-pointed at LASK Linz away (UCL, Wed 14 Oct, 5.45pm BST) after the 0-3 v City. This is now the XI that
    // STARTED v City (ESPN): Gravenberch in the pivot for Szoboszlai (hamstring), Barcola left, Koumas at nine. Gravenberch's ban is
    // domestic (Liverpool FC), so he stays in for Linz; he must come OUT for Brentford on Sat 17 Oct.
    // Tue 20 Oct (evening): re-pointed at Brighton at home after Liverpool 4-3 Villarreal. Squawka's Brighton XI (Mon 19 Oct) with two
    //   forced changes: Gravenberch for Szoboszlai (hamstring, could miss two more games, Evening Standard), Ngumoha for Munoz (not in squad).
    // Sun 25 Oct (evening): Brighton played, Liverpool won 2-0 with Gakpo left and Barcola right (ESPN). Re-pointed at CHELSEA AT HOME
    //   (Carabao Cup R4, Wed 28 Oct, 8pm GMT) on The False 9's XI: Nyoni at ten for Wirtz (ankle, doubt), Ngumoha in for Gakpo.
    // Wed 28 Oct (evening): re-pointed at Arsenal at home after the Chelsea shootout; the Brighton XI, as in both previews found.
    // Sun 8 Nov (evening): re-pointed at Manchester United at home after Crystal Palace 1-3 Liverpool; the eleven that started at Selhurst (ESPN).
    // Sun 22 Nov (evening): re-pointed at Club Brugge away (UCL, Wed 25 Nov) after Liverpool 4-0 United; the eleven that started (Liverpool FC).
    // Wed 25 Nov (evening): re-pointed at Everton away (PL, Sun 29 Nov, 12pm GMT) after Club Brugge 0-3 Liverpool, on Read Everton's derby XI.
    // Thu 26 Nov (morning): Barcola LAM and Ngumoha RAM, the flanks Read Everton gives them; Munoz's knee assessed today, no verdict published.
    // Fri 27 Nov (morning): Araujo for Frimpong at RB, following RotoWire's and The Stats Zone's derby XIs (26 Nov); Frimpong the alternative.
    // Sun 29 Nov (evening): Everton played, 1-1 (ESPN). Re-pointed at SUNDERLAND AT HOME (PL, Wed 2 Dec, 7.30pm GMT) on the eleven that started the derby
    //   (The False 9; Fantasy Football Scout): ONE change, Frimpong for Araujo at RB, as Araujo's fever kept him on the bench. No Sunderland preview XI yet.
    // Mon 30 Nov (morning): no personnel change; Statz's Sunderland XI matches this sheet, Starting 11's has Araujo at RB, Ngumoha LAM and Barcola RAM.
    // Mon 30 Nov (evening): ONE personnel change, Araujo for Frimpong at RB, as in every Monday-evening XI read (Sports Mole; The 4th Official; The Stats Zone; Khel Now) and Football365's team news. Sports Mole alone rests Mac Allister for Nyoni,
    //   held; flanks split (Barcola left for The 4th Official and The Stats Zone, right for Sports Mole and Khel Now), held.
    // Tue 1 Dec (evening): ONE personnel change, Nyoni for Mac Allister at RDM, as in all three updated Tuesday XIs (SI; Sports Mole; The Hard Tackle). Gakpo and
    //   Gravenberch ruled out by Iraola (Liverpool FC). SI's Tsimikas and Munoz calls held against the other two.
    // Thu 3 Dec (morning): FOUR personnel changes to FotMob's Saturday XI (4-2-3-1, the only one published): Kerkez LB, Frimpong RB (Araujo a doubt,
    //   possible hamstring strain, Liverpool.com via Yahoo Sports), Mac Allister RDM, Barcola RAM. Gravenberch 'almost certain' out, Gakpo a major doubt (Sports Mole).
    // Thu Dec 3 (evening): no personnel change. Sports Mole, Opta Analyst, Racing Post, Khel Now and the Evening Standard (via Yahoo Sports) all name this eleven except RB,
    //   where only Opta Analyst picks Frimpong; held pending Iraola's Friday 9.30am presser, Araujo the first alternative. Gravenberch heel setback (Premier League News Now).
    // Fri Dec 4 (morning): no personnel change; RotoWire and Khel Now match ten of eleven, Araujo at RB in both; Frimpong held pending Iraola's 9.30am presser.
    // Sat Dec 5 (morning, matchday): no personnel change; The Standard (via KhanList), Brit Brief and Anfield Index (via Yahoo Sports) all name this exact 4-2-3-1.
    // Sat Dec 5 (evening): Chelsea played, Liverpool lost 3-0. Re-pointed at PORTO AT HOME (UCL, Wed 9 Dec, 8pm GMT) on the eleven that started at Stamford Bridge
    //   (Liverpool FC): Munoz for Ngumoha at LAM. Endo and Chiesa are not on the Champions League list (SI, 4 Sep). No Porto-week preview yet; overall Low.
    // Tue Dec 8 (evening): after Iraola's presser, TWO personnel changes to match all three Tuesday XIs (The False 9; Evening Standard via Yahoo Sports; Brit Brief):
    //   Tsimikas for Kerkez at LB, Nyoni for Szoboszlai at LDM. RB stays Araujo (two of three; The False 9 has Gomez). Gakpo trained Tuesday, not in any XI.
    // Wed Dec 9 (evening): Porto played, 1-2. Re-pointed at Leeds at home (PL, Sat 12 Dec, 3pm GMT) on Forza Football's 4-2-3-1 (7 Dec), with Szoboszlai and Nyoni
    //   in the pivot because Forza's sheet predates Mac Allister's ban being applied. Five of these eleven did not start against Porto. Overall Low.
    // Thu Dec 10 (morning): no personnel change; Statz (7am) names this exact eleven. Van Dijk a minor doubt with a swollen knee (Sports Mole), Gomez the cover.
    // Thu Dec 10 (evening): no personnel change. Sports Mole's Thursday-night XI drops Van Dijk (Araujo in, Gomez RB) and starts Gakpo for Ngumoha; Statz, Squawka and Forza
    //   keep this eleven, so it is held until Iraola's 11am Friday update (Brit Brief).
    // Fri Dec 11 (morning): no personnel change. RotoWire, Goal and Khel Now (Wed-Thu) and FotMob name this exact 4-2-3-1; Sports Mole's Thursday-night sheet is the lone dissent.
    // Fri Dec 11 (evening): no personnel change. Iraola: Van Dijk did not train Thursday, 'day to day' (Liverpool FC); Gravenberch 'out'. SI's Friday XI keeps Van Dijk
    //   but starts Gakpo for Munoz on the right; held at Munoz (RAM Low). Araujo or Gomez inside if the knee fails, Iraola 'comfortable' with both in either role.
    // Sat Dec 12 (morning, matchday): ONE personnel change. Both XIs published after Iraola's presser (Last Word On Football; The Hard Tackle) leave Van Dijk out:
    //   Araujo to LCB, Gomez in at RB (The Hard Tackle has Frimpong there). Both also play Munoz right, so RAM rises Low to Medium. Gakpo a game-time call (LFC Globe).
    // Sun Dec 13 (morning): ONE personnel change in all three shapes, Koumas for Isak at ST; Empire of the Kop (Sat 18:34) expects Isak rested for the cup,
    //   and Iraola cited playing 'every three days' (Hayters via LiveScore). Van Dijk day to day (RotoWire), Araujo held at LCB. No named cup preview yet.
    // Mon Dec 14 (morning): no personnel change. Sports Mole calls Van Dijk a major doubt; the Standard (via AOL) projects Tottenham for his return.
    // Tue Dec 15 (morning): THREE personnel changes, Tsimikas, Frimpong and Ngumoha for Kerkez, Gomez and Gakpo, per Sports Mole and The False 9 (both overnight).
    // Wed Dec 16 (morning, matchday): ONE personnel change, Gomez for Jacquet at RCB, per the Evening Standard (via AOL), The Football Faithful (via Yahoo Sports) and LFC Globe;
    //   The Hard Tackle and Roundtable keep Jacquet. Van Dijk, Gravenberch and Endo ruled out by Iraola. McConnell is the ten in the first two and in The Hard Tackle's, but he has
    //   no PLAYERS id, so CAM stays with Wirtz (CBS Sports) at Low.
    // Thu 17 Dec (morning): Bournemouth played, Liverpool won 4-2 (ESPN). Re-pointed at TOTTENHAM AT HOME (PL, Sat 19 Dec, 5.30pm GMT)
    //   on the eleven WhoScored and Statz (17 Dec) both name; Squawka's differs only at RDM (Nyoni). RotoWire (15 Dec) has Araujo RB, Van Dijk inside and Barcola for Munoz.
    // Thu 17 Dec (evening): ONE personnel change, Nyoni for Mac Allister at RDM, as in Opta Analyst's, Sports Mole's and Brit Brief's Thursday XIs; Khel Now keeps Mac Allister.
    //   Opta Analyst plays Barcola for Munoz and Khel Now Barcola for Gakpo; both held. Van Dijk expected out (Opta Analyst).
    // Fri 18 Dec (evening): no personnel change after Iraola's press conference; Van Dijk 'difficult' (Liverpool FC). Sports Mole's evening eleven matches this one exactly.
    // Sat 19 Dec (evening): Tottenham played, Liverpool won 2-1 (Sky Sports; ESPN). Re-pointed at HULL AWAY (PL, Sat 26 Dec, 5.30pm GMT). No preview yet. This is the eleven that
    //   started v Spurs (FotMob; SI) with ONE forced change, Gomez inside for Araujo, suspended (Goal via 7msport). Van Dijk to be 'tried' for Hull (Evening Standard via AOL), not named.
    // Mon Dec 21: no personnel change. Van Dijk reportedly targeted for Boxing Day (Particle; News Minimalist), held as the LCB alternative until named.
    // Tue Dec 22 (morning): no personnel change. Squawka's eleven (read this run) matches ten of these; it names the suspended Araujo, so Gomez stays.
    // Sat 26 Dec (evening): Hull 1-1 Liverpool (Liverpool FC). Re-pointed at ASTON VILLA AWAY (PL, Wed 30 Dec, 8.15pm GMT) on the eleven that started at Hull, which is also Squawka's predicted Liverpool eleven (Squawka).
    // Sun 27 Dec (morning): ONE forced change, Tsimikas for Kerkez, suspended for Villa after his fifth league booking, for simulation, at Hull (Liverpool FC; SI).
    // Tue 29 Dec (morning): ONE personnel change, Araujo for Gomez at LCB, as in The False 9's Tuesday eleven and Monday's Brit Brief and Anfield Index previews.
    // Tue 29 Dec (evening): TWO personnel changes from SI's Tuesday-evening 4-2-3-1 (5.40pm): Wirtz for Szoboszlai at CAM and Barcola, expected back (SI), for Munoz at RAM.
    //   SI also moves Szoboszlai to RB; Frimpong held there on The False 9's eleven, Szoboszlai the first alternative. Araujo's return confirmed by the club (Liverpool FC).
    // Wed 30 Dec (morning, matchday): no personnel change; no newer named eleven. Sports Mole (29 Dec, 10.59am) and Opta Analyst (28 Dec) both keep Frimpong at RB.
    // Wed 30 Dec (evening): Aston Villa 2-5 Liverpool (Liverpool FC). Re-pointed at COVENTRY AT HOME (PL, Sat 2 Jan, 3pm GMT). Built on the eleven that started at Villa Park
    //   (Alisson; Frimpong, Jacquet, Araujo, Tsimikas; Mac Allister, Nyoni; Barcola, Wirtz, Szoboszlai; Isak, per Liverpool FC) with TWO changes: Kerkez back for Tsimikas,
    //   and Ngumoha, on at half-time, for Barcola, replaced on 69' and reported injured (Sky Sports; DaveOCKOP). Squawka's preview (30 Dec) still lists the Villa eleven.
    // Thu 31 Dec (morning): matched to Premier League News Now's Coventry eleven (31 Dec, 8.08am): Alisson; Szoboszlai, Jacquet, Araujo, Kerkez; Nyoni, Mac Allister;
    //   Frimpong, Wirtz, Ngumoha; Isak. Szoboszlai to RB, Frimpong to RAM, Wirtz to CAM, Ngumoha to LAM. Barcola (right leg, could not walk unaided: RotoWire) stays out.
    // Sat 2 Jan (morning, matchday): ONE personnel change, Chiesa for Frimpong at RAM, as in The False 9's eleven updated at 4.08am; Barcola, Gakpo and Munoz (all 75 per cent) stay out.
    defaultXI: {
      GK: 1, // Alisson (started at Villa Park)
      LB: 7, // Kerkez (ban served; in Premier League News Now's eleven)
      LCB: 29, // Araujo (late exit at Villa Park, no FPL flag)
      RCB: 11, // Jacquet (ninety minutes at Villa Park)
      RB: 15, // Szoboszlai (Premier League News Now's right-back)
      LDM: 13, // Mac Allister (equaliser at Villa Park)
      RDM: 20, // Nyoni (scored at Villa Park)
      LAM: 25, // Ngumoha (in Barcola's place)
      CAM: 18, // Wirtz (Premier League News Now's ten)
      RAM: 26, // Chiesa (The False 9's updated eleven, Sat 2 Jan 4.08am; Frimpong to the bench)
      ST: 23, // Isak (started at Villa Park)
    },

  },

  "3-4-3": {
    label: "3-4-3",
    slots: {
      GK:  { x: 50, y: 92, role: "GK" },
      LCB: { x: 26, y: 80, role: "DEF" },
      CCB: { x: 50, y: 82, role: "DEF" },
      RCB: { x: 74, y: 80, role: "DEF" },
      LWB: { x: 10, y: 56, role: "DEF" },
      LCM: { x: 38, y: 58, role: "MID" },
      RCM: { x: 62, y: 58, role: "MID" },
      RWB: { x: 90, y: 56, role: "DEF" },
      LW:  { x: 22, y: 22, role: "FWD" },
      ST:  { x: 50, y: 14, role: "FWD" },
      RW:  { x: 78, y: 22, role: "FWD" },
    },
    // Hypothetical 3-4-3 alternative, a shape rarely used, shown for completeness. Rewritten Sun Oct 11 (evening)
    // after the 0-3 v City: Araujo was booked early and replaced by Frimpong, so a back three with Frimpong at
    // right wing-back and Gomez inside is the obvious rotation look for a run of four games in ten days.
    // Default is the 4-2-3-1 above.
    // Sun 11 Oct (evening): re-pointed at LASK Linz away (UCL, Wed 14 Oct), who play a back three themselves.
    // Tue 20 Oct (evening): re-pointed at Brighton at home; Gomez inside, Araujo at wing-back, Ngumoha right.
    // Sun 25 Oct (evening): re-pointed at Chelsea at home (Carabao Cup); Gomez inside, Araujo at wing-back, Ngumoha left, Barcola right.
    // Wed 28 Oct (evening): re-pointed at Arsenal at home; Gomez into the back three, Araujo at wing-back, Wirtz to the bench.
    // Sun 8 Nov (evening): re-pointed at Manchester United at home; unchanged, Gomez inside, Araujo at wing-back.
    // Sun 22 Nov (evening): re-pointed at Club Brugge away; Ngumoha left, Barcola right for the injured Gakpo.
    // Wed 25 Nov (evening): re-pointed at Everton away; Araujo at RCB as in Bruges, Kerkez at LWB, Munoz (knee) out.
    // Thu 26 Nov (morning): Barcola left, Ngumoha right, matching the back-four shapes.
    // Fri 27 Nov (morning): unchanged; Araujo and Frimpong both already in it.
    // Sun 29 Nov (evening): re-pointed at Sunderland at home; unchanged, Araujo inside (on as a sub at Everton after a fever) and Frimpong at wing-back.
    // Mon 30 Nov (morning): unchanged; both right-back candidates already in it.
    // Mon 30 Nov (evening): unchanged; Araujo already inside, Frimpong at wing-back is the one place he still fits.
    // Tue 1 Dec (evening): Nyoni for Mac Allister, matching the back-four shapes and Tuesday's three previews.
    // Thu 3 Dec (morning): matched to the back-four shapes; Gomez inside for Araujo (possible hamstring strain), though reported short of full fitness (Liverpool.com).
    // Thu 3 Dec (evening): unchanged; Araujo still a suspected hamstring (Football365), Gomez inside by elimination.
    // Sat 5 Dec (morning, matchday): unchanged; Araujo inside, Frimpong at wing-back, the Saturday previews' players otherwise.
    // Sat 5 Dec (evening): re-pointed at Porto at home (UCL); Munoz left for Ngumoha, as at Chelsea. Araujo to wing-back and Gomez inside, Frimpong doubtful after missing Chelsea ill (auditor fix).
    // Tue 8 Dec (evening): Tsimikas for Kerkez at LWB and Nyoni for Szoboszlai, matching the back-four shapes and Tuesday's three XIs.
    // Wed 9 Dec (evening): re-pointed at Leeds at home; Kerkez, Szoboszlai and Munoz in for Tsimikas, the banned Mac Allister and the banned Barcola.
    // Thu 10 Dec (morning): unchanged; Van Dijk (knee) held at LCB, Gomez inside already.
    // Thu 10 Dec (evening): unchanged; Van Dijk held pending Friday's presser.
    // Fri 11 Dec (morning): unchanged; the back-four previews keep Van Dijk, Gomez inside already.
    // Fri 11 Dec (evening): unchanged; Gomez 'ready to go again' after Porto (Liverpool FC), already inside.
    // Sat 12 Dec (morning, matchday): Van Dijk out, matching the back-four shapes: Araujo to LCB, Frimpong (The Hard Tackle's right-back) to RWB.
    // Mon 14 Dec (morning): unchanged; Van Dijk a major doubt (Sports Mole), Gomez already inside.
    // Tue 15 Dec (morning): Tsimikas and Ngumoha for Kerkez and Gakpo, matching the back-four shapes; Gomez stays inside as the third centre-back.
    // Wed 16 Dec (morning, matchday): unchanged; Araujo, Jacquet and Gomez are the three fit senior centre-backs.
    // Thu 17 Dec (morning): re-pointed at Tottenham at home; Gomez inside as the third centre-back, Frimpong at wing-back, Wirtz to the bench.
    // Thu 17 Dec (evening): Nyoni for Mac Allister, matching the back-four shapes.
    // Fri 18 Dec (evening): no personnel change after Iraola's press conference; Van Dijk 'difficult' (Liverpool FC). Sports Mole's evening eleven matches this one exactly.
    // Sat 19 Dec (evening): re-pointed at Hull away. Araujo suspended (Goal via 7msport) and Van Dijk unnamed, so the third centre-back is Tsimikas, out of position, beside Gomez and Jacquet.
    // Sat 26 Dec (evening): Hull 1-1 Liverpool (Liverpool FC). Re-pointed at ASTON VILLA AWAY (PL, Wed 30 Dec, 8.15pm GMT) on the eleven that started at Hull, which is also Squawka's predicted Liverpool eleven (Squawka).
    // Sun 27 Dec (morning): Kerkez suspended (Liverpool FC), so Tsimikas moves to LWB and Araujo, his ban served at Hull (Sports Mole via The False 9), takes LCB; unconfirmed by the club.
    // Tue 29 Dec (morning): unchanged; Araujo already at LCB, now in The False 9's eleven too, Gomez kept as the third centre-back.
    // Tue 29 Dec (evening): Barcola for Munoz at RW, as in SI's Tuesday-evening eleven; Gomez stays the third centre-back.
    // Wed 30 Dec (morning, matchday): unchanged; Van Dijk at 50 per cent overnight (The False 9), Gomez stays the third centre-back.
    // Wed 30 Dec (evening): re-pointed at Coventry at home after Aston Villa 2-5 Liverpool. Kerkez back at LWB; Chiesa, who scored with his first touch, for Barcola at RW.
    // Thu 31 Dec (morning): unchanged; Gomez stays the third centre-back, Araujo's late exit carries no FPL flag (Premier League News Now).
    // Sat 2 Jan (morning, matchday): unchanged; Chiesa already at RW, Frimpong kept at RWB as the one shape that still fits him.
    defaultXI: {
      GK: 1, // Alisson
      LCB: 29, // Araujo (started at Villa Park)
      CCB: 5, // Gomez (on for Tsimikas at Villa Park)
      RCB: 11, // Jacquet
      LWB: 7, // Kerkez (ban served)
      LCM: 13, // Mac Allister
      RCM: 20, // Nyoni
      RWB: 9, // Frimpong
      LW: 25, // Ngumoha
      ST: 23, // Isak
      RW: 26, // Chiesa (scored at Villa Park; Barcola doubtful, cramp)
    },

  },
};

// One-line evidence string per player, surfaced under the token on hover.
// Hand-curated from RESULTS + injuryNote context, reviewed Sat Oct 10 (morning: every preview checked starts Barcola at ST; Ngumoha into the XI, Koumas to the bench; Van Dijk's Sky Sports interview; no status change). Earlier, Fri Oct 9 (evening: Iraola rules Isak and Gakpo out of City, both now injured; Jacquet fit; Koumas 'has our trust'). Earlier, Fri Oct 9 (morning: Opta Analyst preview, Rousing The Kop on Isak and Gakpo in kit, Araujo interview; no status change). Earlier, Thu Oct 8 (morning: club stats preview and Squawka figures; no status change). Earlier, Tue Oct 6 (evening: Zidane calls Jacquet slightly injured and reports lean towards Sunday, no club word; Araujo unused in Uruguay 6-1 India; Mac Allister with Argentina for Messi's farewell; Mamardashvili's penalty save in Belfast; Gakpo still ungraded, Isak still without a bulletin), after
// Bournemouth 0-1 Liverpool: Isak on 57 from a blocked Gakpo cross, a third consecutive clean
// sheet, and a climb from tenth to sixth. Bradley, Chiesa, Ekitike and Leoni are out; Gakpo (ankle) moved from out to doubt on Wed Oct 7 evening after Iraola did not rule him out.
// Sun Oct 11 (evening): rewritten after Liverpool 0-3 Manchester City; now pointed at LASK Linz away, Wednesday 14 October.
// Mon Oct 12 (evening): all 27 refreshed against UEFA.com's Linz preview and the Liverpool Echo's fifteen-outfielder count.
// Tue Oct 13 (morning): all 27 refreshed for Van Dijk's calf knock, Sports Mole's Tuesday XI and injury list, and the Echo's Nyoni call.
// Tue Oct 13 (evening): all 27 refreshed for the 23-man travelling squad, Iraola's Linz presser and the Evening Standard's XI.
// Wed Oct 14 (morning, matchday): all 27 refreshed for Sports Mole's and The 4th Official's XIs (Ngumoha left, Barcola right, Jacquet in).
// Wed Oct 14 (evening): all 27 refreshed after LASK 3-6 Liverpool (SI; FotMob; Sky Sports); re-pointed at Brentford away, Sat 17 Oct.
// Thu Oct 15 (evening): all 27 refreshed for Iraola's pre-Brentford presser (trio not ruled out, Leoni to November) and Sports Mole's XI;
//   Araujo replaces Frimpong at RB in the 4-3-3 and 4-2-3-1, since RotoWire and Sports Mole both pick him.
// Mon Oct 19 (morning): all 27 refreshed for Sports Mole's Monday XI, The Stats Zone's preview, Brit Brief's injury round-up and Monday's contract stories.
// Sun Oct 18 (evening): all 27 refreshed for the Sunday-evening previews (Eurosport; Sports Mole) and Iraola's 'very delicate situation' (PA).
// Sun Oct 18 (morning): all 27 refreshed for the scans awaited on Szoboszlai and Frimpong, Bradley's December projection (Sports Mole) and Wirtz's Opta mark.
// Sat Oct 17 (evening): all 27 refreshed after Brentford 1-2 Liverpool (Sky Sports; SI/FotMob ratings; Liverpool FC); re-pointed at Villarreal, UCL, Tue 20 Oct.
// Tue Oct 20 (evening): all 27 refreshed after Liverpool 4-3 Villarreal (Sky Sports; SI/FotMob; Goal; Opta Analyst); re-pointed at Brighton, PL, Sun 25 Oct.
// Tue Oct 20 (morning, matchday): all 27 refreshed for Munoz's knee brace (Sports Mole), Brit Brief's absentee list and the overnight XIs (SI; FutbolFantasy).
// Thu Oct 22 (morning): all 27 refreshed for The False 9's FPL percentages, Brit Brief's Gravenberch/Wirtz call and the Daily Mail's Ngumoha contract report.
// Wed Oct 21 (evening): all 27 refreshed for Rush The Kop's injury list, the Fan Team of the Week and the Mac Allister contract report (Telegraph via Football365).
// Sun Oct 25 (evening): all 27 refreshed after Liverpool 2-0 Brighton (ESPN; SI/FotMob; DAZN); re-pointed at Chelsea, Carabao Cup, Wed 28 Oct.
// Sun Oct 25 (morning, matchday): all 27 refreshed for Liverpool.com's 6am XI (Gravenberch over Nyoni; Munoz 'likely to miss out') and the storm update.
// Fri Oct 23 (evening): all 27 refreshed for Iraola's Friday presser (Barcola fit, Szoboszlai out, Munoz 'difficult', Gravenberch at RB) and Hurzeler's.
// Wed Oct 28 (evening): all 27 refreshed after Liverpool 1-1 Chelsea, 6-5 pens (ESPN); re-pointed at Arsenal, PL, Sun 1 Nov.
// Thu Oct 29 (morning): all 27 refreshed for SI's FotMob ratings from Chelsea and RotoWire's Arsenal preview; XIs unchanged.
// Sun Nov 1 (evening): all 27 refreshed after Liverpool 0-1 Arsenal (Liverpool FC; AP; Goal; NBC; LiveScore); re-pointed at Fenerbahçe, UCL, Wed 4 Nov.
// Fri Oct 16 (morning): all 27 refreshed for Van Dijk's calf update (BBC Sport), Barcola's Player of the Week award and The Hard Tackle's XI.
// Mon Nov 2 (evening): 12 refreshed for Szoboszlai's 'It stays secret' (Read Liverpool), Iraola on Bradley (Anfield Index via Yahoo Sports) and Khel Now's XI; XIs unchanged.
// Sun Nov 8 (evening): all 27 refreshed after Crystal Palace 1-3 Liverpool (ESPN line-ups; SI/FotMob ratings; Sky Sports); re-pointed at Manchester United, PL, Sun 22 Nov.
// Mon Nov 9 (morning): all 27 refreshed for the Szoboszlai-Hungary talks (Read Liverpool; Brit Brief), Henderson's penalty admission and LiveScore's round-up; XIs unchanged.
// Mon Nov 9 (evening): all 26 refreshed for Van Dijk's withdrawal from the Netherlands squad (Liverpool FC; Dutch FA), Hungary's Szoboszlai tests (Evening Standard via Yahoo) and The False 9's international-duty table; XIs unchanged.
// Evidence strings refreshed Fri Nov 13 (morning) against Friday morning's reporting (ESPN; Sky Sports; Anfield Index; Liverpool Offside via Yahoo; The False 9).
// Evidence strings refreshed Fri Nov 13 (evening) against Friday's reporting (Goal; SB Nation via Yahoo; BBC Sport via CaughtOffside; Anfield Index; The False 9).
// Evidence strings refreshed Sat Nov 14 (morning) against Saturday morning's reporting (Liverpool FC; The L Files; Anfield Index; Sports Mole; Liverpool Echo via Yahoo; LiveScore).
// Evidence strings refreshed Sat Nov 14 (evening) against Saturday's reporting (Liverpool FC; RotoWire; Anfield Index; Stretty News; DaveOCKOP; Flashscore; The False 9).
// Evidence strings refreshed Sun Nov 15 (morning) against the club's international guide, Sunday's England previews (Brit Brief; The Football Faithful) and Stretty News.
// Evidence strings refreshed Wed Nov 18 (morning) against Gulf News (Uruguay 5-0), the club's Tuesday round-up and the Echo's Glen Johnson piece.
// Evidence strings refreshed Thu Nov 19 (morning) against Brit Brief, Premier League News Now and the Evening Standard (via AOL).
// Evidence strings refreshed Thu Nov 19 (evening) against Thursday's training reports (Sky Sports via Read Liverpool; Anfield Index; Empire of the Kop).
// Evidence strings refreshed Fri Nov 20 (evening) against Iraola's press conference (DaveOCKOP; BBC Sport) and Premier League News Now's evening XI.
// Evidence strings refreshed Sat Nov 21 (morning) against the Saturday previews (Afrik-Foot; SI; Sports Mole; RotoWire; Evening Standard via AOL) and the club's team news.
// Evidence strings refreshed Sun Nov 22 (morning, matchday) against the Sunday previews (The Football Faithful via Yahoo Sports; Heavy; Last Word On Sports).
// Sun Nov 22 (evening): all 27 refreshed after Liverpool 4-0 Manchester United (Liverpool FC; ESPN; Opta Analyst; The Independent); re-pointed at Club Brugge, UCL, Wed 25 Nov.
// Mon Nov 23 (morning): all 27 refreshed for Sunday night's Brugge list (Sports Mole), SoccerNews' preview and Fox Sports' Champions League panel.
// Mon Nov 23 (evening): all 27 refreshed for UEFA.com's matchday-five XIs, ESPN's and Khel Now's previews, Carragher on Wirtz and Tarkowski's derby ban.
// Tue Nov 24 (morning): all 27 refreshed for the Alisson talks (Sports Mole), Tuesday's Brugge XIs (RotoWire; Evening Standard; Racing Post) and Carragher via Anfield Index.
// Wed Nov 25 (evening): all 27 refreshed after Club Brugge 0-3 Liverpool (ESPN; Opta Analyst; Liverpool FC; Read Liverpool); re-pointed at Everton, PL, Sun 29 Nov.
// Thu Nov 26 (morning): all 27 refreshed for Munoz's assessment day (Read Everton), the Echo's return dates (via Yahoo Sports) and The False 9's Ngumoha call.
// Fri Nov 27 (morning): all 27 refreshed for Marca's Munoz report (via CaughtOffside), RotoWire's and The Stats Zone's derby XIs and the Van Dijk contract report.
// Sun Nov 29 (morning, matchday): all 27 refreshed for Anfield Index's and The Football Faithful's Sunday-morning team news.
// Fri Dec 11 (morning): all 27 refreshed for RotoWire's, Goal's and Khel Now's Leeds XIs and LiveScore's Friday round-up.
// Sun Nov 29 (evening): all 27 refreshed after Everton 1-1 Liverpool (ESPN; SI/FotMob; Dave.Sport; The False 9); re-pointed at Sunderland, PL, Wed 2 Dec.
// Mon Nov 30 (morning): all 27 refreshed for the first Sunderland XIs (Starting 11; Statz), Carragher on full-back (Empire of the Kop via Yardbarker) and Sports Mole's list.
// Mon Nov 30 (evening): all 27 refreshed for the Monday-evening XIs (Sports Mole; Football365; The 4th Official via Yardbarker; The Stats Zone; Khel Now) and Le Bris's update (Hayters).
// Tue Dec 1 (morning): all 27 refreshed for The False 9's Tuesday XI, Brit Brief's Echo-sourced rotation report, Dave.sport's talking points and Opta's predictions.
// Tue Dec 1 (evening): all 27 refreshed for Iraola's press conference (Liverpool FC; Brit Brief; Goal via Yardbarker) and the updated Tuesday XIs (SI; Sports Mole; The Hard Tackle).
// Wed Dec 2 (evening): all 27 refreshed after Liverpool 2-1 Sunderland (Flashscore; The False 9; Goal; Liverpool FC); re-pointed at Chelsea, PL, Sat 5 Dec.
// Thu Dec 3 (morning): all 27 refreshed for Araujo's possible hamstring strain (Liverpool.com via Yahoo Sports), Sports Mole's Chelsea list and FotMob's Saturday XI.
// Thu Dec 3 (evening): all 27 refreshed for Thursday's five Saturday XIs (Sports Mole; Opta Analyst; Racing Post; Khel Now; Evening Standard via Yahoo Sports) and Football365's team news.
// Fri Dec 4 (morning): all 27 refreshed for RotoWire's and Khel Now's XIs, AS on Araujo's option (via AnfieldWatch), Foot Mercato on Leoni and Cisse on Barcola and Wirtz.
// Sat Dec 5 (morning, matchday): all 27 refreshed for the Saturday-morning XIs (The Standard via KhanList; Brit Brief; Anfield Index via Yahoo Sports) and beIN Sports' Opta numbers.
// Sun Dec 6 (evening): all 27 refreshed for Van Dijk's Barcola comments (Futbol Chronicle via Yahoo Sports), Iraola's post-match count (Goal via Yahoo Sports) and Porto's Sunday medical news (Dia de Jogo; Bola na Rede).
// Wed Dec 9 (morning, matchday): all 27 refreshed for Van Dijk's load-managed absence (Anfield Index; Read Liverpool), the nineteen-man Tuesday session (DaveOCKOP) and The Liverpool Offside's XI (Yahoo Sports).
// Thu Dec 10 (morning): all 27 refreshed for Iraola's Van Dijk knee explanation (Sports Mole; Irish Examiner), Sports Mole's return dates, The Leeds Press's list and the Statz and Squawka XIs.
// Thu Dec 10 (evening): all 27 refreshed for EPL Index's 572-day Van Dijk run, Brit Brief's seven absentees, Romano's Alisson talks and Sports Mole's Thursday-night XI.
// Fri Dec 11 (evening): all 27 refreshed for Iraola's pre-Leeds press conference (Liverpool FC; Hayters; Mirror), the club's team news and SI's Friday XI.
// Sat Dec 12 (morning, matchday): all 27 refreshed for the two Friday-afternoon XIs (Last Word On Football; The Hard Tackle), Wirtz's award and LFC Globe's matchday table.
// Sun Dec 13 (morning): all 27 refreshed for Iraola's Isak defence (Hayters via LiveScore), Empire of the Kop's rest call, RotoWire's Van Dijk update and SportsJOE's review.
// Mon Dec 14 (morning): all 27 refreshed for Sports Mole's and the Evening Standard's Bournemouth lists, TEAMtalk on Araujo and Martinez, Gakpo and Kerkez (Anfield Index) and Endo (AnfieldWatch).
// Fri Dec 18 (morning): all 27 refreshed for The False 9's and Brit Brief's Friday-morning pieces, the Liverpool Echo's absentee count and the Mac Allister contract update (Sports Mole).
// Fri Dec 18 (evening): all 27 refreshed for Iraola's 1.30pm press conference (Liverpool FC; Sports Mole; DaveOCKOP), De Zerbi's team news and Sports Mole's evening XI.
// Sat Dec 19 (evening): all 27 refreshed after Liverpool 2-1 Tottenham (Sky Sports; SI/FotMob ratings; VAVEL; Hayters; Evening Standard via AOL); re-pointed at Hull, PL, Sat 26 Dec.
// Sun Dec 20 (morning): all 27 refreshed for Leoni's U21 ninety minutes (Liverpool FC; RotoWire), The False 9's Sunday round-up, Iraola via Anfield Index and the LiveScore digest.
// Sun Dec 20 (evening): all 27 refreshed after Brighton 4-0 Ipswich moved Liverpool to fourth (ESPN); Iraola on Van Dijk (Liverpool.com via NewsBreak); Szoboszlai linked with Real Madrid and Bayern (TEAMtalk via AnfieldWatch).
// Mon Dec 21: all 27 refreshed for reports that Iraola is targeting Boxing Day for Van Dijk (Particle; News Minimalist) and Chelsea 0-2 Aston Villa (Sky Sports).
// Mon Dec 21 (evening): all 27 refreshed for Chiesa's decision to explore a January exit (Fabrizio Romano via CaughtOffside; Tribuna) and the first Hull previews (Squawka; The Stats Zone).
// Tue Dec 22 (morning): all 27 refreshed for Hull's unbeaten home record (Opta via Betfair), Squawka's elevens (read this run) and Iraola's count of Isak's chances (The False 9).
// Sun Dec 27 (morning): all 27 refreshed for Kerkez's suspension (Liverpool FC; SI), SI's Hull stats and FotMob ratings, and The False 9's Sunday round-up.
// Mon Dec 28 (morning): all 27 refreshed for BILD's Ngumoha report (via Sports Mole), Sports Mole's Monday Villa list and The False 9's FPL percentages.
// Tue Dec 29 (morning): all 27 refreshed for The False 9's Tuesday team news (Araujo back, Wirtz left, FPL percentages) and Romano's Endo report (CaughtOffside).
// Wed Dec 30 (morning, matchday): all 27 refreshed for The False 9's overnight FPL figures (Van Dijk 50%, Gravenberch 0%), Sports Mole's and Opta Analyst's elevens.
// Tue Dec 29 (evening): all 27 refreshed for the club's Villa team news, SI's Tuesday-evening eleven (Wirtz at ten, Szoboszlai RB, Barcola right) and the Irish Examiner's write-up.
// Fri Jan 1 (morning): all 27 refreshed for KopTalk's window-day briefing (Van Dijk running, contracts), Sports Mole's Coventry eleven and The False 9's FPL figures.
// Thu Dec 31 (evening): all 27 refreshed for L'Equipe's Barcola report, severe cramp and no calf damage (CaughtOffside); no personnel change.
// Wed Dec 30 (evening): all 27 refreshed for Aston Villa 2-5 Liverpool (Liverpool FC; Sky Sports; 101 Great Goals) and the Barcola and Munoz reports (Sky Sports; DaveOCKOP).
// Fri Jan 1 (evening): all 27 refreshed for Iraola's New Year's Day press conference (Liverpool FC; Sports Mole): Van Dijk 'very difficult', Barcola cramp, Gakpo 'a chance', Kerkez and Munoz ill.
// Sat Jan 2 (morning, matchday): all 27 refreshed for The False 9's updated Coventry eleven and FPL table and This Is Anfield's team news (Van Dijk out).
export const PLAYER_EVIDENCE = {
  1:   "GK · in every eleven read",
  2:   "Bench · Forest cup tie next",
  3:   "Knee · 25% · listed out",
  5:   "CB cover on the bench",
  7:   "Back from ban · 75% illness",
  8:   "Knee · out · Palace target",
  9:   "Benched in The False 9's XI",
  10:  "Fourth CB · Villa debut",
  11:  "RCB · beside Araujo again",
  12:  "Levante loan · away",
  13:  "Pivot · scored in last two",
  14:  "Foot · out, no date",
  15:  "RB in both named XIs",
  17:  "Muscle · back ~30 Jan",
  18:  "Ten · between Ngumoha, Chiesa",
  20:  "Pivot · every game since 22 Nov",
  22:  "75% · 'minor issue' · bench",
  23:  "The nine in every XI",
  24:  "Achilles · out",
  25:  "Wide left · False 9 XI",
  26:  "Starts right · exit 'expected'",
  27:  "Third keeper",
  28:  "75% · not from the start",
  29:  "LCB · leads the back line",
  30:  "75% · four yellows · rest",
  31:  "Bench · scored at Villa",
  32:  "Bench · ready to leave",
}
// Sat 26 Dec (evening): currently pointed at Aston Villa away, Wednesday 30 December, 8.15pm, after Hull 1-1 Liverpool; the historical notes below are kept for the record.
// Default formation when entering the view: the 4-2-3-1 Iraola has used in every league game,
// now pointed at Manchester City at home on Sunday 11 October, 4.30pm at Anfield. This is no
// longer a predicted XI assembled from previews. It is the eleven that beat Bournemouth 1-0 on 20 September, confirmed by ESPN and the BBC: Alisson in goal, Van Dijk and Jacquet at centre-back,
// Araujo out of position at right-back, Kerkez at left-back, Szoboszlai and Mac Allister the pivot,
// Gakpo right, Wirtz at the ten, Barcola left, Isak through the middle. Three weeks of international
// football sit between this sheet and the fixture, so it is a baseline rather than a forecast.
// Mon Sep 28 (evening): one forced change from that eleven, Munoz for Gakpo (ankle, reported several weeks).
// Mon Oct 5 (evening): Jacquet (left hamstring strain with France) becomes a doubt at RCB; held pending assessment.
// Tue Oct 6 (morning): no personnel change. The FFF sent Jacquet back with no timeline; Haaland reported fit for City.
// Tue Oct 6 (evening): no personnel change. Jacquet's strain reported as slight (Zidane; Liverpool Echo via Yahoo), RCB raised Low to Medium.
// Sat Oct 10 (morning): ONE personnel change in all three shapes. Barcola moves from LAM to ST and Ngumoha comes in at LAM, as in Sports
//   Mole's, This Is Anfield's and Opta Analyst's XIs; Iraola calls Barcola 'super-valuable', able to 'cover the three positions up front'. Koumas to the bench. No level change.
// Fri Oct 9 (evening): no personnel change. Iraola ruled Isak and Gakpo OUT of City at his 1.30pm presser and called Koumas the only
//   natural nine ('has our trust'); Jacquet 'fit and ready to go'. RCB raised Medium to High, ST raised Low to Medium. Sports Mole picks Barcola at ST.
// Fri Oct 9 (morning): no personnel change. Isak and Gakpo in kit in the Inside Training video (Rousing The Kop) but still major doubts;
//   RotoWire picks Isak and Gomez, held here pending Iraola's 1.30pm presser; RCB lowered High to Medium.
// Thu Oct 8 (evening): ONE personnel change, Koumas for Isak at ST in all three shapes. Isak and Gakpo missed the first session after
//   the break and are major doubts (Liverpool Echo); Jacquet trained (CaughtOffside), RCB raised to High; Chiesa back with the group.
// Thu Oct 8 (morning): no personnel change. No overnight club word on Isak, Gakpo or Jacquet; Squawka picks Gakpo over Munoz, held here.
// Wed Oct 7 (evening): no personnel change. Iraola: Isak and Gakpo injured, 'a matter of if they are going to recover in time'; Gakpo now a doubt, not out; Jacquet unmentioned.
// Wed Oct 7 (morning): no personnel change. Window over, Mac Allister last home (79 minutes of Messi's farewell, VAVEL); still no club word on Jacquet, Isak or Gakpo.
// Sun Oct 11 (morning, matchday): no personnel change. Both Sunday-morning previews (The Football Faithful; WithinNigeria) name this XI;
//   101 Great Goals alone starts Koumas at nine with Barcola left. Kavanagh referees. No level change.
// Sun Oct 11 (evening): City played, Liverpool lost 0-3. THREE personnel changes, all to match the XI that actually started (ESPN):
//   Gravenberch for Szoboszlai (tight hamstring, now injured), Barcola back to LAM, Koumas to ST; Ngumoha to the bench. Re-pointed at
//   LASK Linz away, Champions League, Wed 14 Oct. Gravenberch's ban is league-only. Overall level Medium to Low: rotation expected.
// Mon Oct 12 (morning): no personnel change. No Liverpool XI published for Linz; Sports Mole call Szoboszlai, Isak and Gakpo 'highly
//   unlikely'. Wirtz kept at CAM despite Carragher's call to drop him (TEAMtalk); LASK lose Bello (Laola1). No level change.
// Mon Oct 12 (evening): FOUR personnel changes in all three shapes, following UEFA.com's Matchday 2 predicted line-ups
//   (published Mon 12 Oct): Frimpong for Araujo at RB, Gomez for Jacquet at RCB, Tsimikas for Kerkez at LB, Ngumoha for Barcola
//   on the left. UEFA.com also names Chiesa on the right, but Chiesa (with Endo) was left off the league-phase list (SI, 4 Sep),
//   so Munoz is kept there. Overall level stays Low: one preview, no Liverpool team news.
// Tue Oct 13 (morning): no personnel change. Van Dijk reported a 'pretty painful' calf knock after City and went home for
//   treatment (The Independent via DaveOCKOP); kept at LCB, confidence High to Medium. Sports Mole's Tuesday XI keeps Sunday's back
//   four and moves Barcola right with Ngumoha left; the Echo expects Munoz to keep his place, so RAM holds. LAM up to Medium, RAM down to Low.
// Tue Oct 13 (evening): ONE personnel change in all three shapes, Kerkez for Tsimikas at LB/LWB. Kerkez spoke for the players at
//   the Linz presser and starts in both the Evening Standard's and Sports Mole's Tuesday XIs; Tsimikas travelled as cover. Iraola:
//   'difficult to put exactly the same starting XI tomorrow'. LB Low to Medium, LAM Medium to Low (Standard has Barcola left), ST
//   Medium to High (Koumas the only senior nine in the 23). Overall Low to Medium: eight of City's starters in this XI.
// Wed Oct 14 (morning, matchday): TWO personnel changes in all three shapes, following the two latest previews (Sports Mole,
//   updated 9.13pm Tue; The 4th Official, Tue evening), which agree on one XI: Jacquet for Gomez at RCB and Barcola for Munoz on
//   the right (3-4-3: Araujo for Gomez at RCB, Barcola at RW). Frimpong held at RB against both (they pick Araujo), on the Evening
//   Standard's and The False 9's XIs. RCB, RAM and LAM Low to Medium; LB, LDM and CAM Medium to High. Overall stays Medium: nine of City's starters.
// Wed Oct 14 (evening): LASK played, Liverpool won 6-3 (Sky Sports). Re-pointed at Brentford away, Premier League, Sat 17 Oct, 3pm.
//   Versus the morning sheet: Endo for Gravenberch (suspended, two bookings v City) at LDM, Barcola back to LAM where he scored
//   his hat-trick, Munoz in at RAM after being rested; Van Dijk, Kerkez and Mac Allister, rested in Linz with Saturday in mind
//   (beIN Sports), stay in. 3-4-3 brings Araujo back at RCB. No Liverpool preview for Brentford published yet; overall Medium.
// Thu Oct 15 (morning): ONE personnel change in all three shapes, Nyoni for Endo at LDM/CM/RCM, following RotoWire's Brentford XI
//   (published Wed 14 Oct), the first preview to name Liverpool's eleven. Frimpong held at RB against it (RotoWire picks Araujo).
//   LDM Low to Medium. Overall stays Medium: Iraola's press conference is at noon on Thursday.
// Fri Oct 16 (morning): no personnel change. The Evening Standard (Thu evening) and The Hard Tackle (Fri morning) name the same XI
//   as RotoWire and Sports Mole. Van Dijk: 'I think I'll be fine for Saturday' (BBC Sport), LCB stays High. No level change.
// Sat Oct 17 (evening): Brentford played, Liverpool won 2-1 (Sky Sports). Re-pointed at Villarreal at Anfield, Champions League,
//   Tue 20 Oct, 8pm. ONE personnel change from the eleven that started at the Gtech: Gravenberch (ban served) for Szoboszlai
//   (hamstring, out 'for some time'); Isak keeps ST after scoring. Frimpong (injured) out of the 3-4-3,
//   Araujo to RWB and Gomez to RCB there. Endo and Chiesa not UEFA-registered. No Liverpool preview published yet; overall Medium.
// Sun Oct 18 (morning): no personnel change. Sports Mole (Sunday) expects Araujo to keep RB and Mac Allister to partner Gravenberch;
//   Munoz finished Saturday at RB (Fantasy Football Scout) and is added as an RB alternative. Szoboszlai and Frimpong await scans. Overall Medium.
// Sun Oct 18 (evening): no personnel change. Eurosport's Sunday-evening XI is identical to this sheet; Sports Mole's (later) picks
//   Gomez at RB, Tsimikas at LB and Gakpo on the right, added as first alternatives. No scan result published. Overall Medium.
// Mon Oct 19 (morning): ONE personnel change, Gakpo for Munoz at RAM in all three shapes. Sports Mole's Monday XI (4.34am) and The Stats
//   Zone's (Sun 5.22pm) both start Gakpo; they split on the full-backs (Sports Mole: Gomez and Tsimikas, rested for Brighton; The Stats
//   Zone: Araujo and Kerkez), held here at Araujo and Kerkez. No scan result for Szoboszlai or Frimpong. Overall Medium.
// Mon Oct 19 (evening): ONE personnel change, Gomez for Araujo at RB (3-4-3: Gomez to RWB, Araujo to RCB). Iraola: best XI 'maybe it is
//   not the one you think because some are not fresh enough' (Rush The Kop); Araujo started Linz and the Gtech, Gomez neither, and Sports
//   Mole's Monday XI starts Gomez. Europa Press still expects Araujo. Munoz missed Monday's training (Express via AOL). Overall Medium to Low.
// Tue Oct 20 (morning, matchday): ONE personnel change, Araujo back for Gomez at RB (3-4-3: Araujo RWB, Gomez RCB). Every overnight
//   preview found starts Araujo at right-back (SI, 1am Tue; Rush The Kop; EFE via Infobae; Liverpool Offside via Yahoo; FutbolFantasy);
//   none starts Gomez. Munoz seen in a knee brace (Sports Mole, 7.23am), held out. LB and LW split 2-2, held. Overall Low to Medium.
// Tue Oct 20 (evening): Villarreal played, Liverpool won 4-3 (Sky Sports). Re-pointed at Brighton at Anfield, Premier League, Sun 25 Oct,
//   2pm GMT. Baseline is Squawka's Brighton XI (Mon 19 Oct), which predates Tuesday: Gravenberch for Szoboszlai (injured), Ngumoha for
//   Munoz (not in Tuesday's squad, RotoWire). Isak, Wirtz, Barcola and Kerkez were benched or rested on Tuesday with Sunday in mind. Overall Medium.
// Wed Oct 21 (morning): no personnel change. No new Brighton preview. Iraola's press conference confirmed Araujo was taken off for
//   tactical reasons, not injury, and that Isak (muscle), Wirtz and Barcola (fatigue) were rested (Liverpool FC); Munoz being
//   assessed, 50 per cent (Premier Injuries). Levels unchanged; overall Medium.
// Wed Oct 21 (evening): no personnel change. Still no new Brighton preview; Rush The Kop says Munoz's knee is 'not understood to be
//   serious' with Sunday possible, held out pending Iraola's Friday presser. No knock reported from Tuesday. Levels unchanged; overall Medium.
// Thu Oct 22 (morning): no personnel change. Brit Brief (Wed 11.36pm) expects Wirtz back at ten and Gravenberch out of it, as here;
//   The False 9 (Wed) rates Munoz 75 per cent on the official FPL site, still held out. Gakpo/Barcola on the left stays split. Overall Medium.
// Thu Oct 22 (evening): no personnel change. Munoz missed team training again (knee knock, Sky Sports via Sports Mole), still held out;
//   Barcola did an individual recovery session, 'only a precaution' (Liverpool Echo via CaughtOffside), kept at LAM with Gakpo the cover.
//   Sky now expects Szoboszlai to miss Brighton, Chelsea and Arsenal (DaveOCKOP). Overall Medium until Iraola's Friday presser.
// Fri Oct 23 (evening): no personnel change. Iraola's 1.30pm presser: Barcola 'has trained today normally', kept at LAM, raised Medium to High;
//   Szoboszlai 'out this weekend'; Munoz 'going to be difficult', held out; Gravenberch 'can do a job' at right-back (Dave.sport), kept in
//   the pivot with Araujo at RB, as in every preview found. Overall Medium.
// Sun Oct 25 (morning, matchday): no personnel change. Liverpool.com's 6am matchday XI (via Yahoo Sports) is identical to this sheet,
//   Gravenberch beside Mac Allister and Ngumoha right; Sports Mole (Sat) prefers Nyoni, Dave.sport (Sat) Gakpo right. Game on as things stand. Overall Medium.
// Sun Oct 25 (evening): Brighton played, Liverpool won 2-0 (ESPN). Re-pointed at Chelsea at home, Carabao Cup fourth round, Wed 28 Oct, 8pm.
//   TWO personnel changes from the eleven that started v Brighton, following The False 9's Sunday-evening XI: Nyoni for Wirtz (ankle)
//   and Ngumoha for Gakpo; Barcola stays on the right. Overall Low: a cup tie between two league games, Wirtz undecided.
// Tue Oct 27 (morning): no personnel change. Sports Mole's XI (Mon 3.29pm) rotates heavily: Gomez, McConnell, Gakpo and Koumas
//   start and Nyoni drops into the pivot; Goal's (Tue) keeps Alisson and Wirtz. Held at Brit Brief's Monday sheet
//   until Iraola's 12.30pm presser. Wirtz a major doubt (Sports Mole). Overall Low.
// Tue Oct 27 (evening): FOUR personnel changes in all three shapes after Iraola's 12.30pm presser ('there will definitely be
//   changes'; Wirtz 'quite optimistic'; Szoboszlai and Munoz 'more difficult', Brit Brief), following Rush The Kop's and The Hard
//   Tackle's Tuesday XIs: Tsimikas for Kerkez (LB), Gomez for Van Dijk (LCB), Chiesa for Barcola (RAM), Koumas for Isak (ST). Jacquet
//   held at RCB against both (they use Endo; 3-4-3 adds Endo at RCB). Wirtz on the bench (Empire of the Kop), Nyoni at ten. Overall Low.
// Wed Oct 28 (morning, matchday): ONE personnel change in all three shapes, Gakpo for Chiesa on the right (RAM/RW), following The
//   Liverpool Offside's Tuesday 4.47pm XI (via Yahoo Sports) and Opta Analyst's note of his ten EFL Cup goals. The False 9 has Barcola
//   there and Endo in the pivot. Auditor fix: Endo for Mac Allister (RDM / LCM; Nyoni at LCM in 3-4-3), both newer XIs rest him. RCB and LDM raised to Medium (Jacquet and Gravenberch in both newer XIs), RDM lowered to Low. Overall Low.
// Wed Oct 28 (evening): Chelsea played, Liverpool won 6-5 on penalties after 1-1 (ESPN). Re-pointed at Arsenal at Anfield, PL, Sun 1 Nov,
//   4.30pm GMT. The Brighton XI restored in all three shapes, as in The False 9's (Mon) and OG's (Wed) previews: Alisson, Kerkez, Van Dijk,
//   Jacquet, Mac Allister, Wirtz, Barcola and Isak back in. Overall Medium.
// Fri Oct 30 (morning): no personnel change. Brit Brief's overnight preview makes Gravenberch a selection call after Chelsea, Nyoni
//   pressing; every published XI keeps him, so LDM stays Gravenberch, lowered High to Medium. Szoboszlai awaits the 1.30pm presser.
// Fri Oct 30 (evening): no personnel change. Iraola's afternoon presser: Gravenberch 'we trust him', LDM raised Medium to High;
//   Szoboszlai and Munoz 'have a chance' but 'I don't know for sure if they will be involved', both held out (Liverpool FC).
// Sat Oct 31 (morning): no personnel change. Five previews read (Premier League News Now 00:10 Sat; ArsenalCore; Khel Now; RotoWire; The False 9)
//   all start the Brighton XI's players; RB raised Medium to High. Auditor fix: Barcola left and Gakpo right in all three shapes, as in four of the five. Szoboszlai and Munoz held out (FPL 0% and 25% on Thu, per The False 9).
// Sat Oct 31 (evening): no personnel change. Rush The Kop (3.41pm Sat) and Opta Analyst (Fri) name the same eleven; Rush The Kop has Barcola
//   right and Gakpo left, held at the majority. Szoboszlai 'highly unlikely', Munoz 'at best' bench (Rush The Kop), both held out. Levels unchanged.

// Sun Nov 1 (morning, matchday): no personnel change. The Football Faithful (5am) and Al Jazeera name this XI; no level change.
// Sun Nov 1 (evening): Arsenal played, Liverpool lost 0-1 (AP). Re-pointed at Fenerbahçe away, Champions League, Wed 4 Nov, 5.45pm GMT.
//   ONE personnel change, to match the XI that started (Liverpool FC): Nyoni for Gravenberch at LDM. No Istanbul preview yet; overall Low.
// Mon Nov 2 (morning): no personnel change. No Istanbul preview yet (Sports Mole's Monday piece is injuries only); levels unchanged, overall Low.
// Tue Nov 3: re-pointed at Sports Mole's Tuesday XI after Gravenberch's heel fracture (Liverpool FC); Nyoni kept at LDM on the club's team news.
// Thu Nov 5 (evening pass of Wed Nov 4, run after midnight UTC): Fenerbahçe played, Liverpool lost 2-3 (ESPN). Re-pointed at Crystal Palace away,
//   PL, Sun 8 Nov, 2pm GMT. The Arsenal XI restored in all three shapes, with Barcola left and Gakpo right: Kerkez, Araujo, Wirtz, Gakpo and Isak,
//   rested or benched in Istanbul, back in; Nyoni keeps LDM with Gravenberch day to day. No Palace preview naming Liverpool's XI found; overall Low.
// Thu Nov 5 (morning): ONE personnel change in all three shapes, Szoboszlai for Nyoni in midfield, following The False 9's Wednesday-evening
//   Palace XI, the first published. It also starts Gomez at right-back; held at Araujo, rested in Istanbul, with Gomez the first alternative. Overall Low.
// Fri Nov 6 (morning): no personnel change. The Liverpool Echo (1am, via Yahoo) and Brit Brief (12.48am) name this eleven; Frimpong reported 'all-but fit'
//   but not rushed (Daily Mail via DaveOCKOP), held out. Levels unchanged; Iraola's presser is at 1.30pm GMT.
// Fri Nov 6 (evening): no personnel change. Iraola: Gravenberch 'the only doubt'; Frimpong out on Friday's lists either side of the presser (Brit Brief; DaveOCKOP), so RB
//   rises to High. 101 Great Goals starts Nyoni for Szoboszlai; held at Szoboszlai (Echo, Brit Brief), LDM stays Low. Overall Medium.
// Sat Nov 7 (morning): no personnel change. Sports Mole (12.49am) and Premier League News Now (Fri 11.08pm) both publish this eleven, Szoboszlai
//   beside Mac Allister with Nyoni rested, so LDM rises to Medium. All 27 evidence strings and all ten rationales refreshed. Overall Medium.
// Sat Nov 7 (evening): no personnel change. Last Word On Football (3.15pm ET) names ten of these eleven, Nyoni for Szoboszlai at LDM, so LDM falls
//   Medium to Low. Iraola on Barcola: 'a winger, 90 per cent of the time' (Goal). All 27 evidence strings and ten rationales refreshed. Overall Medium.
// Sun Nov 8 (evening): Palace played, Liverpool won 3-1 (ESPN) with this exact eleven. Re-pointed at Manchester United at Anfield, PL, Sun 22 Nov,
//   4.30pm GMT. No personnel change. Szoboszlai's knee (Iraola: 'not 100%', ESPN) drops LDM to Low; CAM up to High after Wirtz's goal. Overall Medium:
//   eleven of eleven started the last match, but a two-week break and no United preview yet.
// Mon Nov 9 (morning): no personnel change. Liverpool and Hungary to talk about Szoboszlai's knee within 48 hours (Read Liverpool); held at LDM, Low,
//   with Nyoni the first alternative. No United preview yet. Overall Medium.
// Mon Nov 9 (evening): no personnel change. Van Dijk withdrawn from the Netherlands squad with an undiagnosed fitness issue (Liverpool FC); held at LCB,
//   which drops High to Medium, with Gomez the alternative. Szoboszlai tested by Hungary, no result; LDM stays Low. Overall Medium.
// Tue Nov 10 (morning): no personnel change. LiveScore calls Van Dijk's issue minor (no club diagnosis), LCB stays Medium; Szoboszlai's Hungary result
//   unpublished, LDM stays Low; Mac Allister one booking from a ban (LiveScore). All 26 evidence strings and ten rationales refreshed. Overall Medium.
// Tue Nov 10 (evening): no personnel change. Hungary kept Szoboszlai after tests, last-minute call on Saturday (Sports Mole), LDM stays Low; Frimpong expected
//   back for United (All Out Soccer via Yahoo), held out until he trains, RB stays Medium; Van Dijk undiagnosed, LCB Medium. Evidence and rationales refreshed. Overall Medium.
// Wed Nov 11 (morning): no personnel change. Szoboszlai's knee called a sprain (RotoWire), LDM stays Low; Echo still lists Frimpong out, RB Medium; Van Dijk 'minor' but
//   unnamed, LCB Medium. All 26 evidence strings and ten rationales refreshed. Overall Medium.
// Wed Nov 11 (evening): no personnel change. Panel rules Isak was denied a penalty v Arsenal (Sky Sports); Aldridge on Szoboszlai (Anfield Index), LDM stays Low;
//   Van Dijk undiagnosed, LCB Medium; Frimpong not trained, RB Medium. All 26 evidence strings and ten rationales refreshed. Overall Medium.
// Thu Nov 12 (morning): no personnel change. Carrick expected to be sacked today, unconfirmed (Brit Brief); Van Dijk's issue unnamed, LCB Medium; Szoboszlai a
//   last-minute Hungary call (theScore), LDM Low; Frimpong not trained, RB Medium. All 26 evidence strings and ten rationales refreshed. Overall Medium.
// Thu Nov 12 (evening): no personnel change. United confirm Carrick's departure (ESPN), Pochettino not yet appointed (BBC via Yahoo); Van Dijk 75 per cent on FPL
//   (The False 9), LCB Medium; Szoboszlai a last-minute Hungary call, LDM Low; Frimpong out 'some time' (Brit Brief), RB Medium. All 26 evidence strings and ten rationales refreshed. Overall Medium.
// Fri Nov 13 (evening): no personnel change. United confirm Pochettino as head coach (Goal); Van Dijk undiagnosed, Milan and Juventus watching (BBC Sport via
//   CaughtOffside), LCB Medium; Szoboszlai's Hungary call Saturday, LDM Low; Frimpong not training, RB Medium. All 27 evidence strings and ten rationales refreshed. Overall Medium.
// Sat Nov 14 (morning): no personnel change. Wirtz scored for Germany (81 minutes) and Gakpo played an hour of the Dutch 7-0, no knocks (Liverpool FC); Szoboszlai in Sports
//   Mole's Hungary XI for Georgia today, LDM stays Low; Van Dijk undiagnosed, LCB Medium; Frimpong not training, RB Medium. All 27 evidence strings and ten rationales refreshed. Overall Medium.
// Sat Nov 14 (evening): no personnel change. Szoboszlai played ninety and assisted for Hungary (RotoWire), LDM raised Low to Medium; Araujo finished Uruguay's win in
//   Buenos Aires walking with difficulty, no diagnosis (Anfield Index), held at RB with Gomez the alternative, RB lowered Medium to Low; Isak 81 minutes for Sweden.
//   All 27 evidence strings and ten rationales refreshed. Overall Medium.
// Sun Nov 15 (morning): no personnel change. No update overnight on Araujo's knock (Stretty News), held at RB, Low, with Gomez the alternative; Ngumoha may start
//   for England tonight (Brit Brief); Van Dijk undiagnosed, LCB Medium. All 27 evidence strings and ten rationales refreshed. Overall Medium.
//   Auditor fix: Szoboszlai's warm-up admission (M4 Sport via DaveOCKOP; Nemzeti Sport via Empire of the Kop), status fit to doubtful, LDM Medium to Low; held in the XI, Nyoni the alternative.
// Tue Nov 17 (morning): no personnel change. The Liverpool Echo's two XIs (5am, via Yahoo Sports) split on LDM, Doyle Szoboszlai and Gorst Nyoni; held at
//   Szoboszlai, LDM stays Low, Nyoni the alternative. Araujo plays Uruguay late tonight, RB Low; Van Dijk undiagnosed, LCB Medium. All 27 evidence strings and ten rationales refreshed. Overall Medium.
// Tue Nov 17 (evening): no personnel change. Szoboszlai hit the post and came through Hungary 1-1 Northern Ireland (Hungarian Conservative;
//   Sky Sports), LDM raised Low to Medium; Araujo's Uruguay game falls after the edition, RB Low; Van Dijk undiagnosed, LCB Medium. All 27 evidence strings and ten rationales refreshed. Overall Medium.
// Wed Nov 18 (morning): no personnel change. Araujo came off the bench in Uruguay's 5-0 win over the Dominican Republic (Gulf News), so RB rises Low to
//   Medium with Gomez the alternative; Szoboszlai captained Hungary (Liverpool FC), LDM Medium; Van Dijk undiagnosed, LCB Medium. All 27 evidence strings and ten rationales refreshed. Overall Medium.
// Wed Nov 18 (evening): no personnel change. Bradley and Leoni back in first-team training (The Times; The Athletic) but not in contention; Szoboszlai's
//   ninety with a strapped knee (Brit Brief) keeps LDM Medium; Van Dijk unannounced, LCB Medium. All 27 evidence strings and ten rationales refreshed. Overall Medium.
// Thu Nov 19 (morning): no personnel change. Frimpong pictured back in training (Brit Brief), bench at best (Premier League News Now), RB stays Medium with Araujo;
//   Van Dijk 'likely, but not certain', LCB Medium; Szoboszlai 'should be available' (Evening Standard via AOL), LDM Medium. All 27 evidence strings and ten rationales refreshed. Overall Medium.
// Thu Nov 19 (evening): no personnel change. Van Dijk, Gravenberch, Szoboszlai (knee strapped) and Isak trained on Thursday (Read Liverpool, citing Sky Sports),
//   with Araujo and Mac Allister too (Empire of the Kop); Van Dijk's start waits on Iraola's Friday presser, LCB stays Medium. Frimpong trained by some accounts
//   but is not expected to feature (Anfield Index via Yahoo Sports), held out. All 27 evidence strings and ten rationales refreshed. Overall Medium.
//   Auditor fix: Gakpo missing from Thursday's main group, reason unstated (DaveOCKOP; This Is Anfield); status fit to doubtful, held at RAM, Medium to Low, Ngumoha next.
// Fri Nov 20 (morning): no personnel change. Premier League News Now's overnight XI (1.30am) is identical to this sheet, Gravenberch on the bench;
//   James Pearce doubts Gravenberch will be ready at all (Anfield Index), which leaves LDM with Szoboszlai, Medium. Gakpo doubtful, held at RAM, Low,
//   Ngumoha the named replacement. All 27 evidence strings and ten rationales refreshed. Overall Medium until Iraola's 1.30pm presser.
//   Auditor fix: inline Gravenberch comments in the 4-2-3-1 and 4-3-3 sheets brought up to the Pearce line.
// Fri Dec 4 (morning): no personnel change. RotoWire and Khel Now (Thu) name this eleven except RB, where they start Araujo; Frimpong held pending Iraola's 9.30am presser.
// Fri Dec 4 (evening): ONE personnel change in all three shapes, Araujo in at RB (RCB in the 3-4-3, for Gomez). The club's team news lists Gakpo and
//   Gravenberch out and Kerkez fit after a shoulder knock, and names no Araujo problem; SI, Sports Mole and RotoWire all start him (Liverpool FC; Sportsjoe).
//   Levels unchanged. All 27 evidence strings and ten rationales refreshed. Overall Medium.
// Sat Dec 5 (morning, matchday): no personnel change. The Standard (via KhanList, 8.45am), Brit Brief (8.09am) and Anfield Index (via Yahoo Sports, 7.50am) all name this eleven;
//   GK, LDM, RDM, LAM and RAM raised Medium to High. Overall stays Medium (eight of the eleven started v Sunderland). All 27 evidence strings and ten rationales refreshed.
// Sat Dec 5 (evening): Chelsea played, Liverpool lost 3-0 (Sports Mole; Liverpool FC). Re-pointed at Porto at home, Champions League, Wed 9 Dec, 8pm GMT, on the eleven that started
//   at Stamford Bridge: ONE change from the morning sheet, Munoz for Ngumoha at LAM. No Porto-week preview yet, Leeds follows on Saturday and Isak made his fifth start in fourteen days
//   (BBC Sport via Yahoo Sports), so most levels drop. All 27 evidence strings and ten rationales refreshed. Overall Medium to Low.
// Sun Dec 6 (morning): no personnel change. No named Porto-week XI for Liverpool found; Frimpong 75 per cent on the FPL app (The False 9), Araujo held at RB. Levels unchanged.
//   All 27 evidence strings and ten rationales refreshed. Overall Low.
// Sun Dec 6 (evening): no personnel change. Still no named Liverpool XI for Porto; Iraola's post-match count (Goal via Yahoo Sports) adds no new absentee and Porto's
//   Veiga and William Gomes are cleared (Dia de Jogo; Bola na Rede). Levels unchanged. All 27 evidence strings and ten rationales refreshed. Overall Low.
// Mon Dec 7 (morning): no personnel change. Sports Mole's Porto list (7 Dec) names no Liverpool suspension and picks Araujo at RB; Gravenberch's possible return moves
//   to Boxing Day, Gakpo a major doubt, Frimpong a minor one. No named Liverpool XI. Levels unchanged. All 27 evidence strings and ten rationales refreshed. Overall Low.
// Mon Dec 7 (evening): ONE personnel change in all three shapes, Ngumoha for Munoz on the left. The first named Liverpool XIs for Porto appeared: Khel Now's (1.27pm) is
//   identical to this sheet; Premier League News Now's (2.02pm) differs at LB (Tsimikas) and LDM (Nyoni). Anfield Index's sheet is internally inconsistent and not used.
//   LDM High to Medium, RDM Medium to High, LAM Low to Medium, RAM Medium to High. All 27 evidence strings and ten rationales refreshed. Overall Low to Medium.
// Fri Dec 18 (morning): no personnel change. The False 9's Friday XI (5.41am) agrees on Nyoni and Munoz; Brit Brief (6.31am) benches Gomez and starts Mac Allister with Nyoni. RB High to Medium. Overall Medium.
export const DEFAULT_FORMATION = "4-2-3-1";

// Fri Nov 20 (evening): no personnel change. Iraola: Van Dijk 'fine to go', Szoboszlai 'not strapped today' (DaveOCKOP); LCB Medium to High. Gakpo no update, RAM stays Low.
// Sat Nov 21 (morning): no personnel change. Every preview read names this eleven (Afrik-Foot; SI; Sports Mole; RotoWire; Squawka; Evening Standard via AOL;
//   Premier League News Now); the club's team news names no Gakpo problem, so RAM rises Low to Medium, still unexplained after Thursday. Overall Medium.
// Sat Nov 21 (evening): no personnel change. Opta Analyst's and Al Jazeera's XIs are this eleven; Saturday's results drop Liverpool to fifth, so Sunday is the game in hand.
//   Levels unchanged. All 27 evidence strings and ten rationales refreshed. Overall Medium.
// Sun Nov 22 (morning, matchday): no personnel change. Two Sunday-morning XIs (The Football Faithful via Yahoo Sports; Heavy) match this sheet; Last Word On Sports
//   starts Nyoni for Mac Allister, held at Mac Allister. Levels unchanged. All 27 evidence strings and ten rationales refreshed. Overall Medium.
// Sun Nov 22 (evening): United played, Liverpool won 4-0 (ESPN). Re-pointed at Club Brugge away, Champions League, Wed 25 Nov, 8pm GMT. TWO slot changes to match
//   the eleven that started (Liverpool FC): Ngumoha LAM, Barcola RAM, Gakpo out (soleus, Sports Mole). No Liverpool XI for Bruges published by a named preview yet,
//   and the derby follows on Sunday, so RB, RDM and the wide slots drop a level. Overall Medium to Low.
// Mon Nov 23 (morning): no personnel change. Sunday night's list (Sports Mole): Gakpo out, Gravenberch a major doubt, no suspensions; SoccerNews alone
//   tips Munoz for a recall, held at Barcola with Munoz the alternative. Levels unchanged. All 27 evidence strings and ten rationales refreshed. Overall Low.
// Mon Nov 23 (evening): ONE personnel change in all three shapes, Tsimikas for Kerkez at LB/LWB, as in UEFA.com's (Mon 1.34pm) and ESPN's
//   XIs; Khel Now keeps Kerkez. UEFA.com and Khel Now otherwise match this eleven; ESPN has Gomez at RB and Munoz wide. LB Medium,
//   RB Low to Medium. Overall Low to Medium: named previews now exist and ten of the eleven started v United.
// Tue Nov 24 (morning): ONE personnel change in all three shapes, Kerkez back for Tsimikas at LB/LWB. RotoWire, the Evening Standard (via AOL),
//   Premier League News Now, The Hard Tackle and Mix Vale all name the eleven that started v United; Racing Post alone rotates (Frimpong, Tsimikas,
//   Nyoni, Munoz) and Sports Mole tips Nyoni and Koumas (LiveScore). LB stays Medium. Overall Medium; Iraola's presser is at 4.15pm GMT.
// Tue Nov 24 (evening): no personnel change. The 22-man travelling squad (Liverpool FC) omits Gravenberch (heel, 'persistent discomfort', RotoWire)
//   and Gakpo; Gravenberch dropped from the LDM alternatives. Iraola's presser named no XI. All levels unchanged, overall Medium.
// Thu Nov 26 (morning): no personnel change; Barcola and Ngumoha swap flanks (LAM/RAM) to match Read Everton's derby XI and Ngumoha's move to the right in Bruges
//   (Read Liverpool). Munoz assessed today, no verdict. RAM stays Medium, LAM stays Medium. Overall Medium.
// Thu Nov 26 (evening): no personnel change. Sports Mole: Munoz's pain subsided, still a major doubt; Gravenberch a major doubt, Gakpo out. Goodison News expects three
//   Everton changes (Hackney, Grealish, Dibling). Levels unchanged. All 27 evidence strings and ten rationales refreshed. Overall Medium until Friday's 1.30pm presser.
// Fri Nov 27 (morning): ONE personnel change in the back-four shapes, Araujo for Frimpong at RB, following RotoWire's and The Stats Zone's derby XIs (26 Nov);
//   RB Medium to Low, Frimpong the alternative. Munoz reportedly clear of ligament damage (Marca via CaughtOffside), held out until Iraola's 1.30pm presser. Overall Medium.
// Fri Nov 27 (evening): no personnel change. Opta Analyst, SI and Khel Now all name this eleven; RB Low to Medium. Iraola: Gakpo out, Gravenberch 'difficult',
//   Munoz 'a big knock', trying to train Saturday (Liverpool FC), so Ngumoha held at RAM. Overall Medium.
// Sat Nov 28 (morning): no personnel change. RotoWire, The False 9, FotMob and Playmakerstats (via Yahoo Sports) all name this eleven; Munoz a late fitness
//   decision (RotoWire), Ngumoha held at RAM. Levels unchanged. All 27 evidence strings and ten rationales refreshed. Overall Medium.
// Sat Nov 28 (evening): no personnel change. The Liverpool Echo's three Saturday-night XIs (via Yahoo Sports), Sports Mole and Afrik-Foot name these eleven; Munoz
//   unconfirmed, the Echo hoping only for a bench place; Gravenberch expected to be unavailable (Liverpool FC). Levels unchanged. All 27 evidence strings and ten rationales refreshed. Overall Medium.
// Sun Nov 29 (morning, matchday): no personnel change. Anfield Index (7.20am) and The Football Faithful (6.43am, both via Yahoo Sports) name these eleven; Gravenberch
//   'still troubled by heel pain', Munoz listed injured (Anfield Index). Levels unchanged. All 27 evidence strings and ten rationales refreshed. Overall Medium.
// Sun Nov 29 (evening): Everton played, 1-1 (ESPN). Re-pointed at Sunderland at home, PL, Wed 2 Dec, 7.30pm GMT, on the eleven that started the derby: ONE change
//   from the morning sheet, Frimpong for Araujo at RB (Araujo's fever, The False 9). RB Medium to Low (Araujo back on as a sub), RAM Medium to Low (Ngumoha off on 58',
//   Munoz fit again), RDM High to Medium (midweek rotation, four bookings). No Sunderland preview XI yet. Overall Medium.
// Mon Nov 30 (morning): no personnel change. Statz's 7am Sunderland XI is this eleven; Starting 11's model XI (00:17) has Araujo at RB and Ngumoha left, Barcola right.
//   RB stays Low, RAM stays Low. No Iraola presser yet. All 27 evidence strings and ten rationales refreshed. Overall Medium.
// Mon Nov 30 (evening): ONE personnel change in the back-four shapes, Araujo for Frimpong at RB. Sports Mole (10.04pm), Football365 (9.26pm), The 4th Official (via
//   Yardbarker), The Stats Zone and Khel Now all start him; Frimpong benched by The 4th Official. RB Low to Medium. Sports Mole's Nyoni-for-Mac Allister call held. Overall Medium.
// Tue Dec 1 (morning): no personnel change. The False 9's Tuesday XI (7.50am) keeps Frimpong at RB and starts Munoz for Ngumoha; Brit Brief (00:27, relaying the Echo)
//   expects Araujo and says a forward, Wirtz among them, could be rested. Held at Monday night's majority; RB Medium to Low, CAM High to Medium. Overall Medium until Iraola's 1.30pm presser.
// Tue Dec 1 (evening): ONE personnel change, Nyoni for Mac Allister at RDM. Iraola ruled out Gakpo and Gravenberch and talked of choosing moments to rest players (Liverpool FC;
//   Brit Brief); all three updated Tuesday XIs (SI; Sports Mole; The Hard Tackle) start Araujo and Nyoni. RB Low to Medium, RDM stays Medium (now Nyoni). All 27 evidence strings and ten rationales refreshed. Overall Medium.
// Wed Dec 2 (morning, matchday): ONE positional change, Ngumoha left and Barcola right in all three shapes, as in all three previews read. Sports Mole keeps Nyoni; VAVEL (Tue 3.35pm) and The Liverpool Offside (Tue 10pm, via Yahoo Sports) start Mac Allister,
//   a booking from missing Chelsea (The L Files). RDM Medium to Low, RAM Low to Medium. All 27 evidence strings and ten rationales refreshed. Overall Medium.
// Wed Dec 2 (evening): Sunderland played, Liverpool won 2-1. Re-pointed at Chelsea away, PL, Sat 5 Dec, 12.30pm GMT, on the eleven that started v Sunderland. No Chelsea-week preview yet,
//   and the three rested starters (Kerkez, Mac Allister, Barcola) came on together at 63'. LB, RDM, LAM, RAM Low; GK High to Medium after Alisson's error; CAM High. All 27 evidence strings and ten rationales refreshed. Overall Low.
// ─── Per-slot confidence levels ─────────────────────────────
// Populated by the lineup predictor; hand-set initially. Keyed by the 4-2-3-1
// slot keys. These read as confidence that the slot's occupant STARTS AT HULL AWAY (PL, Sat 26 Dec, 5.30pm GMT; re-pointed Sat Dec 19 evening after Liverpool 2-1 Tottenham. Previously Tottenham at home, PL, Sat 19 Dec, 5.30pm GMT; re-pointed Thu Dec 17 morning after Liverpool 4-2 Bournemouth. Previously Bournemouth at home, Carabao Cup QF, Wed 16 Dec; re-pointed Sat Dec 12 evening after Liverpool 0-0 Leeds. Previously Leeds at home, PL, Sat 12 Dec, 3pm GMT; re-pointed Wed Dec 9 evening after Liverpool 1-2 Porto. Previously Chelsea away, PL, Sat 5 Dec; re-pointed Wed Dec 2 evening after Liverpool 2-1 Sunderland. Previously Sunderland at home, PL, Wed 2 Dec; re-pointed Sun Nov 29 evening after Everton 1-1 Liverpool. Previously Everton away, PL, Sun 29 Nov; re-pointed Wed Nov 25 evening after Club Brugge 0-3 Liverpool. Previously Club Brugge away, UCL, Wed 25 Nov; re-pointed Sun Nov 22 evening after Liverpool 4-0 Manchester United. Previously Manchester United at home, PL, Sun 22 Nov; re-pointed Sun Nov 8 evening after Crystal Palace 1-3 Liverpool: RB High to Medium with Frimpong possibly back, CAM Medium to High, LDM stays Low on Szoboszlai's knee. Previously Crystal Palace away, PL, Sun 8 Nov; reviewed Sun Nov 8 morning, no level change, previews split two-two at LDM; reviewed Sat Nov 7 evening, LDM Medium to Low. Previously Fenerbahçe away, UCL, Wed 4 Nov; re-pointed Sun Nov 1 evening after Liverpool 0-1 Arsenal: baseline is the Anfield XI, rotation for Palace on Sunday expected, so GK, LB, RCB, RB, LAM Medium and LDM, RAM Low. Previously Arsenal at home, PL, Sun 1 Nov; re-pointed Wed Oct 28 evening after Liverpool 1-1 Chelsea, 6-5 pens: GK, LB, RCB, LDM, ST High, the rest Medium. Previously Chelsea at home, Carabao Cup, Wed 28 Oct; re-pointed Sun Oct 25 evening after Liverpool 2-0 Brighton: CAM and LAM Low, GK, LB, ST Medium for cup rotation. Previously Brighton at home, PL, Sun 25 Oct; reviewed Sun Oct 25 morning, no level change; reviewed Sat Oct 24 morning, no level change; reviewed Thu Oct 22 evening, no level change; reviewed Thu Oct 22 morning, no level change; reviewed Wed Oct 21 evening, no level change; reviewed Wed Oct 21 morning, no level change; re-pointed Tue Oct 20 evening after Liverpool 4-3 Villarreal. Previously Villarreal at home (UCL, Tue 20 Oct; re-pointed Sat Oct 17 evening after Brentford 1-2 Liverpool: LDM Gravenberch High, CAM Wirtz High, RCB High, ST Isak Medium, RAM Medium. Previously Brentford away; Sat Oct 17 morning: CAM High to Medium, three Echo writers pick Szoboszlai there; RAM Medium to Low, all four Echo writers pick Ngumoha; re-pointed Wed 14 Oct evening after LASK 3-6 Liverpool; previously LASK Linz, and before that Manchester City at
// Anfield on Sunday 11 October, RE-POINTED Sun Oct 11 (evening) at LASK Linz away on Wed 14 October: RB lowered to Low (Frimpong rotation), RCB to Medium (Gomez), LDM now Gravenberch at Medium, RDM Mac Allister High. (Reviewed Sun Oct 11, morning: no level change, matchday previews agree. Sat Oct 10, morning: no level change; ST now Barcola and LAM Ngumoha, both Medium. Fri Oct 9, evening: RCB raised Medium to High after Iraola declared Jacquet 'fit and ready to go'; ST raised Low to Medium after Iraola ruled Isak out and named Koumas the only natural nine. Fri Oct 9, morning: RCB lowered from High to Medium because RotoWire still lists Jacquet's hamstring tightness and picks Gomez, against Rousing The Kop's report that he took the full session; other levels unchanged. Thu Oct 8, evening: RCB raised to High after Jacquet trained; RAM raised to Medium with Gakpo absent from training; ST stays Low with Koumas in. Thu Oct 8, morning: levels unchanged, no new bulletin. Wed Oct 7, evening: levels unchanged after Iraola's update on Isak and Gakpo. Wed Oct 7, morning: levels unchanged, no club bulletin on Jacquet, Isak or Gakpo. Tue Oct 6, evening: RCB raised from Low to Medium on reports that Jacquet's strain is slight, unconfirmed by the club. Tue Oct 6, morning: levels unchanged. Mon Oct 5, evening: RCB cut from High to Low after Jacquet's left hamstring strain in the France camp; other levels unchanged since Sat Sep 26.) The basis has changed in kind: this
// is no longer a preview consensus, it is the eleven that started and won at Bournemouth
// last time out. That raises confidence in the spine and lowers it nowhere except the front three,
// because a three-week international break sits in between, Chiesa's return target has lapsed inside it, and the
// one thing the Bournemouth game proved about the wide positions is that the previews could not call which flank
// Gakpo would take. Updated Mon Sep 28 (evening): Gakpo, withdrawn from the Dutch squad and reported out for
// several weeks, is replaced at RAM by Munoz; Isak (thigh, 'a small problem' per Potter) remains a fitness doubt at ST.
// Thu Dec 3 (morning): LB Low to Medium (Kerkez back, FotMob), RB stays Medium but now Frimpong (Araujo a doubt), RDM Low to Medium (Mac Allister), RAM stays Low (Barcola).
// Thu Dec 3 (evening): five Saturday XIs agree on ten of these eleven; LB Medium to High; LAM and RAM Low to Medium (not every outlet states flanks);
//   RB Medium to Low (Frimpong only in Opta Analyst's XI, Araujo in the other four, hamstring unresolved until Friday's presser).
// Fri Dec 4 (evening): RB Low to High (Araujo, not on the club's injury list, starts in SI's, Sports Mole's and RotoWire's XIs); RCB Medium to High (Jacquet in every XI).
// Sat Dec 5 (morning): GK, LDM, RDM, LAM, RAM Medium to High; every Saturday-morning XI read names the same eleven in the same slots.
// Sat Dec 5 (evening): re-pointed at Porto (UCL, Wed 9 Dec) after Chelsea 3-0 Liverpool. No preview yet: LB, RB, RDM, RAM, ST High to Medium, LAM High to Low (Munoz or Ngumoha).
// Mon Dec 7 (evening): first named XIs (Khel Now; Premier League News Now): LDM High to Medium (split Szoboszlai/Nyoni), RDM Medium to High, LAM Low to Medium (Ngumoha in), RAM Medium to High.
// Tue Dec 8 (evening): three Tuesday XIs agree everywhere but RB: LB Medium to High (Tsimikas), LDM Medium to High (Nyoni), RDM Medium to High, LAM, RAM Medium to High; RB stays Medium; ST Medium to High.
// Tue Dec 8 (morning): two more named XIs (The Stats Zone; Flashscore): RDM High to Medium (Flashscore pairs Szoboszlai with Nyoni), RAM High to Medium (The Stats Zone omits Barcola). No personnel change.
// Wed Dec 9 (morning): LCB High to Medium (Van Dijk load-managed on Tuesday, Anfield Index; Read Liverpool still expects him to start). No personnel change.
// Wed Dec 9 (evening): re-pointed at Leeds after Liverpool 1-2 Porto. LB, RAM Low; LCB, RB, LDM, RDM, LAM Medium; GK, RCB, CAM, ST High.
// Thu Dec 10 (morning): LCB Medium to Low (Van Dijk's swollen knee, Sports Mole); LB and RAM Low to Medium (Kerkez and Munoz in Statz's and Squawka's XIs).
// Thu Dec 10 (evening): LAM Medium to Low (Sports Mole's Thursday-night XI starts Gakpo, Statz Ngumoha); other levels unchanged, LCB stays Low pending Friday's presser.
// Fri Dec 11 (morning): LB Medium to High (Kerkez in all three latest XIs read); LAM Low to Medium (RotoWire, Goal and Khel Now all play Ngumoha); LCB stays Low until the 11am presser.
// Fri Dec 11 (evening): RAM Medium to Low (SI's Friday XI starts Gakpo there); LDM and RDM Medium to High (Gravenberch confirmed out, Nyoni and Szoboszlai the only senior pair left); LCB stays Low ('day to day').
// Sat Dec 12 (morning): LCB now Araujo, Low (Van Dijk unannounced); RB now Gomez, Medium to Low (The Hard Tackle picks Frimpong); LAM Medium to High and RAM Low to Medium (Ngumoha and Munoz in both Friday-afternoon XIs).
// Sat Dec 12 (evening): re-pointed at Bournemouth (Carabao Cup QF, Wed 16 Dec, 8pm GMT) after Liverpool 0-0 Leeds. No preview yet. FOUR changes from the Leeds eleven: Tsimikas, Frimpong,
//   Mac Allister and Barcola for Kerkez, Gomez, Nyoni and Gakpo. GK, LCB, RDM, LAM, ST Medium; LB, RB, RAM Low; RCB, CAM High; LDM Medium. Overall Low.
// Sun Dec 13 (morning): ST now Koumas, Medium to Low (Empire of the Kop expects Isak rested; no named preview). LCB stays Medium (Van Dijk day to day, RotoWire).
// Sun Dec 13 (evening): no personnel change; still no named cup preview. LCB stays Medium (Van Dijk '50/50', The Sports Bank). Confidence levels unchanged.
// Mon Dec 14 (morning): no personnel change; still no named cup preview. LCB stays Medium (Van Dijk a major doubt, Sports Mole). Confidence levels unchanged.
// Mon Dec 14 (evening): SI's eleven, the first named cup preview, adopted: Mamardashvili, Kerkez, Gomez, Nyoni and Gakpo for Alisson, Tsimikas, Frimpong, Szoboszlai and Munoz.
//   GK, LB, RB, RAM Low to Medium; LDM Medium to High; RDM stays Medium; ST stays Low (Koumas a guess on fitness grounds only). Overall Low to Medium.
// Tue Dec 15 (morning): Sports Mole and The False 9 agree on ten names. GK and RDM Medium to High; CAM High to Medium (Football Today thinks Wirtz may be benched);
//   LB, RB, RAM stay Medium with new occupants (Tsimikas, Frimpong, Ngumoha); ST stays Low (Koumas or Gakpo). Overall Medium to Low: seven changes from Leeds.
// Wed Dec 16 (morning, matchday): LCB Medium to High (Van Dijk ruled out, Araujo in every XI); LB Medium to High (Tsimikas in every Wednesday XI); RB Medium to High; RCB High to Low (Gomez or Jacquet);
//   CAM Medium to Low (McConnell tipped, not in PLAYERS); RDM High to Medium (Nyoni or McConnell); ST Low to Medium (Koumas in four of six). Overall stays Low.
// Thu Dec 17 (morning): re-pointed at Tottenham. LCB, RB Medium (both depend on Van Dijk); RDM Medium (Mac Allister or Nyoni); LAM, RAM Medium (Barcola and Ngumoha also in contention). Overall Low to Medium.
// Thu Dec 17 (evening): RB Medium to High (Gomez in all four evening XIs); LCB Medium to High (Araujo in all four, Van Dijk expected out). RDM now Nyoni, Medium. Overall stays Medium.
// Fri Dec 18 (morning): RB High to Medium (Brit Brief's Friday piece benches Gomez); auditor fix: LCB High to Medium (Van Dijk an even chance, The False 9). Other levels unchanged pending Iraola's 1.30pm presser.
// Fri Dec 18 (evening): RB Medium to High (Gomez in Sports Mole's evening, Squawka's and The False 9's elevens). LCB stays Medium (Van Dijk 'difficult' but not ruled out, Liverpool FC). RDM stays Medium (Squawka starts Mac Allister).
// Sat Dec 19 (evening): re-pointed at Hull away after Liverpool 2-1 Tottenham; no preview yet. LCB Medium to Low (Gomez for the suspended Araujo, or Van Dijk if he passes the 'try'); RB High to Low (Szoboszlai or Frimpong);
//   LDM High to Medium (Mac Allister); LAM Medium to High (Gakpo's two goals); RAM stays Medium (Barcola or Munoz).
// Sun Dec 20 (morning): no level change; no Hull preview yet. Van Dijk 'improving' (The False 9), Leoni back to ninety minutes for the U21s (Liverpool FC).
// Sun Dec 20 (evening): no level change; still no Hull preview. Van Dijk 'very close' (Liverpool.com via NewsBreak); Liverpool fourth after Brighton's win (ESPN).
// Mon Dec 21: no level change; still no named Hull preview. Van Dijk targeted for Boxing Day (Particle; News Minimalist), unconfirmed (Brit Brief).
// Mon Dec 21 (evening): no level change; Squawka and The Stats Zone previews published but their elevens not read this run. Van Dijk still the Boxing Day target (Premier League News Now).
// Tue Dec 22 (morning): RB Low to Medium (Squawka's eleven, read this run, keeps Szoboszlai there); LCB stays Low (Van Dijk a doubt, Squawka; 'increasingly hopeful', Anfield Index).
// Tue Dec 22 (evening): no personnel change. LAM High to Medium (Gakpo on individual work, Sky Sports via DaveOCKOP); LCB stays Low (Van Dijk in the gym, PA); RAM stays Medium (Barcola individual work, Munoz ill but expected fit).
// Wed Dec 23 (morning): no level change. Van Dijk's Hull place waits on Iraola's Wednesday-afternoon presser (Empire of the Kop); Brit Brief's pre-training XI picks him, LCB stays Low with Gomez.
// Wed Dec 23 (evening): no personnel change. RCB High to Medium (Jacquet named among the ill by Iraola, DaveOCKOP); LCB stays Low (Van Dijk untrained all week, Liverpool FC); RB stays Medium (Szoboszlai ill again).
// Thu Dec 24 (morning): no level change and no personnel change; no new Liverpool team news since Wednesday's press conference.
// Thu Dec 24 (evening): LCB Low to Medium (ESPN's Christmas Eve XI names Gomez beside Jacquet, Van Dijk "once again a big doubt"); no personnel change.
// Fri Dec 25 (morning): no level change and no personnel change; Van Dijk's late fitness check (Dave.sport) keeps LCB at Medium.
// Fri Dec 25 (evening): no level change and no personnel change; This Is Anfield calls Van Dijk a late call and Football Talk names Gomez for Araujo.
// Sat Dec 26 (morning, matchday): no level change and no personnel change; Van Dijk still listed doubtful (CBS Sports; The L Files), Gomez held at LCB.
// Sat Dec 26 (evening): re-pointed at Aston Villa away after Hull 1-1 Liverpool, on the Hull eleven (Squawka's predicted eleven matches it). RCB, LDM High; LCB, RB, RDM, CAM Medium;
//   LAM, RAM Low (Gakpo and Barcola doubts who could return, Squawka; Liverpool FC). Overall Medium.
// Sun Dec 27 (morning): LB High to Medium, now Tsimikas for the suspended Kerkez (Liverpool FC), no named preview since the ban. Other levels unchanged.
// Sun Dec 27 (evening): no level change and no personnel change; no new injury reported, Gakpo and Barcola still doubts (Rousing The Kop; Squawka).
// Mon Dec 28 (morning): no level change and no personnel change; Sports Mole makes Gakpo and Barcola minor doubts, Van Dijk a major doubt, Gravenberch out.
// Mon Dec 28 (evening): no level change and no personnel change; Brit Brief and Anfield Index expect Araujo and Wirtz back, held until the club's team news.
// Tue Dec 29 (morning): ONE personnel change, Araujo for Gomez at LCB; LCB Medium to High and LB Medium to High (Araujo and Tsimikas in every preview read since Monday).
// Tue Dec 29 (evening): RB Medium to Low (the previews split Frimpong and Szoboszlai); RDM Medium to High (Nyoni in both); LAM Low to Medium (Ngumoha in both, flank differs); CAM now Wirtz, Medium; RAM now Barcola, Low.
// Wed Dec 30 (morning, matchday): no personnel change; no new named eleven since Tuesday evening. RB Low to Medium (Frimpong in Sports Mole's and Opta Analyst's elevens); RDM High to Medium (Sports Mole pairs Mac Allister with Szoboszlai).
// Wed Dec 30 (evening): re-pointed at Coventry at home after Aston Villa 2-5 Liverpool. GK, LCB, RCB, LDM, RDM, ST High (all started and finished the comeback);
//   LB Medium (Kerkez back from a ban); RB Low (Frimpong hooked at half-time); LAM, CAM Medium (flanks not stated by the club); RAM Low (Barcola's injury unconfirmed).
// Thu Dec 31 (morning): 4-2-3-1 matched to Premier League News Now's eleven. LB Medium to High (Kerkez named); LCB High to Medium (Araujo's late exit, no FPL flag);
//   RB Low (now Szoboszlai, previews split); LAM Medium (Ngumoha); CAM Medium (Wirtz); RAM Low (Frimpong out of position).
// Fri Jan 1 (morning): RB Low to Medium (Sports Mole's eleven joins Premier League News Now's in playing Szoboszlai there); no personnel change.
// Thu Dec 31 (evening): no level change; Barcola's injury reported as cramp (CaughtOffside, citing L'Equipe) but he may be rested, so RAM stays Low.
// Fri Jan 1 (evening): LB High to Medium (Kerkez ill in Villa week, Sports Mole); LCB Medium to High (Van Dijk 'very difficult', Liverpool FC); no personnel change.
// Sat Jan 2 (morning, matchday): RAM stays Low but now Chiesa (The False 9's updated eleven), Frimpong the alternative; other levels unchanged.
export const SLOT_CONFIDENCE = {
  GK: "High",
  LB: "Medium",
  LCB: "High",
  RCB: "High",
  RB: "Medium",
  LDM: "High",
  RDM: "High",
  LAM: "Medium",
  CAM: "Medium",
  RAM: "Low",
  ST: "High",
};


// ─── Per-slot rationale ────────────────────────────────────
// The editorial note shown beneath each slot. Refreshed by the daily run. Re-pointed Sun Nov 8 (evening) at Manchester United at home after Crystal Palace 1-3 Liverpool, against the XI that started at Selhurst (ESPN). Re-pointed Sun Nov 1 (evening) at Fenerbahçe away (UCL) after Liverpool 0-1 Arsenal, against the Anfield XI. Re-pointed Wed Oct 28 (evening) at Arsenal at home after Liverpool 1-1 Chelsea (6-5 pens), against The False 9's and OG's XIs. Reviewed Tue Oct 27 (evening) for Chelsea after Iraola's press conference, against Rush The Kop's and The Hard Tackle's XIs; four personnel changes. Reviewed Tue Oct 27 (morning) for Chelsea against Sports Mole's and Goal's XIs; no personnel change. Re-pointed Sun Oct 25 (evening) at Chelsea in the Carabao Cup after Liverpool 2-0 Brighton, against The False 9's XI. Previously reviewed Sun Oct 25 (morning, matchday) for Brighton against Liverpool.com's 6am XI and Dave.sport's preview. Previously reviewed Sat Oct 24 (morning) for Brighton against Saturday's three predicted XIs (Sports Mole; The False 9; The Hard Tackle). Previously reviewed Fri Oct 23 (evening) for Brighton against Iraola's Friday press conference. Previously reviewed Fri Oct 23 (morning) for Brighton against the Evening Standard's predicted XI. Previously reviewed Thu Oct 22 (evening) for Brighton against Thursday's training reports (Sky Sports; Liverpool Echo). Previously reviewed Thu Oct 22 (morning) for Brighton against Brit Brief's preview and The False 9's FPL figures. Previously reviewed Wed Oct 21 (evening) for Brighton against Rush The Kop's injury list; no new preview. Previously reviewed Wed Oct 21 (morning) for Brighton after Iraola's explanations of Tuesday's selection; no new preview. Previously reviewed Tue Oct 20 (evening) for Brighton at home, after Liverpool 4-3 Villarreal, against Squawka's Brighton XI. Previously reviewed Mon Oct 19 (morning) for Villarreal against Sports Mole's Monday XI and The Stats Zone's preview. Previously reviewed Sun Oct 18 (evening) for Villarreal against Eurosport's and Sports Mole's evening XIs. Previously reviewed Sun Oct 18 (morning) for Villarreal. Previously reviewed Sat Oct 17 (evening), after Brentford 1-2 Liverpool, for Villarreal. Previously reviewed Sat Oct 17 (morning, matchday) against the Liverpool Echo's four XIs (Brit Brief) and The Football Faithful's preview.
// Originally set Wed Sep 23 (evening) against the confirmed XI and player ratings from Bournemouth 0-1 Liverpool. The next
// fixture, Manchester City at Anfield on Sunday 11 October at 4.30pm, was the target then; since Sat 26 Dec (evening) it is Aston Villa away, Wednesday 30 December, 8.15pm.
export const SLOT_RATIONALE = {
  GK: "Sat Jan 2, morning - Alisson, in goal in The False 9's updated eleven and every other read this week (The False 9; Sports Mole). High.",
  LB: "Sat Jan 2, morning - Kerkez, back from his ban in The False 9's eleven but listed at 75 per cent for illness on its FPL table (The False 9). Medium.",
  LCB: "Sat Jan 2, morning - Araujo, with Van Dijk at 25 per cent and listed out by This Is Anfield (The False 9; This Is Anfield). High.",
  RCB: "Sat Jan 2, morning - Jacquet, Araujo's partner in The False 9's eleven, the pairing that finished the comeback at Villa Park (The False 9; Liverpool FC). High.",
  RB: "Sat Jan 2, morning - Szoboszlai, the right-back in both The False 9's and Sports Mole's elevens (The False 9; Sports Mole). Medium.",
  LDM: "Sat Jan 2, morning - Mac Allister, in the pivot in The False 9's eleven after goals at Hull and Villa Park (The False 9; Liverpool FC). High.",
  RDM: "Sat Jan 2, morning - Nyoni, with Gravenberch and Endo both on The False 9's absentee list (The False 9). High.",
  LAM: "Sat Jan 2, morning - Ngumoha, wide left in The False 9's eleven, with Gakpo at 75 per cent and left out (The False 9). Medium.",
  CAM: "Sat Jan 2, morning - Wirtz, the ten in The False 9's eleven (The False 9). Medium.",
  RAM: "Sat Jan 2, morning - Chiesa, in for Frimpong in The False 9's 4.08am update; earlier previews kept Frimpong there, so the slot is still a guess (The False 9; Sports Mole). Low.",
  ST: "Sat Jan 2, morning - Isak; Munoz is at 75 per cent and The False 9 would not start him (The False 9). High.",
}

// ─── Alternatives per slot ──────────────────────────────────────────────────
// Top 1-2 alternatives for each slot. Populated by the predictor; hand-set
// initially. The UI shows these on hover as "Also considered". Keyed to
// 4-2-3-1 (the season-closing baseline shape).
export const ALTERNATIVES = {
  GK:  [{ playerId: 2, reason: "Mamardashvili · cup keeper" }, { playerId: 27, reason: "Woodman · third choice" }],
  LB:  [{ playerId: 32, reason: "Tsimikas · if Kerkez is unwell" }],
  LCB: [{ playerId: 5, reason: "Gomez · if Araujo is sore" }, { playerId: 10, reason: "Leoni · debut at Villa Park" }],
  RCB: [{ playerId: 10, reason: "Leoni · back from ACL" }],
  RB:  [{ playerId: 9, reason: "Frimpong · the fit specialist" }],
  LDM: [{ playerId: 15, reason: "Szoboszlai · if not at right-back" }],
  RDM: [{ playerId: 15, reason: "Szoboszlai · if not at right-back" }],
  LAM: [{ playerId: 22, reason: "Gakpo · 75%, minor issue" }, { playerId: 31, reason: "Koumas · scored at Villa" }],
  CAM: [{ playerId: 15, reason: "Szoboszlai · if Frimpong plays RB" }],
  RAM: [{ playerId: 9, reason: "Frimpong · earlier previews' pick" }, { playerId: 30, reason: "Barcola · 75%, four yellows" }],
  ST:  [{ playerId: 28, reason: "Munoz · 75%, illness" }, { playerId: 31, reason: "Koumas · bench option" }],
};

// ─── Prediction confidence & metadata ───────────────────────────────────────
// Overall confidence chip shown above the pitch. Enriched with predictor
// metadata when generated by lineupPredictor.js.
export const PREDICTION_NOTE = {
  level: "Medium",
  generated_at: "2027-01-02T09:45:00Z",
  reason: "Sat Jan 2, morning (matchday). Coventry at Anfield, 3pm GMT today (Premier League). ONE personnel change: Chiesa for Frimpong at RAM, matching The False 9's eleven updated at 4.08am; the other ten are unchanged. Van Dijk is at 25 per cent and listed out (The False 9; This Is Anfield), and Barcola, Gakpo and Munoz, all at 75 per cent, are held out until the team sheet. Eight of these eleven started at Villa Park. Overall Medium.",
};
