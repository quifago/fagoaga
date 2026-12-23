// Lo que une a las ramas: la casa de Oiartzun, las personas nuevas, los documentos y el esquema del tronco
Object.assign(SRC,{
'Σ':['Ejecutorial de hidalguía de Fagoaga, Dutari, Borda y Galaynena, Pamplona, 1820. Biblioteca Navarra Digital','https://binadi.navarra.es/opac/ficha.php?informatico=00025374'],
'Π':['PARES, fichas con el apellido Fagoaga','https://pares.cultura.gob.es/ParesBusquedas20/catalogo/find?nm=&texto=Fagoaga'],
'Ψ':['PARES, salvaguarda a Juan de Fagoaga, 1492','https://pares.cultura.gob.es/ParesBusquedas20/catalogo/description/1629690'],
'Ξ':['PARES, ejecutoria de Martín de Fagoaga y Ana de Zuloaga, 1575','https://pares.cultura.gob.es/ParesBusquedas20/catalogo/description/6126193'],
'Δ':['Geneanet, árboles e índices parroquiales con el apellido Fagoaga, 1500–1700','https://es.geneanet.org/fonds/individus/?go=1&nom=FAGOAGA&type_periode=between&from=1500&to=1700'],
'Λ':['Geneanet, árbol de Thomas Calais, familias de Bera','https://gw.geneanet.org/tcalais?lang=es&n=fagoaga&p=miguel'],
'Θ':['Antzinako, linaje Lanz de Bera','https://www.antzinako.org/RepLinajes/lanz3.html'],
'Γ':['Archivo Real y General de Navarra, pleitos de Diego de Fagoaga','https://archivoabierto.navarra.es/'],
});
// id|lugar|nombre|etiqueta|años|año|cónyuge|nota|fuente|padre (? = probable)
const TRP=`fj0|oia|Juan de Fagoaga|Juan, señor en 1492|señor en 1492|1455||El primer dueño de la casa con nombre. En agosto de 1492 los Reyes Católicos lo pusieron bajo su protección, a él, a sus criados, a su ganado y a sus ferrerías. La carta dice que la casa de Fagoaga es suya.|Ψ|
fj1|oia|Juan de Fagoaga|Juan|† antes de 1575|1505||En 1575 Martín de Fagoaga y Ana de Zuloaga pleiteaban por los bienes que había dejado. Enfrente tenían a un clérigo, Pedro de Arvide, hijo de María Juana de Fagoaga. Lo más natural es que Juan fuera el padre de Martín, pero la ficha del pleito no lo dice.|Ξ|?fj0
km1|urd|Miguel de Fagoaga|Miguel, el de Urdax|testó en 1624|1565|María de Echeto|Hijo natural de Martín, el dueño de la casa, y de María de Arrieta. Salió de Oiartzun hacia 1585 con su hermano Juan y se casó en la casa Echetoa de Urdax. En su testamento encargó misas por su padre y por los antepasados de la torre de Fagoaga.|Σ|mar1
kch|zug|Juan de Fagoaga, «Chirripa»|Juan, «Chirripa»|vivía en 1624|1567||Hijo natural de Martín y de Ana de Ralaldipi. En 1585 la justicia de Oiartzun fue contra él por haber prendido fuego a los montes comunales. Huyó con dos hermanos y se quedó en Zugarramurdi.|Σ|mar1
kgn|zug|Tres generaciones sin nombre|Tres generaciones|siglo XVII|1640||El libro de 1820 dice que Ambrosio era tercer nieto de Juan, pero no nombra a los de en medio.|Σ|kch
kam|hnd|Ambrosio de Fagoaga|Ambrosio|activo 1734–1761|1690||Arrendaba la pesquera de salmón de Hondarribia. En 1735 demostró con nueve testigos que descendía de la torre de Oiartzun, y en 1736 la ciudad lo admitió como vecino hidalgo.|ΣΠ|kgn
ks1|zug|Esteban de Fagoaga Echeto|Esteban|casado en 1641|1595|1.ª Graciana de Celayeta. 2.ª María Urdin de Elizagunea, en 1641|Nació en Urdax y pasó a Zugarramurdi con su segunda boda. Los papeles lo llaman unas veces Fagoaga y otras Echeto, el nombre de su casa.|Σ|km1
kgr|zug|Graciana de Fagoaga Celayeta|Graciana|contrato en 1649|1625|Juan de Elizagunea|Hija del primer matrimonio de Esteban. Se casó con el hijo de su madrastra.|Σ|ks1
kj1|zug|Juan de Fagoaga Elizagunea, el mayor|Juan, el mayor|n. 1642|1642|María Galant de Capondeguía, en 1663|Bautizado el 14 de septiembre de 1642.|Σ|ks1
kj2|zug|Juan de Fagoaga Capondeguía|Juan|1679–1740|1679|Catalina de Iriarte († 1739), en 1699|Bautizado el 31 de enero de 1679.|ΣΔ|kj1
kl1|zug|Lázaro de Fagoaga Iriarte|Lázaro|1712–1783|1712|Magdalena de Borda Dolarea, en 1735|Bautizado el 23 de noviembre de 1712.|ΣΔ|kj2
kd1|zug|Juan Bautista Fagoaga Laurencena|Juan Bautista|n. 1802|1802|||Σ|z4
kd2|zug|Ana Bautista Fagoaga Laurencena|Ana Bautista|n. 1803|1803|||Σ|z4
kd3|zug|Juan Tomás Fagoaga Laurencena|Juan Tomás|n. 1806|1806|||Σ|z4
kd4|zug|Juan Domingo Fagoaga Laurencena|Juan Domingo|n. 1810|1810|||Σ|z4
kd5|zug|Juan Martín Fagoaga Laurencena|Juan Martín|n. 1812|1812||Bachiller en Leyes por la Universidad de Alcalá en 1836.|ΣΠ|z4
kd6|zug|María Leonarda Fagoaga Laurencena|M.ª Leonarda|n. 1815|1815|||Σ|z4
kd7|zug|Juana Josefa Fagoaga Laurencena|Juana Josefa|n. 1818|1818|||Σ|z4
kq1|zug|María Ignacia Fagoaga Galaynena|M.ª Ignacia|n. 1793|1793|||Σ|z6
kq2|zug|Ana Bautista Fagoaga Galaynena|Ana Bautista|n. 1797|1797|||Σ|z6
kq3|zug|Juan Tiburcio Domingo Fagoaga Galaynena|Juan Tiburcio|n. 1798|1798|||Σ|z6
kq4|zug|Estefanía Fagoaga Galaynena|Estefanía|n. 1800|1800|||Σ|z6
kq5|zug|Ana Jacinta Javiera Fagoaga Galaynena|Ana Jacinta|n. 1802|1802|||Σ|z6
kq6|zug|Josefa Tomasa Fagoaga Galaynena|Josefa Tomasa|n. 1805|1805|||Σ|z6
kq7|zug|María Eulalia Fagoaga Galaynena|M.ª Eulalia|n. 1807|1807|||Σ|z6
kq8|zug|Miguel Tomás Fagoaga Galaynena|Miguel Tomás|n. 1809|1809|||Σ|z6
kp1|alm|María Vicenta Fagoaga Poveda|M.ª Vicenta|n. 1811|1811|||Σ|x1
kp2|alm|María Josefa Fagoaga Poveda|M.ª Josefa|n. 1813|1813|||Σ|x1
kp3|alm|José Francisco Fagoaga Poveda|José Francisco|n. 1816|1816|Una mujer apellidada González|Juez, con expediente entre 1840 y 1872.|ΣΠ|x1
kg1|mad|Josefa Fagoaga González|Josefa|pensión en 1887|1845||Pidió pensión como huérfana de José Fagoaga Poveda.|Π|kp3
kg2|mad|Emilio Fagoaga González|Emilio|servicio 1869–1875|1848|María Soledad Collazo González|Funcionario de Hacienda. Por apellidos y fechas parece hermano de Josefa. Su viuda pidió la pensión en 1907.|Π|?kp3
kc1|mad|José Fagoaga Collazo|José|estudiante en 1893|1877||Natural de Madrid.|Π|kg2
kc2|mad|Antonio Fagoaga Collazo|Antonio|bachiller en 1901|1884||Natural de Madrid.|Π|kg2
kc3|mad|Miguel Fagoaga Collazo|Miguel|estudiante 1904–1907|1890|||Π|kg2
koj|oax|Juan Bautista de Fagoaga y Miura|Juan Bautista|viajó en 1789|1770||Natural de Urdax. En octubre de 1789 pidió licencia para ir a Oaxaca a vivir con su tía política, María Bárbara de Bustamante. Que tuviera allí una tía política sugiere que un tío suyo Fagoaga ya se había instalado antes.|Π|
bd1|ber|Diego de Fagoaga|Diego, en Bera|vecino en 1637|1605|Ana de Iturria|El Fagoaga más antiguo que he encontrado en Bera. En 1637 el fiscal lo acusa con otros vecinos por unos excesos, y en 1638 reclama 144 libras de Francia a un mulatero de Sunbilla. Tuvo al menos una hija, Domenja. No consta de dónde venía. Por edad podría ser el abuelo de Miguel, pero nadie lo afirma.|ΓΔ|
bd2|ber|Domenja de Fagoaga Iturria|Domenja|siglo XVII|1630||Bautizada en San Esteban de Bera antes de 1650.|Δ|bd1
ls1|les|Jerónimo de Fagoaga|Jerónimo|hacia 1650–1730|1650|María de Alzugaray, en 1685|Nacido en Oiartzun, según varios árboles, y casado en Lesaka, a unos 5 kilómetros de Bera. En 1727 pleiteó con su hijo Juan y su nuera.|ΔΓ|
ls2|ber|María Francisca de Fagoaga Alzugaray|M.ª Francisca|1686–1761|1686|Bautista de Yanci Leguía, en 1708|Nació en Lesaka y vivió en Bera, en la casa Maletenea. Fue vecina de nuestro Miguel, pero no era su hermana.|ΔΘΛ|ls1
ls3|les|Juan de Fagoaga Alzugaray|Juan|n. 1688|1688|Magdalena de Yanci, en 1708||ΔΓ|ls1
ls4|ber|Josefa Antonia de Yanci Fagoaga|Josefa Antonia|n. 1712|1712|Fermín Lanz Lizardi||Θ|ls2
ls5|ber|María Felipa de Yanci Fagoaga|M.ª Felipa|1717–1791|1717|Juan Esteban de Perugorria||Λ|ls2
ig1|oia|Miguel de Fagoaga|Miguel|casado en 1591|1565|Gracia de Udizibar, en Oiartzun||Δ|
ig2|oia|Sanjuan de Fagoaga Udizibar|Sanjuan|n. 1598|1598|María Ruiz de Azcue, en 1621||Δ|ig1
ig3|oia|Joanes de Fagoaga Azcue|Joanes|n. 1622|1622|Francisca de Gaztelumendi||Δ|ig2
ig5|oia|Pascuala de Fagoaga Azcue|Pascuala|n. 1633|1633|José de Iragorri, en 1656||Δ|ig2
ig6|oia|Miguel de Fagoaga Azcue|Miguel|n. 1636|1636|||Δ|ig2
ig4|ign|Pedro de Fagoaga|Pedro|hacia 1662–1738|1662|Mariana de Istillarte, en 1686|El índice de bodas de Igantzi lo anota como venido de Oiartzun. Unos árboles lo hacen hijo de Joanes y Francisca. Otros, de Agustín de Fagoaga y Verónica Apezechea, de Arantza. Por eso su enlace va como probable.|Δ|?ig3
iy1|ign|María Francisca de Fagoaga Istillarte|M.ª Francisca|n. 1685|1685|Martín de Erramuzpe, en 1708||Δ|ig4
iy2|ign|Juan Bautista de Fagoaga Istillarte|Juan Bautista|1692–1773|1692|Graciosa de Zozaya, en 1717||Δ|ig4
iy3|ign|Juan Francisco de Fagoaga Istillarte|Juan Francisco|n. 1695|1695|Catalina de Eguzquiza, en 1721||Δ|ig4
iy4|ign|Joaquín de Fagoaga Istillarte|Joaquín|1699–1765|1699|Magdalena de Goyechea, en 1728||Δ|ig4
gz1|goi|Juanes de Fagoaga|Juanes|casado en 1683|1655|Ángela de Minondo, en Goizueta||Δ|
gz2|goi|Juan de Fagoaga Minondo|Juan|n. 1686|1686|María Catalina Huici, en 1712||ΔΠ|gz1
gz3|goi|Catalina Josefa Fagoaga Huici|Catalina Josefa|hacia 1710–1793|1710|||Δ|gz2
kdj|don|Diego José de Fagoaga Iragorri|Diego José|n. 1682|1682|1.ª María Ignacia de Peña. 2.ª Teresa de Zuaznabar, en 1742|Hermano menor de Francisco, el que se fue a México. Nació en Oiartzun y vivió en Altza.|Δ|jua`;
for(const l of TRP.split('\n')){const[id,w,name,lab,yrs,y,sp,note,src,p0='']=l.split('|');if(P[id])console.error('id repetido',id);const p=p0.replace('?','');P[id]={id,p,q:p0[0]==='?',name,lab,yrs,y:+y,sp,note,src,place:'',k:[]};PB[id]=w;all.push(P[id])}
for(const l of TRP.split('\n')){const a=l.split('|'),p=(a[9]||'').replace('?','');if(p)P[p].k.push(P[a[0]])}
Object.assign(PL,{urd:['Urdax','Navarra',43.267,-1.506],hnd:['Hondarribia','Gipuzkoa',43.366,-1.791],les:['Lesaka','Navarra',43.247,-1.703],ign:['Igantzi','Navarra',43.224,-1.693],goi:['Goizueta','Navarra',43.171,-1.863],alm:['La Puebla de Almoradiel','Toledo',39.595,-3.123],vrb:['Villarrobledo','Albacete',39.269,-2.604]});
for(const l of TRP.split('\n')){const a=l.split('|');P[a[0]].place=PL[a[1]][0]}
const lnk=(c,p,q)=>{const o=P[c];if(o.p&&P[o.p])P[o.p].k=P[o.p].k.filter(k=>k.id!==c);o.p=p;o.q=!!q;P[p].k.push(o)};
lnk('z0','kl1');lnk('mar1','fj1',1);lnk('al1','kg2');lnk('x5','gz2',1);
const U=(id,o)=>Object.assign(P[id],o);
U('mar1',{yrs:'testó en 1595',src:'SΣΞΠ',note:'Dueño de la casa torre y uno de los principales ferrones del valle. En 1575 pleiteó con su mujer por los bienes de Juan de Fagoaga, y en 1587 por los derechos del hierro. El 10 de septiembre de 1595 hizo testamento y reconoció a dos hijos naturales, Miguel y Juan. Los estudios sobre México y el libro de 1820 hablan de él por separado. Que sea el mismo Martín es una deducción: coinciden el nombre, la casa y los años.'});
U('ant',{yrs:'n. hacia 1589',src:'HΔ'});U('mar2',{yrs:'1622–1653',src:'HΔ',sp:'María Bengoechea, en 1641'});U('jua',{yrs:'n. 1644',src:'SHΔ'});
U('z0',{name:'Juan Bautista Fagoaga Borda',yrs:'1740–1812',y:1740,sp:'Catalina Dutari Galainena (1744–1814), en 1761',src:'ΣZΔ',note:'Bautizado en Zugarramurdi el 7 de mayo de 1740. Sus diez hijos pidieron en 1819 que se les reconociera la hidalguía. Para lograrlo reconstruyeron la familia, papel a papel, hasta la torre de Oiartzun.'});
U('z1',{yrs:'bachiller en 1795',y:1773,src:'ZΣΠ',note:'Jurista. Se graduó en Alcalá en 1795 y 1796, fue alcalde del crimen en la Chancillería de Granada y caballero de la orden de Carlos III. Encabezó el pleito de hidalguía de 1819.'});
U('z2',{src:'ZΣ',note:'Vivía en Madrid. Fue director del Banco de San Carlos, el antecesor del Banco de San Fernando.'});U('z3',{src:'ZΣ',note:'Vecino de Madrid en 1819.'});
U('x1',{yrs:'n. 1779',y:1779,sp:'Vicenta Francisca de Poveda, en 1811',src:'AZΣΔ',note:'Administraba la encomienda del Corral de Almaguer y vivía en La Puebla de Almoradiel, en Toledo. De él sale la rama de Madrid.'});
U('z4',{yrs:'n. 1771',y:1771,sp:'María Laurencena Iribarren, en 1801',src:'ZΣ'});U('z8',{yrs:'n. 1776',y:1776,sp:'Miguel Gastambide, en 1801',src:'ZΔ'});
U('z6',{lab:'Joaquín',yrs:'casado en 1790',y:1766,sp:'Tomasa Josefa Galaynena, en 1790',src:'ZΣ',note:'Vecino de Zugarramurdi, con ocho hijos. No hay que confundirlo con su sobrino Joaquín, el banquero.'});PB.z6='zug';P.z6.place='Zugarramurdi';
U('z5',{lab:'Joaquín, banquero',src:'ZKΣΠ',note:'Dirigió en Madrid el Banco Español de San Fernando, antecesor del Banco de España. Dimitió en junio de 1848 y acabó procesado. Caballero de Carlos III en 1833 y gran cruz de Isabel la Católica en 1842. Antes atribuí el cargo a su tío del mismo nombre, pero el tío se casó en 1790 y tendría unos 80 años.'});PB.z5='mad';
U('mig',{yrs:'h. 1670–1735',y:1670,src:'mnΛ',note:'El antepasado más antiguo de la rama de Requena. Murió en Bera el 23 de abril de 1735. El bautismo de su nieto Pedro José, en 1741, lo nombra como abuelo paterno. No se sabe quiénes eran sus padres: es el eslabón que falta para llegar a Oiartzun.'});
U('nor',{yrs:'1707–1787',src:'mnΛ',note:P.nor.note+' Era el dueño de la casa Landaburuchipia, en Bera.'});
U('jfm',{src:'mΠ',note:'El que lleva la familia hacia Requena. Es probablemente el Juan José Fagoaga nacido en Castellón de la Plana del que hay tres papeles en el Archivo Histórico Nacional: abogado de la Audiencia de Valencia en 1826, alcalde mayor de Villarrobledo desde 1830 y juez hasta 1851. Cuadra con su hermano Joaquín, también juez, y con su padre, que estaba en Castellón en 1809. Los papeles no están en internet, y ahí constarían sus padres.'});
U('me1',{note:P.me1.note+' Raimundo y Ramón son el mismo nombre. Puede ser el Ramón Fagoaga casado con Josefa Pérez, de la rama de Castellón.'});
U('rf1',{note:'Un árbol lo llama Ramón y otro Raimundo, casado con Josefa Pérez Ribes. Raimundo de Fagoaga Méndez, hermano de nuestro Juan, trabajó en Valencia esos mismos años. Es probable que sean la misma persona.'});
U('jf1',{note:P.jf1.note+' En 1815 los Fagoaga Méndez vivían en Castellón, así que podría ser nieto de Martín Esteban.'});
U('val0',{note:'Aquí se reúnen los Fagoaga de Castellón y Valencia. No está probado cómo se unen entre sí ni con la rama de Requena: el centro del abanico es una hipótesis, no una persona.'});
U('s0',{note:'Cabeza de la familia Fagoaga de San Salvador. Ninguna fuente dice de dónde llegó. En Oiartzun hubo un Diego José de Fagoaga Iragorri, nacido en 1682, hermano del Francisco que fue a México. Coinciden los nombres, nada más.'});
U('x5',{src:'SΠ',note:'Es probablemente el Juan José de Fagoaga y Huici que salió de Goizueta hacia Nueva España, como criado en 1735 y como mercader en 1743. También podría ser el otro Juan José, soltero, que murió en México en 1752.'});
U('x8',{src:'SΠ',note:'Cabeza de una familia Fagoaga en Oaxaca. En 1789 llegó allí Juan Bautista de Fagoaga y Miura, natural de Urdax, a vivir con una tía política. Parecen de la misma familia.'});
U('al1',{src:'NΠ',note:'Natural de Madrid. Abogado y notario en Altsasu. Por sus apellidos es hijo de Emilio Fagoaga González y María Soledad Collazo.'});
const F3=`fj0|1492|20 ago 1492|Los Reyes Católicos protegen su casa|oia||sal
mar1|1575|27 jun 1575|Pleito por los bienes de Juan de Fagoaga|oia||d75
mar1|1587|16 dic 1587|Pleito por los derechos del hierro|oia||
mar1|1595|10 sep 1595|Hace testamento y reconoce a Miguel y a Juan|oia|Les deja cien reales a cada uno para un vestido y pide a su heredero que los trate como hermanos.|eje
kch|1585|1585|Huye de Oiartzun|oia|La justicia lo persigue por un incendio en los montes comunales.|eje
km1|1585|Hacia 1585|Se va de Oiartzun|oia||eje
km1|1624|21 mar 1624|Hace testamento|urd||eje
ks1|1641|1 sep 1641|Se casa con María Urdin de Elizagunea|zug||eje
kj1|1663|16 ene 1663|Se casa con María Galant de Capondeguía|zug||eje
kj2|1699|3 feb 1699|Se casa con Catalina de Iriarte|zug||eje
kl1|1735|25 ago 1735|Se casa con Magdalena de Borda|zug||eje
z0|1761|10 may 1761|Se casa con Catalina Dutari|zug||eje
z1|1819|13 sep 1819|Gana el pleito de hidalguía con sus hermanos|pam||eje
z5|1848|Jun 1848|Dimite como director del Banco de San Fernando|mad||
kam|1736|23 feb 1736|Hondarribia lo admite como vecino hidalgo|hnd||eje
bd1|1637|1637|El fiscal lo acusa con otros vecinos|ber||d37
bd1|1638|1638|Reclama 144 libras a un mulatero|ber||
mig|1735|23 abr 1735|Muere|ber||
nor|1787|1787|Muere|ber||
ls1|1685|1685|Se casa con María de Alzugaray|les||
ls1|1727|1727|Pleitea con su hijo Juan|les||
ls2|1708|1708|Se casa con Bautista de Yanci|ber||
ig4|1686|1686|Se casa con Mariana de Istillarte|ign||
x5|1735|3 ago 1735|Pasa a Nueva España como criado, si es él|goi||
x5|1743|11 ene 1743|Pide licencia para volver como mercader, si es él|goi||d43
koj|1789|29 oct 1789|Pide licencia para ir a Oaxaca|urd||d89
jfm|1826|4 nov 1826|Abogado en Valencia, si es él|val||d26
jfm|1830|27 sep 1830|Alcalde mayor de Villarrobledo, si es él|vrb||d26`;
for(let i=FACT.length;i--;)if(FACT[i].p==='z6'||(FACT[i].p==='z0'&&!FACT[i].y))FACT.splice(i,1);
for(const l of F3.split('\n')){const[p,y,d,t,w,x,dc]=l.split('|');FACT.push({p,y:+y,d,t,w,x,dc})}
DOCS.forEach(d=>{if(d.p.includes('z6'))d.p=d.p.map(p=>p==='z6'?'z5':p)});
for(let i=DOCS.length;i--;)if(/^Carta ejecutoria de hidalgu/.test(DOCS[i].t)||/6126193/.test(DOCS[i].ref||'')||(DOCS[i].y===1575))DOCS.splice(i,1);
const bn='Biblioteca Navarra Digital, 00025374, pp. ';
DOCS.push({id:'sal',y:1492,d:'20 ago 1492',k:'Carta real',t:'Los Reyes protegen la casa de Fagoaga',ref:'Ministerio de Cultura, PARES, AGS, RGS, LEG, 149208, 218',p:['fj0'],src:'Ψ',x:'El papel más antiguo que he encontrado sobre la casa de Oiartzun. Isabel y Fernando ponen bajo su amparo a Juan de Fagoaga, a sus criados, su ganado y sus ferrerías. Es la primera de tres caras.',pg:[{i:'sal',w:890,h:1232,hl:[['Su nombre',.08,.03,.27,.09],['«Cuya es la casa de Fagoaga»',.23,.605,.55,.065]],tx:'Lectura mía, provisional, de dos líneas del centro:\n\n…que Juan de Fagohaga, cuya es la casa de Fagoaga, que es en la tierra e valle de Oyarçun, en la dicha provincia de Guipuscoa, nos fizo relación por su petición…'}]},
{id:'d75',y:1575,d:'27 jun 1575',k:'Pleito',t:'La herencia de Juan de Fagoaga',ref:'Archivo de la Real Chancillería de Valladolid, Registro de Ejecutorias, caja 1313, 53',p:['mar1','fj1'],src:'Ξ',x:'Martín de Fagoaga y Ana de Zuloaga contra el maestro Pedro de Arvide, clérigo, hijo de María Juana de Fagoaga. Discuten la posesión de los bienes que dejó Juan de Fagoaga. Solo he visto la ficha.'},
{id:'eje',y:1820,d:'1819 y 1820',k:'Nobleza',t:'El libro que llega hasta la torre',ref:bn+'6 a 50',p:['z0','z1','kl1','kj2','kj1','ks1','km1','kch','kam','mar1','x1','z4','z6'],src:'Σ',x:'Diez hermanos de Zugarramurdi pidieron que se les reconociera la hidalguía. Presentaron bodas, bautismos, contratos y testamentos de siete generaciones, hasta el dueño de la torre de Fagoaga en Oiartzun. La sentencia les dio la razón en septiembre de 1819 y el año siguiente la imprimieron.',pg:[
{i:'eje0',w:905,h:1186,c:'Portada'},
{i:'eje1',w:845,h:1186,c:'De hijos a abuelos',hl:[['Esteban, hijo de Miguel',.27,.71,.66,.14]],tx:'…son hijos legítimos de Don Juan Bautista Fagoaga y Doña Catalina Dutari, su muger, vecinos que fueron del propio Lugar: su padre Don Juan Bautista fue natural del mismo, é hijo legítimo de Don Lázaro de Fagoaga, y Doña Magdalena Borda la suya […] su cuarto Abuelo Don Estevan de Fagoaga fue natural de la Villa de Urdax, inmediata y mojonante al lugar de Zugarramurdi, é hijo legítimo de Don Miguel de Fagoaga y Doña María de Echeto su muger.'},
{i:'eje2',w:846,h:1186,c:'El dueño de la torre',hl:[['Miguel, hijo de Martín',.03,.095,.67,.27]],tx:'…su quinto Abuelo el mencionado Don Miguel Fagoaga fue natural del Valle de Oyarzun, en vuestra Provincia de Guipúzcoa, é hijo de Don Martín de Fagoaga y Doña María de Arrieta, procreado por ambos, siendo solteros, y en estado de contraer matrimonio: y el expresado Don Martín su sexto Abuelo, fue dueño propietario de la Casa Torre de Fagoaga de dicho Valle de Oyarzun…\n\nAlguien dibujó al margen, a lápiz, un escudo sin terminar.'},
{i:'eje3',w:880,h:1186,c:'El testamento de Martín, 1595',hl:[['Reconoce a sus dos hijos',.09,.35,.67,.33]],tx:'…se presenta el testamento que otorgó dicho Don Martín de Fagoaga […] su fecha diez de Setiembre de mil quinientos noventa y cinco, en el declara y reconoce por hijos naturales al sobredicho Don Miguel, habido de Doña María Arrieta, y á Don Juan que lo hubo de Doña Ana Ralaldipi siendo uno, y otras solteros y libres de matrimonio, y por que les dejó sin amparo alguno, rogó y encargó á su heredero cuidase de ellos, y les ayudase como á sus hermanos, y ámas les dejó á cada uno de ellos á cien reales para un vestido por el amor que les tenia, y por que rogasen á Dios por su ánima.'},
{i:'eje4',w:880,h:1186,c:'Dos hermanos que se van',hl:[['Juan, «Chirripa», su hermano',.24,.19,.66,.17],['Treinta y seis años antes',.24,.42,.66,.15]],tx:'…para acreditar que ese mismo Juanes de Fagoaga Chirripa y Don Miguel Fagoaga Echeto […] fueron hermanos, se presenta el compromiso otorgado por ambos en veinte y siete de Febrero de mil seiscientos veinte y uno, en que lo declaran asi, y que hacia como treinta y seis años vinieron de la dicha tierra y Valle de Oyarzun, de donde eran naturales, y fijaron su residencia en los lugares y Parroquias de Urdax y Zugarramurdi…'},
{i:'eje5',w:830,h:1186,c:'El incendio de 1585',hl:[['Por qué huyeron',.02,.085,.71,.28]],tx:'Juan de Fagoaga Chirripa, el cual con dos hermanos suyos por haber encendido fuego en concejiles del Valle de Oyarzun se ausentaron, y pasaron al lugar de Zugarramurdi por haberse procedido contra ellos por el expuesto incendio por la justicia del mismo Valle el año pasado de mil quinientos ochenta y cinco…'},
{i:'eje6',w:885,h:1186,c:'No había otros',hl:[['Todos salen de la misma casa',.24,.15,.64,.11]],tx:'…sin que hubiese habido otros de dicho apellido de Fagoaga en el citado Valle, sino es de los descendientes de la expresada casa…\n\nLo declararon en 1735 los testigos de Ambrosio de Fagoaga. Vale para Oiartzun, no para otros pueblos.'}]},
{id:'d37',y:1637,k:'Pleito',t:'El fiscal contra Diego de Fagoaga',ref:'Archivo Real y General de Navarra, procesos judiciales',p:['bd1'],src:'Γ',x:'Contra Diego de Fagoaga, Martín de Peruchena y otros vecinos de Bera, por excesos. Al año siguiente Diego reclama 144 libras de Francia a Martín de Irazoqui, mulatero de Sunbilla (F146/214814). Solo he visto el índice.'},
{id:'d43',y:1743,d:'11 ene 1743',k:'Licencia',t:'De Goizueta a Nueva España',ref:'Archivo General de Indias, Contratación, 5486, N.2, R.3',p:['x5','gz2'],src:'Π',x:'Juan José de Fagoaga y Huici, mercader, natural de Goizueta, hijo de Juan de Fagoaga y de María Catalina Huici, pide licencia para pasar a Indias. Solo he visto la ficha.'},
{id:'d89',y:1789,d:'29 oct 1789',k:'Licencia',t:'De Urdax a Oaxaca',ref:'Archivo General de Indias, Contratación, 5533, N.2, R.72',p:['koj','x8'],src:'Π',x:'Juan Bautista de Fagoaga y Miura, natural de Urdax, va a vivir a Oaxaca con su tía política, María Bárbara de Bustamante. Solo he visto la ficha.'},
{id:'d26',y:1826,d:'1826, 1830 y 1834',k:'Méritos',t:'Un abogado nacido en Castellón',ref:'Archivo Histórico Nacional, Consejos, 13365, exp. 55; 13386, exp. 108; 13368, exp. 119',p:['jfm'],src:'Π',x:'Tres relaciones de méritos de Juan Fagoaga, o Juan José, natural de Castellón de la Plana. En 1826 es abogado de la Audiencia de Valencia y teniente de los voluntarios realistas. En 1830 y 1834, alcalde mayor de Villarrobledo. Es probablemente Juan de Fagoaga Méndez. Solo he visto las fichas.'});
DOCS.sort((a,b)=>a.y-b.y);
TALES.forEach(t=>{t.p=t.p.map(p=>p==='z6'?'z5':p)});
TALES.push({y:1492,t:'La casa de Juan',x:'Los Reyes Católicos amparan a Juan de Fagoaga, dueño de la casa de Fagoaga y de sus ferrerías en Oiartzun. Es el papel más antiguo que he encontrado sobre la casa.',p:['fj0'],doc:'sal'},
{y:1585,t:'El incendio',x:'La justicia de Oiartzun persigue a dos hijos naturales de Martín de Fagoaga por quemar montes comunales. Miguel y Juan cruzan a Navarra. De ellos salen los Fagoaga de Urdax, Zugarramurdi y Hondarribia.',p:['km1','kch','mar1'],doc:'eje'},
{y:1819,t:'Diez hermanos buscan su origen',x:'Los Fagoaga de Zugarramurdi reúnen papeles de siete generaciones para demostrar que vienen de la torre de Oiartzun. Ganan el pleito y lo convierten en libro.',p:['z1','z0','x1','z4'],doc:'eje'});
TALES.sort((a,b)=>a.y-b.y);
/* ---------- Oiartzun antes de 1500 y las otras grafías del apellido ---------- */
Object.assign(SRC,{'Ж':['Irijoa y Lema, Documentación medieval del Archivo Municipal de Oiartzun, 1320–1520. Eusko Ikaskuntza, 2013','https://www.eusko-ikaskuntza.eus/PDFAnlt/fuentes/docs148.pdf'],'Ц':['Irijoa y Lema, Libros de estimaciones de Oiartzun, 1499–1520. Eusko Ikaskuntza','https://www.eusko-ikaskuntza.eus/PDFAnlt/fuentes/docs143.pdf'],'Ч':['PARES, pensión de María Ana Faguaga, 1882','https://pares.cultura.gob.es/ParesBusquedas20/catalogo/description/2860682']});
const mas=(id,p,w,o)=>{if(P[id])console.error('id repetido',id);P[id]={id,p,q:false,sp:'',k:[],place:PL[w][0],...o};PB[id]=w;all.push(P[id]);if(p)P[p].k.push(P[id])};
mas('fe0','','ren',{name:'Fernando de Fagoaga',lab:'Fernando, preboste',yrs:'preboste en 1454',y:1425,src:'Ж',note:'El Fagoaga más antiguo que he encontrado. En 1454 era preboste de la Villanueva de Oiartzun, la actual Errenteria. Embargó un barco de Bayona en el puerto de Pasaia, San Sebastián dijo que aquellas aguas eran suyas y lo metió en la cárcel. Quedó libre el 25 de junio de 1455, después de pedir perdón ante la Junta de Gipuzkoa. No consta qué parentesco tenía con los dueños de la torre.'});
mas('mfl','me2','sev',{name:'María Ana Fagoaga Lerena',lab:'María Ana',yrs:'pensión en 1882',y:1832,src:'Ч',note:'Hija de Martín José. En 1882 pidió la pensión de huérfana. Los papeles la llaman Faguaga Lorena, y a su padre Faguaga Méndez. Por eso no salía al buscar Fagoaga.'});
U('me2',{src:P.me2.src+'Ч',note:P.me2.note+' En el expediente de su hija aparece escrito Faguaga.'});
U('fj0',{src:'ΨЖЦ',note:'El primer dueño de la casa con nombre. En agosto de 1492 los Reyes Católicos lo pusieron bajo su protección, a él, a sus criados, a su ganado y a sus ferrerías. En 1499 era alcalde de Oiartzun, y el padrón de ese año describe todo lo que tenía: la casa con su lagar, la ferrería, el molino, manzanos y 120 castaños. En 1501 ayudó a redactar las ordenanzas del valle. Ya en 1470 hay un Juan de Fagoaga que representa a Oiartzun ante la provincia. Puede ser él o su padre.'});
U('fj1',{src:P.fj1.src+'Ц',note:P.fj1.note+' En 1520 un Juanes de Fagoaga era regidor del valle. Podría ser él.'});
U('mig',{note:P.mig.note+' En los libros de Bera el apellido sale muchas veces escrito Faguaga, también en ese bautismo.'});
for(const[p,y,d,t,w,x,dc]of[['fe0',1454,'1454','Embarga un barco de Bayona en Pasaia','ren','','d55'],['fe0',1455,'25 jun 1455','Queda libre tras pedir perdón','don','','d55'],['fj0',1470,'20 nov 1470','Representa a Oiartzun ante la provincia, si es él','oia','','d70'],['fj0',1499,'1499','Alcalde de Oiartzun','oia','El padrón de ese año describe su casa, su ferrería y su molino.','d99'],['fj0',1501,'4 nov 1501','Ayuda a redactar las ordenanzas del valle','oia','','d01'],['fj1',1520,'1520','Regidor de Oiartzun, si es él','oia','','d99'],['mfl',1882,'1882','Pide la pensión de huérfana','','','d82']])FACT.push({p,y,d,t,w,x,dc});
DOCS.push({id:'d55',y:1455,d:'25 jun 1455',k:'Perdón',t:'El preboste que embargó un barco',ref:'Documentación medieval del Archivo Municipal de Oiartzun, doc. 7, pp. 25 a 27',p:['fe0'],src:'Ж',x:'Fernando de Fagoaga, preboste de la Villanueva de Oiartzun, había embargado una nao de Bayona en Pasaia. San Sebastián lo encarceló por invadir su jurisdicción. Pide perdón en la iglesia de Santa Ana, ante la Junta de Gipuzkoa, y lo dan por libre. En una línea el escribano lo llama Cherran.'},
{id:'d70',y:1470,d:'20 nov 1470',k:'Poder',t:'Seis vecinos para fijar los límites',ref:'Documentación medieval del Archivo Municipal de Oiartzun, docs. 8 y 11',p:['fj0'],src:'Ж',x:'El concejo de Oiartzun nombra a Juan de Fagoaga y a otros vecinos para tratar con Hondarribia los límites de los pueblos.'},
{id:'d99',y:1499,d:'1499',k:'Padrón',t:'Lo que tenía la casa de Fagoaga',ref:'Archivo Municipal de Oiartzun. Libros de estimaciones, pp. 69 a 71',p:['fj0','fj1'],src:'Ц',x:'El valle tasa casa por casa. A Juan de Fagoaga le cuentan 182 millares y medio, la unidad del padrón. La ferrería vale 45, la casa con su lagar 30 y el molino 25. Tiene además manzanos, 120 castaños y parte de cuatro pastos. Cerca hay otra casa llamada Fagoagachipia, la pequeña Fagoaga. El libro se corrigió en 1511 y en 1520.'},
{id:'d01',y:1501,d:'4 nov 1501',k:'Ordenanzas',t:'Las ordenanzas del valle',ref:'Archivo Municipal de Oiartzun, A-6-1-1. Doc. 56',p:['fj0'],src:'Ж',x:'Juan de Fagoaga es uno de los vecinos que revisan con el corregidor las normas de Oiartzun.'},
{id:'d82',y:1882,d:'1882',k:'Pensión',t:'La huérfana que figuraba como Faguaga',ref:'Archivo General de la Administración, topográfico 12, 51-60, caja 19869',p:['mfl','me2'],src:'Ч',x:'Expediente de pensión de María Ana Faguaga Lorena, hija de Martín José Faguaga Méndez. Es el hermano de nuestro Juan: se había casado con Mariana Lerena hacia 1830. Solo he visto la ficha. Puede traer partidas de la familia.'});
DOCS.sort((a,b)=>a.y-b.y);
TALES.push({y:1454,t:'Un barco embargado',x:'Fernando de Fagoaga, preboste de la Villanueva de Oiartzun, embarga una nao de Bayona en Pasaia. San Sebastián lo encarcela. Es el Fagoaga más antiguo que he encontrado.',p:['fe0']},{y:1499,t:'Cuánto valía la torre',x:'Oiartzun tasa sus casas para repartir los impuestos. Juan de Fagoaga, alcalde ese año, tiene casa con lagar, ferrería, molino, manzanos y 120 castaños.',p:['fj0']});
TALES.sort((a,b)=>a.y-b.y);
/* ---------- índices de Antzinako y Geneanet: Zugarramurdi, Lesaka y Bera ---------- */
Object.assign(SRC,{'Ю':['Antzinako, bautismo de Miguel en Zugarramurdi, 1672','https://www.antzinako.org/acteDetail.php?type=B&clef=641&code_releve=663'],'Я':['Antzinako, índices parroquiales de Navarra','https://www.antzinako.org/rechReleve.php?Type=B'],'Э':['Geneanet, árbol de José Ortega, Miguel bautizado en Zugarramurdi','https://gw.geneanet.org/sefelete?lang=es&n=fagoaga&p=miguel'],'Щ':['Geneanet, árbol de Arturo Fagoaga','https://gw.geneanet.org/arturofagoaga?lang=es&n=fagoaga+rius&p=arturo'],'Ы':['Antzinako, bautismo de Norberto en Bera, 1768, con sus abuelos','https://www.antzinako.org/acteDetail.php?type=B&clef=4200&code_releve=228']});
mas('zp0','','zug',{name:'Padres de María y Miguel, sin nombre',lab:'Sin nombre',yrs:'siglo XVII',y:1615,src:'Я',note:'Una familia Fagoaga de Zugarramurdi. No se sabe cómo se llamaban los padres ni cómo bajan de los dos hermanos que llegaron de Oiartzun en 1585. Los hijos sí constan: Miguel, el dueño de la casa Berechea, María, y otra María que fue madrina en 1672.'});
mas('zp1','zp0','zug',{name:'Miguel de Fagoaga, «Berechea»',lab:'Miguel, «Berechea»',yrs:'† 1720',y:1633,sp:'Sabadina de Echeberea Borda, en 1655',src:'ЯΔ',note:'Dueño de la casa Berechea, en Zugarramurdi. Los libros lo llaman unas veces Fagoaga y otras Berechea o Veherechea. En 1672 fue padrino de su sobrino Miguel, quizá el nuestro. Tuvo al menos seis hijos: Sabadina, Juana, Juanes, Tomás, Martín y Juana.'});
mas('zp2','zp1','zug',{name:'Juana de Fagoaga Echeberea',lab:'Juana',yrs:'1661–1732',y:1661,sp:'Juanes de Iriarte, en 1694',src:'ЯΔ',note:'Bautizada el 3 de febrero de 1661.'});
mas('zp3','zp1','zug',{name:'Martín de Fagoaga Echeberea',lab:'Martín',yrs:'n. 1672',y:1672,src:'ЯΔ',note:'Bautizado el 19 de mayo de 1672, tres meses después que su primo Miguel.'});
mas('zp4','zp0','zug',{name:'María de Fagoaga',lab:'María',yrs:'madre en 1672',y:1645,sp:'Joan López Orozco, sin casarse',src:'Ю',note:'Quizá la mujer que nos dio el apellido. El 17 de febrero de 1672 bautizó en Zugarramurdi a Miguel, hijo natural de Joan López Orozco. Cuatro días después una María Fagoaga se casa allí con Joanes de Borda. Puede ser ella, o su hermana del mismo nombre.'});
U('mig',{note:'El antepasado más antiguo de la rama de Requena. Murió en Bera el 23 de abril de 1735. El bautismo de su nieto Pedro José, en 1741, lo nombra como abuelo paterno. En los libros de Bera el apellido sale muchas veces escrito Faguaga. Dos árboles dicen que se bautizó en Zugarramurdi, y allí hay un Miguel bautizado el 17 de febrero de 1672, hijo natural de Joan López Orozco y de María de Fagoaga. Es probable que sea él, pero ningún papel lo confirma.',src:P.mig.src+'ЮЭ'});
U('nor',{src:P.nor.src+'Ы',note:'Nació en Bera el 6 de junio de 1707. Era el dueño de la casa Landaburuchipia. En enero de 1764 bautizó a una hija con María Felipa Arosamena, y la partida confirma que sus padres eran Miguel y Josefa de Alzuguren. Un árbol le atribuye otro hijo, Norberto, en 1768. Es un error: la partida dice que era su nieto, hijo de Pedro José.'});
U('al03',{src:P.al03.src+'Ы',sp:'María Francisca de Leguía',yrs:'1741–1773',note:P.al03.note+' Heredó la casa Landaburuchipia. Tuvo a Norberto en 1768, a María Josefa y a María Felipa. Norberto se casó con Ana Francisca de Alzuguren y tuvo en Bera al menos nueve hijos entre 1790 y 1807. Es la rama que se quedó en el pueblo.'});
U('al04',{src:P.al04.src+'Я',sp:'Graciosa de Leguía',note:'Bautizado en Bera. Tuvo allí al menos seis hijos entre 1775 y 1792. Otro árbol lo da casado con una Endara.'});
U('al05',{src:P.al05.src+'Я',sp:'Fermín de Iturria',note:'Tuvo en Bera ocho hijos entre 1772 y 1792.'});
U('al07',{src:P.al07.src+'Я',sp:'Juan José de Zubigarai',note:'En 1784 bautizó a Josefa Leonisa, sin nombre de padre. Con Juan José de Zubigarai tuvo otros cuatro hijos entre 1787 y 1792.'});
U('al11',{src:P.al11.src+'Я',yrs:'n. 1764',note:'Bautizada en Bera el 18 de enero de 1764. Hija de María Felipa Arosamena.'});
U('jr3',{src:P.jr3.src+'Щ',note:'Murió en Teruel el 6 de enero de 1932, con unos 45 años. El árbol que Arturo Fagoaga tiene en Geneanet baja de él y llega hasta el mismo Miguel de Bera.'});
U('bd1',{note:'El Fagoaga más antiguo que he encontrado en Bera. En 1637 el fiscal lo acusa con otros vecinos por unos excesos, y en 1638 reclama 144 libras de Francia a un mulatero de Sunbilla. Tuvo al menos dos hijas, Domenja y Catalina. No consta de dónde venía. Antes lo puse como posible abuelo de nuestro Miguel, pero ahora hay una pista mejor en Zugarramurdi.',src:P.bd1.src+'Я'});
U('bd2',{yrs:'n. 1633',y:1633,src:'ΔЯ',note:'Bautizada en San Esteban de Bera el 4 de septiembre de 1633.'});
mas('bd3','bd1','ber',{name:'Catalina de Fagoaga Iturria',lab:'Catalina',yrs:'n. 1637',y:1637,src:'ΔЯ',note:'Bautizada en San Esteban de Bera el 20 de marzo de 1637. La partida escribe Faguaga.'});
mas('la1','','les',{name:'Antón de Fagoaga',lab:'Antón, en Lesaka',yrs:'padre en 1569',y:1540,sp:'María de Yanci',src:'Я',note:'De los primeros Fagoaga de los libros de Lesaka. En 1566 ya hay allí otro bautizado, Xalbador, hijo también de una María de Yanci.'});
mas('la2','la1','les',{name:'San Juan de Fagoaga Yanci',lab:'San Juan',yrs:'n. 1569',y:1569,src:'Я',note:'Bautizado el 30 de octubre de 1569.'});
mas('la3','la1','les',{name:'María Juan de Fagoaga Yanci',lab:'María Juan',yrs:'n. 1573',y:1573,src:'Я',note:''});
mas('lb1','','les',{name:'Joanes de Fagoaga',lab:'Joanes, en Lesaka',yrs:'padre en 1579',y:1550,sp:'María Pérez de Picabea',src:'Я',note:'Tuvo tres hijos en Lesaka entre 1579 y 1582. No consta de dónde venía ni si era pariente de Antón.'});
for(const[i,n,l,y]of[['lb2','María Pérez de Fagoaga Picabea','María Pérez',1579],['lb3','Juana de Fagoaga Picabea','Juana',1580],['lb4','Joanes de Fagoaga Picabea','Joanes',1582]])mas(i,'lb1','les',{name:n,lab:l,yrs:'n. '+y,y,src:'Я',note:''});
U('ls3',{src:'ΔΓЯ',note:'Tuvo seis hijos: cinco en Lesaka y una en Bera. En sus partidas el apellido sale casi siempre como Faguaga.'});
for(const[i,n,l,yr,y,w,s,nt]of[['lj1','Pedro José de Fagoaga Yanci','Pedro José','n. 1709',1709,'les','',''],['lj2','María Josefa de Fagoaga Yanci','M.ª Josefa','1712–1802',1712,'les','Martín de Andueza, en 1743',''],['lj3','Rafael de Fagoaga Yanci','Rafael','n. 1714',1714,'les','',''],['lj4','Benito de Fagoaga Yanci','Benito','n. 1720',1720,'les','',''],['lj5','María Francisca de Fagoaga Yanci','M.ª Francisca','1724–1788',1724,'ber','Juan Bautista de Ochoteco, en 1760','Nació en Bera y murió en Lesaka.'],['lj6','Jorge de Fagoaga Yanci','Jorge','1728–1805',1728,'les','1.ª Rafaela de Goya, en 1753. 2.ª Francisca de Echaluzea, en 1764','Tuvo quince hijos en Lesaka entre 1753 y 1777. De él vienen los Fagoaga que siguieron en el pueblo hasta el siglo XX.']])mas(i,'ls3',w,{name:n,lab:l,yrs:yr,y,sp:s,src:'ЯΔ',note:nt});
for(const[p,y,d,t,w,x,dc]of[['zp4',1672,'17 feb 1672','Bautiza a Miguel, hijo natural','zug','Quizá sea el Miguel que vivió en Bera.','d72'],['zp1',1655,'26 ago 1655','Se casa con Sabadina de Echeberea','zug','',''],['zp1',1672,'17 feb 1672','Es padrino de su sobrino Miguel','zug','','d72'],['jr3',1932,'6 ene 1932','Muere en Teruel','','','']]){if(p==='jr3')for(let i=FACT.length;i--;)if(FACT[i].p==='jr3'&&FACT[i].y===1932)FACT.splice(i,1);FACT.push({p,y,d,t,w,x,dc})}
DOCS.push({id:'d72',y:1672,d:'17 feb 1672',k:'Bautismo',t:'Un Miguel en Zugarramurdi',ref:'Archivo Diocesano de Pamplona, bautizados de La Asunción de Zugarramurdi, libro 1, folio 81v. Transcripción de Antzinako',p:['zp4','zp1','mig'],src:'Ю',x:'Miguel, hijo natural de Joan López Orozco y de María de Fagoaga. Padrinos, Miguel y María de Fagoaga, tíos del niño. Puede ser el antepasado más antiguo de la rama de Requena: dos árboles dicen que se bautizó en Zugarramurdi. No está probado. Solo he visto la transcripción.'});
DOCS.sort((a,b)=>a.y-b.y);
TALES.push({y:1672,t:'¿Es este nuestro Miguel?',x:'En Zugarramurdi bautizan a un Miguel, hijo de María de Fagoaga y de Joan López Orozco, que no estaban casados. Las fechas cuadran con el Miguel que muere en Bera en 1735. Falta el papel que lo confirme.',p:['zp4','mig'],doc:'d72'});
TALES.sort((a,b)=>a.y-b.y);
/* ---------- el tronco: id, título, detalle, enlace (0 probado, 1 probable, 2 desconocido), raíz del abanico, personas, explicación, documentos, ramas ---------- */
const TRONCO={id:'casa',t:'Casa de Fagoaga',s:'Torre y ferrería en Oiartzun, 1492',q:0,ps:['fe0','fj0','fj1'],x:['El apellido nace aquí. Fagoaga quiere decir lugar de hayas y es el nombre de una casa torre que sigue en pie en el barrio de Ergoien.','En 1492 era de Juan de Fagoaga, y en 1499 el padrón del valle la describe con su ferrería y su molino. En 1735 nueve testigos declararon que en el valle no había habido otros Fagoaga que los descendientes de esa casa.'],dc:['sal','d99','eje'],h:[
 {id:'die',t:'Diego, en Bera',s:'Vecino en 1637',q:1,ps:['bd1','bd2','bd3'],x:['El Fagoaga más antiguo que he encontrado en Bera. Bera está a unos 15 kilómetros de la torre, y en esos años otros Fagoaga de Oiartzun se instalaban en los pueblos de al lado.','Solo se le conocen dos hijas. No hay ningún papel que diga de dónde venía ni que lo una a nuestro Miguel.'],dc:['d37']},
 {id:'mrt',t:'Martín, dueño de la torre',s:'Testamento de 1595',q:0,ps:['mar1'],x:['Martín era el dueño de la casa a finales del siglo XVI. De su matrimonio sale la rama de México. De dos hijos que tuvo de soltero, las de Zugarramurdi y Hondarribia.','Es la pieza que une las dos grandes familias que en este archivo estaban separadas.'],dc:['eje','d75'],h:[
  {id:'mex',t:'México',s:'Marqueses del Apartado, 1697',q:1,r:'mar1',ps:['jpz','jua','fra','fmc','jbt','jom'],x:['Francisco salió de Oiartzun en 1697 y su familia se hizo inmensamente rica con la plata. Sanchiz los hace descender de Martín Fagoaga y Ana Zuloaga, señores de la casa.','El Martín del libro de 1820 y el de Sanchiz coinciden en nombre, casa y años. Que sean el mismo es una deducción.'],dc:[]},
  {id:'zug',t:'Urdax y Zugarramurdi',s:'Miguel huye en 1585',q:0,r:'km1',ps:['km1','ks1','kl1','z0','z1','z5'],x:['Probado generación a generación en un pleito de hidalguía, con partidas de boda, bautismos, contratos y testamentos.','Miguel era hijo natural de Martín. Se fue de Oiartzun con su hermano tras un incendio en los montes comunales.'],dc:['eje'],h:[
   {id:'mdr',t:'Madrid y Altsasu',s:'Desde José María, 1779',q:1,r:'kp3',ps:['x1','kp3','kg2','al1','al2'],x:['José Francisco Fagoaga Poveda nació en 1816 en La Puebla de Almoradiel, nieto de los de Zugarramurdi, y fue juez. Su hija Josefa cobró pensión como huérfana suya.','Emilio Fagoaga González sería otro hijo, por apellidos y fechas. De él vienen los Fagoaga Collazo de Madrid y el notario de Altsasu.'],dc:['eje']},
   {id:'oax',t:'Oaxaca',s:'Un viaje en 1789',q:1,ps:['koj','x8'],x:['Juan Bautista de Fagoaga y Miura salió de Urdax en 1789 para vivir en Oaxaca con una tía política. Ese mismo año Juan Pascual Fagoaga tenía allí a su primer hijo.','El parentesco entre los dos no consta.'],dc:['d89']}]},
  {id:'nos',t:'Bera y Requena',s:'Nuestra rama, desde 1670',q:1,r:'mig',nos:1,ps:['zp4','mig','nor','mae','jfm','eq1','eq2'],x:['La línea está seguida desde Miguel, muerto en Bera en 1735. Falta confirmar quiénes eran sus padres.','La mejor pista es un Miguel bautizado en Zugarramurdi en 1672, hijo natural de María de Fagoaga. Las fechas cuadran y dos árboles dicen que nació allí. En el índice de Bera faltan los bautismos de 1658 a 1687, así que no se puede descartar que naciera en Bera.'],dc:['d72','arb'],h:[
   {id:'vlc',t:'Castellón y Valencia',s:'Ramón y Juan Francisco, 1815',q:1,r:'val0',ps:['rf1','jf1','ef1'],x:['Nuestro Martín Esteban estaba en Castellón en 1809. Uno de sus hijos, seguramente Juan, nació allí. Otro, Raimundo, trabajó en Valencia.','Las dos familias de esta rama salen de Castellón en esos mismos años. La primera desciende de un Ramón o Raimundo Fagoaga. Es probable que sea el mismo Raimundo, pero no está probado.'],dc:['d26']}]},
  {id:'hon',t:'Hondarribia',s:'Ambrosio, 1735',q:0,r:'kch',ps:['kch','kam'],x:['Ambrosio demostró ante el alcalde de Hondarribia que era tercer nieto de Juan, «Chirripa», el otro hijo natural de Martín.'],dc:['eje']}]},
 {id:'les',t:'Lesaka',s:'Jerónimo, hacia 1650',q:1,r:'ls1',ps:['la1','ls1','ls2','ls3','lj6'],x:['Jerónimo nació en Oiartzun, según varios árboles, y se casó en Lesaka en 1685. Su hija María Francisca vivió en Bera a la vez que nuestro Miguel.','No sé quiénes eran sus padres. En Lesaka ya había Fagoaga a mediados del siglo XVI. Desde 1566 salen en los bautismos los hijos de Antón y los de Joanes. En 1563 un Felipe Fagoaga, vecino de Berastegi, pleiteaba por una casa de allí.'],dc:[]},
 {id:'ign',t:'Igantzi y Arantza',s:'Pedro, 1686',q:1,r:'ig1',ps:['ig1','ig2','ig4'],x:['Pedro llegó a Igantzi desde Oiartzun y se casó en 1686. Los árboles de Geneanet no se ponen de acuerdo en quiénes eran sus padres.'],dc:[]},
 {id:'goi',t:'Goizueta',s:'De aquí a México, 1735',q:1,r:'gz1',ps:['gz1','gz2','x5'],x:['Goizueta linda con Oiartzun, pero no consta de dónde venía Juanes, el primero de esta rama.','Su nieto Juan José pasó a Nueva España en 1735 y otra vez en 1743. Encaja con el Juan José de Fagoaga que se casó en México en 1757.'],dc:['d43']},
 {id:'sls',t:'San Salvador',s:'Diego José, siglo XVIII',q:2,r:'s0',ps:['s0','s1','s2','s4'],x:['Un nieto de Diego José fue el primer presidente de Centroamérica. Ninguna fuente dice de dónde llegó la familia.','Hubo un Diego José de Fagoaga nacido en Oiartzun en 1682, hermano del que fue a México. Es una pista, no una prueba.'],dc:[]}]};
