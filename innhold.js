/* Vikedal edition. Only editorial content in this file is trusted HTML.
   Personal dedications are inserted separately as text in leser.js. */
const edition=[];
const add=(title,html,style='')=>edition.push({title,html,style});
const kicker=txt=>'<div class="k">'+txt+'</div>';
const heading=(k,t)=>kicker(k)+'<h2>'+t+'</h2>';
const pic=(name,alt)=>'<img src="assets/'+name+(name==='merke'?'.svg':'.png')+'" alt="'+alt+'">';
const ref=s=>'<small>'+s+'</small>';
const text=(k,title,body,source='')=>add(title,heading(k,title)+body.split('|').map((p,i)=>'<p class="'+(i?'':'drop')+'">'+p+'</p>').join('')+(source?'<aside>'+ref(source)+'</aside>':''));
const pause=(k,title,q,cite)=>add(title,kicker(k)+'<h2>'+title+'</h2><blockquote>'+q+'</blockquote>'+ref(cite),'interlude');
const photo=(k,title,file,alt,body)=>add(title,pic(file,alt)+ref(alt)+heading(k,title)+'<p>'+body+'</p>','photo');
const chapter=(num,title,period,sentence)=>add(title,kicker('Kapittel '+num)+'<div class="year">'+period+'</div><h2>'+title+'</h2><p>'+sentence+'</p>','chapter');
const list=(k,title,items,end='')=>add(title,heading(k,title)+'<dl>'+items.map(([a,b])=>'<dt>'+a+'</dt><dd>'+b+'</dd>').join('')+'</dl>'+ref(end),'record');
const press=(k,t,date,head,news,after)=>add(t,heading(k,t)+'<article class="paper">'+'<div class="mast">Lauvhamn Tidende</div><div class="stamp">'+date+'</div><h3>'+head+'</h3><p>'+news+'</p></article><p class="last">'+after+'</p>','press');
const toc=[[4,'På sporet av familien'],[8,'Marta og kjøkkenbordet'],[13,'Helga og de seks plassene'],[19,'Liv får en egen saks'],[25,'Åtte år i Bergen'],[33,'Rommet ved kaia'],[41,'Det som ble igjen'],[45,'Kilder og etterord']];

// 1–7
add('Omslag',kicker('Tre generasjoner i Lauvhamn')+'<h1>Der båten<br><i>la til</i></h1>'+pic('kaia','Tre kvinner på kaia')+'<h3>Familien Vikedal</h3>'+kicker('Arveord'),'cover');
add('Gavehilsen',pic('merke','')+'<h2 id="to">Til familien</h2><p id="words">Til dere som kan navnene på bildet, og dere som en dag vil spørre hvem de var.</p><p id="from"></p>','dedication');
add('Innhold',heading('Lauvhamn og Bergen','I denne boka')+'<ol>'+toc.map(([n,t])=>'<li><a href="#'+n+'">'+t+'<b>'+n+'</b></a></li>').join('')+'</ol>','contents');
text('Forord','Den blanke baksiden','En gang visste alle hvem som var på bildet. Så ble det lagt i en skuff, og en dag var det blitt et spørsmål.|Den yngste av de tre er lett å kjenne igjen. Hun har en liten skjevhet i smilet som går igjen på alle bildene av henne, også det vi har fra syttiårsdagen. Det er Liv.|Men hvem står ved siden av henne? Og hvem er det egentlig som skal reise?|Vi begynte med det lille fotografiet. Det første svaret fant vi hos den som sto lengst til høyre. Hun hadde tatt vare på omtrent hver eneste papirlapp som kom inn døra.');
list('En gren av familien','Fra mor til datter',[
 ['Marta Vikedal · Født i 1879','Moren til Helga og mormoren til Liv. Det var hjemme hos henne det første sykurset ble holdt. Hun er kvinnen med skaut på bildet.'],
 ['Helga Vikedal · Født i 1903','Datter av Marta og mor til Liv. Helga underviste i søm før hun selv fikk barn. Hun står til venstre på kaia.'],
 ['Liv Vikedal · Født i 1930','Helgas datter. Hun tok veien om Bergen før hun fikk sitt eget skilt på veggen hjemme i Lauvhamn. På bildet står hun i midten.']
],'A · Familiens slektsskisse og album');
add('To steder',heading('Langs kysten','To steder, én reise')+'<div class="route"><b>Lauvhamn</b><div>Sommeren 1954　↘<br>↖　Høsten 1962</div><b>Bergen</b></div><p>Lauvhamn ligger i en fjord på Vestlandet. Til Bergen dro Liv med rutebåten. Hun hadde utsikt til den samme ruta fra vinduet hun fikk åtte år senere.</p>'+ref('Skjematisk reise · Reiseruten er forenklet.'),'journey');
photo('Albumet','Et skrin med to rom','syskrin','Syskrinet med den lyse knappen','Øverst lå tråden og den tunge saksa. Under det løse brettet fant vi brevene fra Bergen. I bunnen, brettet fire ganger, lå den eldste lappen i hele skrinet.');

