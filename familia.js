// Personas y documentos que amplían datos.js: antepasados por todas las ramas y el expediente de Requena
SRC['Ω']=['PARES, Causa General de Valencia, ramo de Requena (AHN, FC-CAUSA_GENERAL, 1381, exp. 4)','https://pares.cultura.gob.es/ParesBusquedas20/catalogo/description/4189268'];
SRC['Φ']=['Fundación Lucio Gil de Fagoaga, historia de la casa museo','https://luciogildefagoaga.com/casa-museo/'];
const NEW=`mpc|val|María Pilar Caridad Igelmo|M.ª Pilar Caridad|1924–2016|1924|Enrique Fagoaga Cánovas|De sus padres todavía no tengo ningún nombre: es la rama que falta por abrir.|m
rcg|req|Rafaela Cánovas García|Rafaela Cánovas|1889–1937|1889|Enrique Fagoaga Gil, en 1921|Perdió la misma noche a su marido y a su padrastro. Murió al año siguiente, en 1937. Cuando en 1939 se inscribió la muerte de Enrique, el acta ya la da por difunta. Sus hijos tenían unos 15 y 13 años y quedaron con la abuela Tomasa.|mΩ
iga|req|Isabel Gil Alarte|Isabel Gil Alarte|† 1937|1862|Enrique Fagoaga y Rico, en 1885|Hermana de Alejandro Gil Alarte, el padre de Lucio. Por eso Lucio era a la vez sobrino y primo de Enrique Fagoaga Gil. Murió un año después que su hijo.|mΦ
crp|req|Concepción Rico Pastor|Concepción Rico|sin fechas|1815|Juan de Fagoaga Méndez|Primera mujer de Juan. Con ella el apellido queda unido a Requena.|m
arg|req|Antonio Rico y Gómez|Antonio Rico|sin fechas|1785||Padre de Concepción Rico Pastor.|m
mme||María Méndez|María Méndez|sin fechas|1765|Martín Esteban de Fagoaga|Su apellido, Méndez, es el que permite reconocer a los hermanos de Juan en los archivos de Hacienda y Justicia.|m
mal|ber|Mariana de Alzate Perugorria|Mariana de Alzate|n. 1719|1719|Norberto de Fagoaga|Nació el 21 de febrero de 1719. Tuvo diez hijos conocidos.|mn
jal|ber|María Josefa de Alzuguren|Josefa de Alzuguren|madre en 1707|1682|Miguel de Fagoaga||mn
mda|ber|Martín de Alzate|Martín de Alzate|padre en 1719|1690|María Josefa de Perugorria|Abuelo materno en la partida de bautismo de 1741.|mn
jpe|ber|María Josefa de Perugorria|Josefa de Perugorria|madre en 1719|1692|Martín de Alzate|Abuela materna en la partida de bautismo de 1741.|mn
lgc|req|Lucio Gil Comas|Lucio Gil Comas|siglo XIX|1830|Calixta Alarte Checa|Fabricante de aguardientes en Requena. Abuelo del catedrático Lucio, que heredó su nombre.|Φb
mco|req|Nicolasa Comas Gómez|Nicolasa Comas|sin fechas|1805||Madre de Lucio Gil Comas. En 1834 le vendió a su hijo la fábrica de aguardientes. De su marido solo se sabe que se apellidaba Gil.|Φ
cac|req|Calixta Alarte Checa|Calixta Alarte|† 1878|1835|Lucio Gil Comas|Murió el 8 de febrero de 1878. Por ella llegó a los Gil la casa que hoy es museo.|Φb
mia|req|Miguel Alarte|Miguel Alarte|sin fechas|1800|Teodora Checa Pedrón||Φb
tcp|req|Teodora Checa Pedrón|Teodora Checa|sin fechas|1805|Miguel Alarte||Φb
joa|req|José Alarte|José Alarte|† 1818|1765|Ventura García de Leonardo|Levantó la casa de Requena donde hoy está la Fundación Lucio Gil de Fagoaga.|Φb
vgl|req|Ventura García de Leonardo|Ventura García|sin fechas|1770|José Alarte||b
bcl|req|Blas Checa López|Blas Checa|sin fechas|1770|María Francisca Pedrón de la Cárcel|Lo sitúo como padre de Teodora por los dos apellidos. Es un enlace probable.|b
mfp|req|María Francisca Pedrón de la Cárcel Corpa|M.ª Francisca Pedrón|sin fechas|1775|Blas Checa López||b
mpa|req|Manuel Pedrón Armero|Manuel Pedrón|sin fechas|1745|María de la Cárcel Corpa||b
mcc|req|María de la Cárcel Corpa|María de la Cárcel|sin fechas|1750|Manuel Pedrón Armero||b
mcs|req|Manuel Cánovas Serna|Manuel Cánovas|sin fechas|1862|Tomasa García Hernández|Padre de Rafaela. Al morir, su viuda se casó con José Cánovas Serna, que por apellidos era su hermano.|m
tgh|req|Tomasa García Hernández|Tomasa García|viva en 1941|1868|1.º Manuel Cánovas Serna. 2.º José Cánovas Serna|La noche del 21 de octubre de 1936 perdió a su marido y a su yerno. En mayo de 1939 fue ella quien dio los datos para inscribir la muerte de Enrique, y en agosto de 1941 declaró en Requena con su firma. Crió a los dos nietos en la calle de Navellos, 8, de Valencia.|mΩ
egm|req|Enrique García|Enrique García|sin fechas|1840|Rafaela Hernández|Su segundo apellido se lee mal en el árbol: podría ser Monsalve.|m
rhe|req|Rafaela Hernández|Rafaela Hernández|sin fechas|1845|Enrique García||m
mcx||Manuel Cánovas|Manuel Cánovas|sin fechas|1835|María Serna|El certificado de defunción de José Cánovas Serna nombra a sus padres, Manuel y María. Si Manuel era su hermano, son también los suyos.|Ω
mse||María Serna|María Serna|sin fechas|1840|Manuel Cánovas||Ω
jcs|req|José Cánovas Serna|José Cánovas|1875–1936|1875|Tomasa García Hernández|Propietario, de 61 años. Segundo marido de Tomasa y padrastro de Rafaela. Lo llamaron al Comité a la misma hora que a Enrique y murió con él en Sagunto.|mΩ`;
for(const l of NEW.split('\n')){const[id,w,name,lab,yrs,y,sp,note,src]=l.split('|');P[id]={id,p:'',name,lab,yrs,y:+y,sp,note,src,k:[],anc:1,o:true};if(w)PB[id]=w}
// hijo -> [padre, madre]; ? = enlace probable
const ANC={YO:['efv','mpc'],efv:['eq2','rcg'],eq2:['eq1','iga'],eq1:['jfm','crp'],jfm:['mae','mme'],crp:['arg',''],mae:['nor','mal'],nor:['mig','jal'],mal:['mda','jpe'],iga:['lgc','cac'],lgc:['','mco'],cac:['mia','tcp'],mia:['joa','vgl'],tcp:['bcl?','mfp?'],mfp:['mpa','mcc'],rcg:['mcs','tgh'],mcs:['mcx?','mse?'],tgh:['egm','rhe']};