const RAMAS={};(function f(r,u){r.up=u;RAMAS[r.id]=r;(r.h||[]).forEach(k=>f(k,r))})(TRONCO,null);
const HEAD=new Set(Object.values(RAMAS).map(r=>r.r).filter(Boolean));HEAD.add('fe0').add('fj0').add('fj1').add('bd1').add('koj').add('zp0').add('la1').add('lb1');
const SUELTOS=['x2','x3','ape','jul','jlf','x9'];
/* ---------- fechas del dibujo familiar: nacimientos, muertes y bodas como momentos de la vida ---------- */
U('eng',{yrs:'† 1883'});U('jr4',{yrs:'† ago 1879'});
U('eng',{note:'El árbol familiar escribe «stre 1883» como fecha de su muerte, quizá septiembre. Es antes de la boda de sus padres, en 1885, así que una de las dos fechas debe de estar mal.'});
for(const[p,y,t]of[['sfh',1896,'Se casa con Emilio Rama Ramos'],['rq1',1897,'Se casa con Alejandro Gil Alarte, según el árbol familiar']])FACT.push({p,y,d:''+y,t,w:'',x:'',dc:''});
for(const id in P){const p=P[id],m=/^(\d{4})–(\d{4})$/.exec(p.yrs)||[0,(/^n\. (\d{4})$/.exec(p.yrs)||[])[1],(/^† (?:\w+ )?(\d{4})$/.exec(p.yrs)||[])[1]],has=(y,r)=>FACT.some(f=>f.p===id&&f.y===+y&&r.test(f.t));
 if(m[1]&&!has(m[1],/^Nace/))FACT.push({p:id,y:+m[1],d:m[1],t:'Nace',w:PB[id]||'',x:'',dc:''});
 if(m[2]&&!has(m[2],/^Muere/))FACT.push({p:id,y:+m[2],d:p.yrs.startsWith('† ago')?'Ago '+m[2]:m[2],t:'Muere',w:'',x:'',dc:''})}