// 8–12
chapter('I','Marta og kjøkkenbordet','1879','En regning fra krambua kan brukes to ganger. Det visste Marta.');
text('Marta · Lauvhamn','Arket fra krambua','Det er et hull i ene hjørnet. Kanskje har regningen sittet på en spiker, sammen med resten av husholdningen. Hvor lenge den hang der, er det ingen som kan si.|På forsiden har en stø hånd ført opp kaffe, lampeveker og et halvt pund såpe. Kaffen er strøket over med to streker. Ved siden av har noen med blyant skrevet «betalt».|På den andre siden begynner det med en mye spissere skrift. En rad med navn, tett i tett for å få plass. Familien mener det er Martas hånd.','B · Udatert regning. Håndskriften er identifisert av familien.');
list('Udatert · Avskrift','Baksiden av lappen',[
 ['Øverst til venstre','«Låne to kopper.»'],
 ['Midt på arket','«Anna, Kristine, Berte, Signe, Inga, Marie, Marta, Helga.»'],
 ['Langs kanten','«Husk den lille skammelen.»'],
 ['På tvers, med svakere strek','Et tall som kan være 6 eller 8. Nederste del av tallet forsvinner inn i bretten.']
],'B · Vi har beholdt rekkefølgen på navnene.');
text('Marta · Et familieminne','Plassen ved ovnen','Liv fortalte at mormoren pleide å sette seg ved ovnen når det kom besøk. Det var den eneste plassen ved bordet hvor en måtte reise seg hver gang noen skulle ha mer varmt vann.|Hun hadde spurt hvorfor Marta ikke heller satte seg ved vinduet. Der var det dessuten bedre lys.|Svaret kunne Liv fremdeles gjengi mange år senere. Fra ovnen kunne Marta følge med på alt som foregikk rundt bordet. Fra vinduet så hun bare hva som skjedde ute.','E · Livs erindringer, fortalt til familien i 2000.');
photo('Albumet · Kjøkkenet','De to koppene','kjokken','Helga og Marta ved bordet','På bordet mellom mor og datter står to kopper med samme blomsterkant. Om dette var koppene på lappen, får vi aldri vite. Spørsmålet er hvorfor Marta trengte å låne dem.');

