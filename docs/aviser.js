const aviser={
  1926:{
    dato:'Lørdag 6. februar 1926',side:3,tittel:'Sykursus i hjemmet',
    tekst:'Frøken Helga Vikedal holder fra tirsdag et seks ukers kursus i lapping og omsøm hos sin mor, fru Marta Vikedal. Deltagerne bedes medbringe eget sytøi. Der er plass for seks.'
  },
  1962:{
    dato:'Fredag 7. september 1962',side:2,tittel:'Ny systue i det gamle postrommet',
    tekst:'Etter åtte år i Bergen har Liv Vikedal igjen slått seg ned på hjemstedet. Mandag tar hun imot de første kundene i postens gamle lokale ved kaia. Frøken Vikedal vil også holde kveldskurs i omsøm så snart hun får bord og stoler i hus.'
  }
};

// Samme tekst brukes i trykkoriginalen, bildebeskrivelsen og avskriften.
function avisutklipp(aar){
  const {tittel,dato,side,tekst}=aviser[aar];
  const kilde='Lauvhamn Tidende, '+dato.toLowerCase()+', side '+side;
  const bilde='assets/avis-'+aar+'.jpg';
  return '<figure class="utklipp">'+
    '<a class="zoom" href="'+bilde+'" target="_blank" rel="noopener" aria-label="Forstørr '+tittel+' i ny fane">'+
    '<img src="'+bilde+'" alt="'+kilde+'. '+tittel+'. '+tekst+'"></a>'+
    '<details><summary>Les avskriften</summary><small>'+kilde+'</small><h3>'+tittel+'</h3><p>'+tekst+'</p></details>'+
    '</figure>';
}