Object.assign(P.eq2,{note:'Abogado y secretario judicial, primero en Bujalance y desde diciembre de 1924 en Requena. En 1920 sacó con Lucio el periódico Eco de Levante. En 1927, en un caso del juzgado, hizo él mismo las fotografías. Vivía en la calle de Blasco Ibáñez. La tarde del 21 de octubre de 1936 el Comité de Requena lo llamó para «una simple declaración». Esa noche lo mataron a tiros a la entrada de Sagunto junto a otros ocho vecinos. Tenía 44 años. Desde julio de 1939 está enterrado en Requena.',src:'m68cdvxΩ'});
Object.assign(P.efv,{note:'Médico anestesista del Hospital Clínico y del Hospital Dr. Peset, en Valencia. Estudió en la promoción de 1943 a 1949. Tenía unos 12 años cuando mataron a su padre y perdió a su madre al año siguiente. Según su hermana Isabel, acabada la guerra fue él quien denunció el caso ante el juez militar de Requena.',src:'meΩ'});
Object.assign(P.isf,{note:'En agosto de 1941, con 19 años, declaró ante el juez de Hondón de las Nieves todo lo que sabía de la muerte de su padre. Tres caras manuscritas con su firma al pie. Lucio guardó una carta suya de 1956. Es seguramente la nena que se cura en la noticia de 1928.',src:'mcvΩ'});
// hechos nuevos: persona | año | fecha | título | lugar | texto | documento
const F2=`eq2|1936|21 oct 1936, hacia las 17 h|Lo llaman al Comité|req|Un bedel del instituto, Mario, le lleva el aviso. Va enseguida y queda detenido.|isa
eq2|1936|21 oct 1936, de noche|Muere en Sagunto|sag|Lo matan a tiros con otros ocho vecinos en el cruce de las carreteras de Barcelona y Aragón.|isa
eq2|1939|11 may 1939|Se inscribe su muerte|req|A partir de lo que declara su suegra, Tomasa. Acta número 184.|act
eq2|1939|Primeros de julio de 1939|Vuelve a Requena|req|Lo desentierran del cementerio de Sagunto y lo llevan al de Requena.|tom
jcs|1936|21 oct 1936|Muere en Sagunto|sag|Lo llaman a la misma hora que a Enrique.|tom
tgh|1936|21 oct 1936|Pierde a su marido y a su yerno|req|A las cinco de la tarde avisan a los dos en su casa.|tom
tgh|1941|18 ago 1941|Declara en Requena|req|Dice que no sabe quiénes fueron los autores y que ella no presentó denuncia.|tom
isf|1941|16 ago 1941|Declara en Hondón de las Nieves|hon|Señala al Frente Popular de Requena y a un enemigo personal de su padre.|isa
efv|1939|1939|Denuncia la muerte de su padre|req|Ante el juez militar de Requena, según cuenta su hermana. Tenía unos 15 años.|isa
rcg|1921|1921|Se casa con Enrique|req||
rcg|1937|1937|Muere|req|Un año después que su marido.|act
iga|1885|1885|Se casa con Enrique Fagoaga y Rico|req||
cac|1878|8 feb 1878|Muere|req||
mal|1719|21 feb 1719|Nace|ber||
joa|1818|1818|Muere|req|Ya había construido la casa que hoy es museo.|`;
PL.hon=['Hondón de las Nieves','Alicante',38.309,-.852];
for(let i=FACT.length;i--;)if(FACT[i].p==='eq2'&&FACT[i].y===1936)FACT.splice(i,1);
for(const l of F2.split('\n')){const[p,y,d,t,w,x,dc]=l.split('|');FACT.push({p,y:+y,d,t,w,x,dc})}