// 13–18
chapter('II','Helga og de seks plassene','1926','En liten notis sto på tredje side den første lørdagen i februar.');
press('6. februar 1926','En plass ved bordet','Lørdag 6. februar 1926　 ·　 Side 3','Sykursus i hjemmet','Frøken Helga Vikedal holder fra tirsdag et seks ukers kursus i lapping og omsøm hos sin mor, fru Marta Vikedal. Deltagerne bedes medbringe eget sytøi. Der er plass for seks.','Notisen forteller oss to ting. Den sier hvem Helga var datter av, og den sier at det var Helga, den yngste, som skulle undervise. Den gangen var hun i begynnelsen av tjueårene.');
text('To kilder','Åtte navn','Seks elever, en lærer og en vertinne. Legger vi dem sammen, er det åtte rundt kjøkkenbordet. Akkurat så mange som på lappen.|Og de to siste navnene er Marta og Helga.|Det er fristende å se for seg at det var denne tirsdagen de manglet to kopper. Men lappen har ingen dato, og avisa oppgir ingen navn på elevene. Vi har heller ingen deltakerliste som kan knytte de seks andre navnene til kurset.|Vi lar lappen og notisen ligge ved siden av hverandre.','B · Lappen og notisen. Sammenhengen er mulig, men uavklart.');
pause('Fra familien','Den som lærte bort','«Mamma kunne sitte en hel kveld og rekke opp en søm. Hun sa alltid at det tok kortest tid å gjøre det ordentlig med en gang.»','E · Liv om Helga, 2000.');
list('Helgas lille arbeidsbok','Hva de kunne øve på',[
 ['En utslitt mansjett','«Snu stoffet før De finner frem en lapp fra kurven. Det er ofte mer igjen på vrangen.»'],
 ['En lomme som revner','«Begynn ovenfor riften. Sy fast i det som holder.»'],
 ['Et skjørt med for kort fald','«Sprett forsiktig. Press med en fuktig klut.»']
],'F · Udatert hefte med tre arbeidsbeskrivelser. Vi vet ikke om det ble brukt på kurset i 1926.');
text('Helga · Mellom arkene','Den skjulte stripen','En stripe mørk ull ligger brettet rundt den siste siden i heftet. Fire små sting holder den fast til papiret. Når vi løfter den, kommer den opprinnelige blåfargen fram.|Liv har en forklaring på hvorfor moren sydde stoffet inn i boka. Når en kunde kom med et plagg, la Helga prøver fra kurven ved siden av for å sammenligne fargene. Det gjorde hun ute på trappa.|Inne på kjøkkenet kunne hun få blått og svart til å passe perfekt. Så snart hun kom ut i dagslys, så hun forskjellen.','E og F · Et minne fra barndommen og et bevart stykke ull.');

// 19–24
chapter('III','Liv får en egen saks','1930','Først var det bare lov å klippe i papir.');
text('Liv · Barndom','Spor etter papir','De første mønstrene Liv klippet ut, hadde trykk på begge sider. Noen stammer fra gamle aviser. På en liten dukkeerm står det fremdeles «avgang frå kaien».|Det er lett å se hvilken av ermene hun laget først. Den ene har små hakk hele veien rundt. På den andre er buen over skulderen jevn.|Liv husket hvor hun satt. Hun satt på gulvet med papiret på den lille skammelen. Plassen ved bordet var opptatt.','E og G · Minnet om skammelen kan ikke datere regningslappen.');
pause('En merkelapp','Til Liv','«Denne får du beholde selv. Du skal ikke behøve å spørre hver gang.»','G · Kort i esken med den lille saksa. Underskriften er borte.');
text('Liv · Et familieklenodium','To forskjellige sakser','Den vesle saksa i esken er så slitt i festet at den ikke lenger biter gjennom et vanlig ark. Liv beholdt den likevel.|Den andre var tyngre. Den hadde lange blader og ett håndtak som var stort nok til tre fingre. I arbeidet skulle det nederste bladet ligge flatt mot bordet mens stoffet ble klippet.|Familien var lenge sikker på at den store saksa hadde vært med på turen til Bergen. Så leste vi etterskriften i det første brevet på nytt.','C og G · Brevet sier at Liv måtte låne saks. Hvilken saks hun senere eide, står åpent.');
list('Fra albumet','Før avreisen',[
 ['Kjolen','Små, lyse ruter på mørk bunn. På et annet bilde, tatt i en hage, har Liv en kjole i nesten samme stoff.'],
 ['Kofferten','To beslag, lyst håndtak og en mørk stripe langs lokket. På et bilde fra 1962 er håndtaket byttet ut.'],
 ['Pakken','Gråpapir og hyssing. Vi vet hvem som holdt den, men ikke hva som lå inni.']
],'A · Beskrivelser fra familiens album.');
photo('Lauvhamn · Sommeren 1954','Den siste knappen','kaia','Fra venstre Helga, Liv og Marta','Helga har to fingre i kragen på kjolen til Liv. Det er lett å tenke seg at det er en knapp som skal kneppes. Det kan like gjerne være en tråd hun vil ha vekk.');