/* ---------- cómo cuelgan las ramas en el abanico de todos: [persona, enlace] ---------- */
const UNE={casa:[['fe0',1],['fj0',0],['bd1',1],['ig1',1],['la1',1],['lb1',1],['ls1',1],['gz1',1],['s0',2],...SUELTOS.map(i=>[i,2])],zp4:[['mig',1]],mar1:[['zp0',1]],mae:[['val0',1]],km1:[['koj',1],['x8',1]]};
const ORDEN={mar1:['jpz','kch','zp0','km1'],km1:['koj','x8','ks1']};
// ángulo mínimo de las ramas pequeñas, para que se vean
const MINA={fe0:.05,ig1:.13,ls1:.12,la1:.045,lb1:.055,bd1:.045,gz1:.1,s0:.11,kch:.085,koj:.042,x8:.042,...Object.fromEntries(SUELTOS.map(i=>[i,.03]))};
const TINTE={nos:[176,214,170],vlc:[207,172,176],mex:[207,192,170],mrt:[207,192,170],zug:[160,190,204],mdr:[189,180,208],hon:[168,204,194],oax:[200,178,200],les:[222,190,164],ign:[219,199,148],goi:[176,202,214],sls:[214,176,160],die:[176,214,170],casa:[207,192,170],'':[206,203,194]};