// ---- resto de familias de la imagen: id|nombre|corto|años|año|cónyuge|nota|familia|padre|madre|fuente
const MAS=`hpx|Matrimonio Honrubia Badía|Honrubia Badía||1770||No constan sus nombres.|Familia Honrubia|||m
ham|Ana María Honrubia Badía|Ana María|† 1847|1795|Pío Ródenas|Sin descendencia.|Familia Honrubia|hpx||m
hab|Antonio Honrubia Badía|Antonio||1797|1.º Ascensión Segura. 2.º Una mujer apellidada Rico||Familia Honrubia|hpx||m
hms|Mariano Honrubia Segura|Mariano|† 1861|1819|Belén Ossa y Portilla||Familia Honrubia|hab||m
hss|Sandalio Honrubia Segura|Sandalio|1821–1883|1821|||Familia Honrubia|hab||m
hlr|Leandro Honrubia Rico|Leandro|n. 1835|1835|||Familia Honrubia|hab||m
hem|Emilia Honrubia Rico|Emilia|n. 1846|1846|||Familia Honrubia|hab||m
hfi|Filiberta Honrubia Rico|Filiberta|n. 1849|1849|||Familia Honrubia|hab||m
hma|Maximiliano Honrubia Rico|Maximiliano|n. 1850|1850|||Familia Honrubia|hab||m
hco|Constantino Honrubia Rico|Constantino|n. 1855|1855|||Familia Honrubia|hab||m
hev|Evaristo Honrubia Rico|Evaristo|n. 1856|1856|||Familia Honrubia|hab||m
opx|Matrimonio Ossa y Portilla|Ossa y Portilla||1795||No constan sus nombres.|Familia Ossa y Portilla|||m
obe|Belén Ossa y Portilla|Belén||1820|Mariano Honrubia Segura||Familia Ossa y Portilla|opx||m
oco|Concha Ossa y Portilla|Concha||1823|Manuel Morell Agra||Familia Ossa y Portilla|opx||m
ora|Rafael Ossa y Portilla|Rafael||1825|||Familia Ossa y Portilla|opx||m
mho|María Honrubia y Ossa|María|n. 1845|1845|Enrique Villena Martínez (n. 1845)||Familia Honrubia|hms|obe|m
iso|Isidra Honrubia y Ossa|Isidra|† 1871|1848|Enrique Fagoaga y Rico|Primera mujer de Enrique Fagoaga y Rico y madre de Concepción, Belén y Sofía. Murió el año en que nació la pequeña. La Fundación Lucio Gil guarda su archivo.|Familia Honrubia|hms|obe|mb
sho|Sofía Honrubia y Ossa|Sofía|n. 1851|1851|Andrés Ruiz y Ossa (n. 1851)||Familia Honrubia|hms|obe|m
svh|Socorro Villena Honrubia|Socorro|1869–1959|1869|||Familia Honrubia||mho|m
bvh|Belén Villena Honrubia|Belén||1872|||Familia Honrubia||mho|m
gju|Juan García Hernández|Juan||1870|||Familia García y Cánovas|egm|rhe|m
gjl|Julia García Hernández|Julia||1872|||Familia García y Cánovas|egm|rhe|m
gab|Abundio García Hernández|Abundio||1874|||Familia García y Cánovas|egm|rhe|m
gca|Carmen García Hernández|Carmen||1876|Un hombre apellidado Jordá||Familia García y Cánovas|egm|rhe|m
jeg|Enrique Jordá García|Enrique||1900|||Familia García y Cánovas||gca|m
jlu|Luis Jordá García|Luis||1903|||Familia García y Cánovas||gca|m
cma|María Cánovas García|María||1891|Enrique Limorte Mira||Familia García y Cánovas|mcs|tgh|m
cmn|Manuel Cánovas García|Manuel||1893|Herminia López||Familia García y Cánovas|mcs|tgh|m
ccr|Carmen Cánovas García|Carmen||1895|Salvador Mira||Familia García y Cánovas|mcs|tgh|m
cci|Cirilo Cánovas García|Cirilo|1899–1973|1899|Consuelo Cobo Monsalve||Familia García y Cánovas|mcs|tgh|m
ampc|Amparo Cánovas García|Amparo||1905||Hija del segundo matrimonio de Tomasa, con José Cánovas Serna.|Familia García y Cánovas|jcs|tgh|mΩ
cl1|Carmen Cánovas López|Carmen||1920|||Familia García y Cánovas|cmn||m
cl2|Manuel Cánovas López|Manuel||1922|||Familia García y Cánovas|cmn||m
cl3|Fernando Cánovas López|Fernando||1924|||Familia García y Cánovas|cmn||m
cr1|Francisco Mira Cánovas|Francisco||1920|||Familia García y Cánovas||ccr|m
cr2|María Dolores Mira Cánovas|M.ª Dolores||1922|||Familia García y Cánovas||ccr|m
cc1|Rafael Cánovas Cobo|Rafael||1926|||Familia García y Cánovas|cci||m
cc2|Joaquín Cánovas Cobo|Joaquín||1928|||Familia García y Cánovas|cci||m
cc3|Consuelo Cánovas Cobo|Consuelo||1930|||Familia García y Cánovas|cci||m
cc4|José Manuel Cánovas Cobo|José Manuel||1932|||Familia García y Cánovas|cci||m
tpx|Matrimonio Teruel Teruel|Teruel Teruel||1855||No constan sus nombres.|Familia Teruel|||m
tma|Mariana Teruel Teruel|Mariana|1886–1944|1886|Carlos Ortín Fagoaga||Familia Teruel|tpx||m
tmn|Manuela Teruel Teruel|Manuela||1888|||Familia Teruel|tpx||m
tle|Leandro Teruel Teruel|Leandro||1890|||Familia Teruel|tpx||m
tso|Sofía Teruel|Sofía||1915|Adolfo Sánchez Cuenca||Familia Teruel|tle||m
tvi|Vicente Teruel|Vicente||1918|Elia Martínez Navalón||Familia Teruel|tle||m
fiv|Felisa Ibáñez Vallejo|Felisa||1875||El nombre de su marido, un García, no consta.|Familia García Ibáñez|||m
mgi|Martín García Ibáñez|Martín||1902|Sofía Rama Fagoaga|Primer marido de Sofía Rama Fagoaga.|Familia García Ibáñez||fiv|m
fi1|María de la Concepción García Ibáñez|M.ª Concepción||1904|||Familia García Ibáñez||fiv|m
fi2|Juan Antonio García Ibáñez|Juan Antonio||1906|||Familia García Ibáñez||fiv|m
fi3|Julio García Ibáñez|Julio||1908|||Familia García Ibáñez||fiv|m
fi4|José García Ibáñez|José||1910|||Familia García Ibáñez||fiv|m
fi5|Mercedes García Ibáñez|Mercedes||1912|||Familia García Ibáñez||fiv|m
fi6|Remigio García Ibáñez|Remigio||1914|||Familia García Ibáñez||fiv|m
mz1|Alfredo Mendoza Monsalve|Alfredo|† 1911|1905||En el árbol familiar aparece como hijo de María Dolores Fagoaga Monsalve. Por apellidos y fecha parece más bien su hermanastro, hijo de Dolores Monsalve.|Familia Monsalve||do1?|m
mz2|José Mendoza Monsalve|José|† 1900|1900||En el árbol familiar aparece como hijo de María Dolores Fagoaga Monsalve. Por apellidos y fecha parece más bien su hermanastro, hijo de Dolores Monsalve.|Familia Monsalve||do1?|m
aga|Alejandro Gil Alarte|Alejandro Gil||1864|Belén Fagoaga Honrubia|Padre de Lucio. Le dejó en herencia la casa y los papeles de la familia.|Familia Gil Alarte|lgc|cac|mΦb
nga|Nicolasa Gil Alarte|Nicolasa||1866||Heredó con Alejandro parte de la casa de Requena.|Familia Gil Alarte|lgc|cac|Φ
lga|Lucio Gil Alarte|Lucio||1868||La Fundación guarda su archivo. Lo sitúo aquí por los dos apellidos.|Familia Gil Alarte|lgc?|cac?|b
naa|Narciso Gil Alarte|Narciso||1870||La Fundación guarda su archivo. Lo sitúo aquí por los dos apellidos.|Familia Gil Alarte|lgc?|cac?|b
egc|Estanislao Gil Comas|Estanislao||1828||La Fundación guarda su archivo. Lo sitúo aquí por los dos apellidos.|Familia Gil Alarte||mco?|b
bac|Bárbara Alarte Checa|Bárbara||1833||Vendió a su hermana Calixta su parte de la casa en 1857.|Familia Gil Alarte|mia|tcp|Φb
gra|Gregoria Alarte|Gregoria||1798|||Familia Gil Alarte|joa||Φ
pcp|Petra Checa Pedrón|Petra||1803||Lo sitúo aquí por los dos apellidos.|Familia Gil Alarte|bcl?|mfp?|b
bcp|Bonifacia Checa Pedrón|Bonifacia||1807|Manuel Bascuñana|La sitúo aquí por los dos apellidos.|Familia Gil Alarte|bcl?|mfp?|b
jmp|Juan Manuel Pedrón de la Cárcel|Juan Manuel||1777||Lo sitúo aquí por los apellidos.|Familia Gil Alarte|mpa?|mcc?|b
jhp|Juan Hermenegildo Pedrón de la Cárcel Corpa|Juan Hermenegildo||1779||Lo sitúo aquí por los apellidos.|Familia Gil Alarte|mpa?|mcc?|b`;
for(const l of MAS.split('\n')){const[id,name,lab,yrs,y,sp,note,g,f,m,src]=l.split('|');P[id]={id,p:'',name,lab,yrs,y:+y,sp,note,g,src,k:[],anc:1,o:true};if(f||m)ANC[id]=[f,m]}
P.pcp.note='La sitúo aquí por los dos apellidos.';P.mia.sp='1.º Teodora Checa Pedrón. 2.º Carmen Fez, según el orden del inventario';P.egm.note='El árbol familiar escribe su segundo apellido entre interrogaciones: ¿Monsalve?';
for(const i of['egm','rhe','tgh','mcs','mcx','mse','jcs','rcg'])P[i].g='Familia García y Cánovas';for(const i of['iga','lgc','cac','mco','mia','tcp','joa','vgl','bcl','mfp','mpa','mcc'])P[i].g='Familia Gil Alarte';
Object.assign(ANC,{cfh:['eq1','iso'],rq1:['eq1','iso'],sfh:['eq1','iso'],fgi:['eq1','iga'],eng:['eq1','iga'],jyr:['jfm','crp'],nfr:['mig','jal'],nje:['mig','jal'],me1:['mae','mme'],me2:['mae','mme'],lgf:['aga','rq1'],agf:['aga','rq1'],co5:['co3','tma'],co6:['co3','tma'],sr2:['mgi?','sr1?'],isf:['eq2','rcg']});
for(const i of['01','02','03','04','05','06','07','09','10'])ANC['al'+i]=['nor','mal'];