// 25–32
chapter('IV','Åtte år i Bergen','1954','De første linjene hjem handlet om middagen. Arbeidet kom til slutt.');
text('Sommeren 1954','Et brev uten frimerke','Konvolutten er borte. Brevet lå brettet med den blanke siden ut, og i bretten lå det et lite dryss av mørke tråder. På det første arket har Liv skrevet med blått blekk. Det siste er ført med blyant.|En hel side er viet hybelen. Vinduet slo innover, så hun måtte flytte alle blomstene før hun kunne lufte. Det var en knagg bak døren som hun ikke rakk opp til uten å stå på en stol.|Av de tre kvinnene på bildet fra kaia er én allerede innlosjert i byen. Det er Liv som skriver.','C · Brev fra Liv til Helga, datert i Bergen.');
add('Brevet fra Bergen',heading('17. juni 1954','Kjære mamma')+'<div class="letter"><p>Du kan si til mormor at jeg kom vel fram. Kjolen er alt lagt ut i livet. De har så god middag her at dere får meg snart hjem igjen.</p><p>Jeg lar blomstene stå på gulvet nå. Hun sier det ikke gjør noe bare jeg ser etter at det er vann på skålen. Jeg har fått låne den blå muggen.</p><p>Hils alle hjemme.<br>Din Liv</p><p>Mandag skal jeg møte på systua. Jeg får låne saks den første uken.</p></div>'+ref('C · Utdrag av brevet fra Bergen. Mellomliggende avsnitt er utelatt.'),'letterpage');
text('Bergen · Den første uken','Hun fikk låne saks','Kjolen måtte allerede sys ut. Det er det hun vil at mormoren skal få høre. De må ha kjent hverandres sans for overdrivelser.|Da Liv mange år senere fortalte om dagene på hybelen, var det havregrøten hun husket. Hun spiste den sittende på sengekanten. Bordet fikk hun først til jul.|Og saksa? I den trygge formuleringen «jeg får låne» ligger det et lite spørsmål som ingen lenger kan besvare. Lå den store saksa igjen hjemme, eller var den ennå ikke kjøpt?','C og E · Brevet forteller om en avtale. De andre detaljene er fra Livs egne minner.');
pause('Bergen · Liv forteller','På den andre siden','«Den første dagen gikk jeg over på den andre siden av gaten og så opp på vinduene. Jeg ville vite hvilket som var mitt.»','E · Liv om den første arbeidsdagen i Bergen.');
list('Hybelen · En uke i november','Et regnestykke',[
 ['Mandag','To trådsneller og en pakke nåler. Liv førte beløpet til høyre og satte en liten strek under.'],
 ['Onsdag','«Hjem.» I margen står det porto. Selve brevet har vi ikke funnet.'],
 ['Lørdag','«Satt av til jul.» Den samme linjen går igjen på fem av de neste seks ukebladene.']
],'H · Regnskapshefte med ukenotater. Heftet mangler årstall.');
text('Arbeidsdagene','Et nytt navn på sømmen','På kjøkkenet hos Helga hadde det bare hett å ta inn eller legge ut. Nå lærte Liv et helt ordforråd hun syntes moren skulle få del i.|Hun samlet de nye ordene bakerst i regnskapsheftet. Foran et av dem har hun tegnet en løkke med en prikk i hver ende. Ved siden av står det «slik som på den blå kåpen din».|Det er den eneste gangen kåpen nevnes. Likevel kan vi se for oss hvordan hun forklarte noe ukjent ved å minne Helga om en søm de kjente begge to.','H · Notat ved en liten pennetegning, bakerst i heftet.');
text('Bergen · 1962','Hvem skrev først?','Hjemreisen begynner med et spørsmål på et postkort. «Står det lille rommet fremdeles tomt?» Liv ber moren gå innom og se hvor langt det er fra døren til det første vinduet.|Vi har ikke Helgas svar. På baksiden av kortet har noen skrevet et mål i centimeter, med en annen blyant enn den som ble brukt til adressen. Det er det eneste sporet etter et mulig ærend.|Noen måneder senere dukker Livs navn opp i avisa hjemme. Nå vet vi også hvilket rom hun hadde spurt om.','I · Postkort fra Bergen, poststemplet våren 1962.');

// 33–40
chapter('V','Rommet ved kaia','1962','Det var en gang et postrom. Nå ventet en symaskin ved vinduet.');
photo('Fotoalbumet · September','Utsikten fra bordet','systue','Liv ved arbeidsbordet i Lauvhamn','Til venstre for vinduet står maskinen. Til høyre ligger stoffet i ruller. På bordet foran Liv er et mønster brettet ut. Lenger ute på fjorden er vannet helt lyst.');
press('7. september 1962','Tilbake i Lauvhamn','Fredag 7. september 1962　 ·　 Side 2','Ny systue i det gamle postrommet','Etter åtte år i Bergen har Liv Vikedal igjen slått seg ned på hjemstedet. Mandag tar hun imot de første kundene i postens gamle lokale ved kaia. Frøken Vikedal vil også holde kveldskurs i omsøm så snart hun får bord og stoler i hus.','Denne fredagen har avisa satt av en liten spalte til Liv. Åpningen ligger fremdeles tre dager fram i tid.');
text('Mandag 10. september','Den første kunden','Først i ordreboka står det ganske enkelt «bukse». På linjen under er det tegnet en lang strek. Så kommer «ny lomme, høyre side».|Vi finner ingen brudekjole eller ny vinterkåpe denne mandagen. Vi finner en bukse med en ødelagt lomme og, lenger ned på siden, et forklestykke som skal få nye bånd.|Det er en liten begynnelse, men datoen er viktig. Vi vet nå at Liv faktisk tok imot arbeid den mandagen hun hadde lovet avisa.','J · Systuas ordrebok. Første daterte side, 10. september 1962.');
list('Systuas ordrebok','Tre måter å betale på',[
 ['Med en gang','Noen linjer er strøket tvers over. Ved siden av står et tall og ordet «betalt».'],
 ['Litt etter litt','Ved den grønne kåpen er det notert et lite beløp for hver av tre lørdager.'],
 ['Med en tjeneste?','Etter en oppføring for gardiner står «to stoler» i margen. Liv har ikke skrevet hvem stolene tilhørte eller hva hun mente med notatet.']
],'J · November og desember 1962. Notatet om stolene kan tolkes på flere måter.');
pause('En stemme fra systua','Når fløyta gikk','«Hun visste alltid hvor langt hun rakk å sy før båten hadde lagt til. Fra første støt kunne hun få i to knapper.»','K · En av familiens fortellinger, skrevet ned til Livs syttiårsdag.');
text('Sammenfall','Et nytt kurs?','Det går trettiseks år mellom de to avisnotisene. I begge er det satt av plass til et kurs i omsøm.|Helga trengte seks elever for å fylle plassene på kjøkkenet. Liv trengte bord og stoler. Det står ingenting om hvor mange hun hadde plass til.|Kanskje var det derfor noen skrev «to stoler» i margen i ordreboka. Vi har lett etter en kunngjøring til, en kvittering for leie av lokale eller navnene på elevene. Foreløpig må vi nøye oss med det avisa faktisk skrev om planene.','B, D og J · Vi har ikke funnet belegg for at Liv gjennomførte kurset.');
text('Ettermiddag ved fjorden','Hvem satt i vinduet?','Livs beskrivelse av utsikten forandret seg etter hvert. Den første tiden var hun opptatt av båten. Senere fortalte hun oftere om dem som sto på land.|Hun kunne se hvem som hadde tatt på seg kåpe om sommeren, hvem som kom bærende med blomster, og hvem som hadde gått ned til kaia i god tid, bare for å ha noen å snakke med.|Da vi spurte om noen pleide å vinke opp til henne, lo hun. Hun satt jo i første etasje. Folk banket på ruta.','E · Samtale med Liv i 2000.');

// 41–48
chapter('VI','Det som ble igjen','2000','Et bord, ei eske og en historie som stadig fikk en ny slutt.');
photo('Det familien tok vare på','En lys knapp','syskrin','Perlemorsknappen og det rutete stoffet','Blant de mørke knappene lå én lysere enn de andre. På bildet fra kaia er det umulig å få øye på knappene i kjolen. Kanskje er det like greit. Denne kan ha tilhørt hvem som helst.');
text('Livs syttiårsdag','Bildet går rundt','Den sommeren Liv fylte sytti, gikk bildet rundt bordet. På et ark noterte familien hvem som var hvem, fra venstre mot høyre. Først skrev én av dem «mormor». Så ble det sagt at det kom an på hvem som så på bildet.|For Liv var Marta mormor. For Helga var hun mor. Og for den som skrev, var mormor et helt annet menneske.|På den siste linjen står det derfor bare tre navn. Helga, Liv og Marta. Den som skrev, lot arket ligge i albumet. Baksiden av fotografiet er fremdeles blank.','A og K · Albumarket og familiens notater fra 2000.');
list('Tre generasjoner','Årene vi kjenner',[
 ['1879 · 1903 · 1930','Marta, Helga og Liv blir født, med henholdsvis 24 og 27 år mellom fødselsårene.'],
 ['6. februar 1926','En liten notis inviterer til kurs på kjøkkenet hos Marta.'],
 ['17. juni 1954','Liv skriver fra Bergen og forteller om arbeidet hun skal begynne i.'],
 ['7. og 10. september 1962','Først kommer avisnotisen, så den første daterte siden i ordreboka.'],
 ['Sommeren 2000','Tre navn skrives ned på et løst ark i albumet.']
]);
list('Kilder · 1 av 2','Papirene i skrinet',[
 ['A · Album og slektsskisse','Årstall for de tre fødslene, mor og datter i to ledd og arket med navnene på bildet. Fotograf og eksakt dato for avskjeden er ukjent.'],
 ['B · Lauvhamn Tidende og en løs lapp','«Sykursus i hjemmet», 6. februar 1926, side 3. Regningen fra krambua er udatert. Det er usikkert om den gjelder kurset.'],
 ['C · Brev til Helga','Bergen, 17. juni 1954. Utdraget på side 27 gjengir starten og slutten av brevet.'],
 ['D · Lauvhamn Tidende','«Ny systue i det gamle postrommet», 7. september 1962, side 2.']
]);
list('Kilder · 2 av 2','Heftene og minnene',[
 ['E · Samtalen med Liv','Familiens notater fra et besøk i 2000. Liv fortalte om barndommen, Bergen og de første årene i systua.'],
 ['F og G · Arbeidsheftet og sakseesken','Helgas udaterte hefte med en blå stoffprøve. Eske med saks, mønstre i avispapir og et kort til Liv.'],
 ['H og I · Papirer fra Bergen','Udatert regnskapshefte med sømbeskrivelser. Postkort til Helga, våren 1962.'],
 ['J og K · Lauvhamn','Systuas ordrebok fra 1962 og fortellinger samlet til fødselsdagen i 2000.']
]);
text('Etterord','En plass til','Når en bok er ferdig, er det gjerne da noen husker noe. Et navn som aldri ble skrevet ned. En liten ting som lå i en skuff, og som plutselig passer til noe på et fotografi.|Det er særlig ett spørsmål som blir igjen her. Hva holdt Marta i hendene den dagen hun fulgte Liv til båten?|Vi har sett på knuten i hyssingen, lest brevene og spurt dem som husker henne. Enda er det ingen som vet.|Om du en dag finner svaret, kan du skrive det på et ark og legge det inn akkurat her.');
add('Siste side',pic('merke','')+'<h2>Der båten<br><i>la til</i></h2>'+kicker('Familien Vikedal')+'<p>Lauvhamn · Bergen</p>','end');
