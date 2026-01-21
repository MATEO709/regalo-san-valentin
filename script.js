const screens = document.querySelectorAll(".screen");
const audio = document.getElementById("audio");
const vinyl = document.getElementById("vinyl");
const title = document.getElementById("title");
const description = document.getElementById("description");

let index = 0;

const songs = [
{
title: "La primera canción",
text: "Prácticamente me tienes pensado te todo el día que honestamente me gusta esa sensación re molesto el chavon pero lo digo enserió es lo más bonito se que puedes decir q no te conozco y q luego cambien de opinión pero lo dudo me haces sentir tan bien que quiero pasar aunque sea un segundo contigo"
},
{
title: "La segunda canción",
text: "Pues que te diré para mi sos chica hermosa se q no te he visto pero no tengo miedo a decírtelo para mi vale más el tiempo q hemos hablado y me conformo el hablar contigo y creo q eso importaría más q el físico o cualquier otra cosa se que también gustar a alguien viene de que me parezcas atractiva pero prefiero enamorarme te ti por como eres y no por otra cosa"
},
{
title: "Tercera canción",
text: "Probablemente re rara la mezcla de tanta canción que todas sean full románticas pero pero esta es mi forma de hacer algo bonito y que se q puede sonar tonto y algo estúpido pero de apoquito me has gustado un poquito más cada vez aunque no hablamos todos los días me preocupa saber si estas bien o no ns como demostrar otra forma de mostrar afecto y espero q no te moleste"
},
{
title: "Cuarta canción",
text: "Pasamos a una canción que me gusta porq dice q prácticamente soy como un perro de la calle que sigue a la persona que le dio afecto medio raro ese pensar pero puede q sea así y ojalá algún día verte"
},
{
title: "Quinta canción",
text: "Honestamente desde q me hicieron daño no quise volver a creer en el amor pero tu me hiciste sentir algo tan lindo pueda que yo sea estúpidamente estúpido confundiendo todo y que me lastime yo mismo pero siento q no hay nadie como tu q me de esas ganas de mejorar cada vez pueda q si existan otras personas pero yo te elijo a ti puedo perder todos menos a ti"
},
{
title: "Sexta canción",
text: "Con decirte q no se inglés y q solo se decir hello y no problem estamos mal pero se q esta canción es re bonita y me gusta bastante y pues confieso que toy loquito pero mal talvez un psicólogo me ayude a saber q me pasa pero me encanta saber q toy loco por una chica q vale toda la pena para perder la cordura"
},
{
title: "Séptima canción",
text: "De nuevo una canción en español pero realmente si quiero que pase algo bonito contigo y tratarte como te mereces se q suena ambiguo pero ns mucho de la materia pero tratarte como una princesa porq mereces q todo lo bueno haría lo q fuera por verte feliz y pues como quiero que todo salga bien no me importa el tiempo que tome enamorarte porq vales tanto pero para q te des una idea cuenta todas las estrellas y sumale una más"
},
{
title: "Octava canción",
text: "Una de mis bandas favoritas con canciones q no tendría mucho q explicar dice todo lo que yo quiera decirte no hay mucho texto porq enserió lo dice todo"
},
{
title: "Novena canción",
text: "Dio mio me doy cuenta que mis gustos musicales son puro romance pero mal pero se q no somos nada todavía pero enserió q suerte tuve en conocerte eres un milagro una en millón y no quiero perder a alguien así"
},
{
title: "Décima canción",
text: "Pues es verdad soy perfectamente imperfecto pero como te dije dice todo lo q quiero decirte porq tu eres mi mejor y peor día del mes tu sos todo lo bueno que ha pasado solo lo de fumar es mentira eso si no hago"
},
{
title: "Onceava canción",
text: "Eres alguien increíble que quiero cuidar todo el tiempo esq todo es diferente cada vez q hablo contigo me encanta la sensación cada vez q me llega un mensaje tuyo es el momento más bonito de mi día es más que pensarte todo el día"
},
{
title: "Doceava canción",
text: "Pues si tenes a alguien que no te quiere siempre está canción ns q tiene q ver pero hay ciertas parte q que es verdad unq en el mundo hay varias mujeres hermosas pero no para nada no hay nada más hermoso que tu yo sigo loco por amarte quererte y besarte"
},
{
title: "Treciava canción",
text: "Ns como se escriba la canción número 13 pero muy bonita la canción y especialmente la parte que dice espejito espejito quién es la que tiene esos ojitos tan bonitos y a mi parecer solos tienes tu son tan bonitos que me quiero perder en ellos"
},
{
title: "Catorceava canción",
text: "Digamos q ns ya escribir las cantidades de las canciones luz como el nombre de la canción eso es lo que genera cada vez q pienso en ti pase de ver blanco y negro a ver a full color cuando llegaste tu todo ha sido mejor ns q paso para que piense así pero cuando te conocí no pensé que llegara hacer tanta cosa por ti"
},
{
title: "Quinceava canción",
text: "Tuve prácticamente la suerte de que la niña más bonita me haya prestado atención por un momento pensé q sería ignorado como siempre así q mala mía si malinterpreto todo"
},
{
title: "Diecisava canción",
text: "Juanes y yatra sacaron esta canción super bonita porq como su nombre lo dice para mi sos muy bonita no te he visto como he dicho pero no me importa si sos alta bajita gortidita o flaquita no me interesa lo único q me interesa es tu forma de ser hay la probabilidad de q si nos vemos siento q yo si no te llegaría a gustar o quien sabe pero apuesto todo al negro de q pase lo q dije"
},
{
title: "Canción 17",
text: "ya no se como escribir para q continúe la no se nada o se muy poco de ti pero y prácticamente sin ortografía quiero aprender a quererte y la canción dice las cosas q necesito quiero estar ahí para ti y ver como se cumplen tus sueños"
},
{
title: "Canción 18",
text: "Causa perdida q soy pero ns q no me voy a perdóname por no intentar se q no lo suelo decir pero si no llego a nada me iré feliz por haber hecho todo lo posible por enamorarte será mala suerte quién sabe o pueda q no haya hecho más así q lo intentaré hasta q no pueda más"
},
{
title: "Canción 19",
text: "Te preguntaras porq hago esto pues como te dije te mereces cosas bonitas y esto esta hecho desde cero en buscar las canciones q me recuerdan a ti y re cansado todo lo q voy a tener q programar pero no me importa quiero q tengas algo bonito este día y como la canción q esta sonando en este momento de un día a otro me volví tu mega fan y sos mi persona favorita"
},
{
title: "Canción 20",
text: "Talvez me tome un tiempo porq probablemente mi horario de sueño se afecte por esto pero incluso no acabo el dibujo pero para el momento de que recibas esto ya estará listo solo yo q hablo di estuviera loco Y pues q prácticamente me siento vacío cuando me faltas tu o cuando no hablamos y ns que será de ti"
},
{
title: "Canción 21",
text: "Esta canción cada vez que hablo contigo parece mágico algo tan increíble pueda q solo lo sienta yo porq re intenso y molesto q soy pero enserió todo lo a me ha pasado contigo parece tan irreal"
},
{
title: "Canción 22",
text: "La canción de fondo te preguntaras que tiene que ver pues como quisiera que tu corazón venga con sustitutos así sabría q hacer para enamorarte y ns si es bueno lo q yo siento no quiero cagar lo que ya esta pero aveces quiero arriesgarlo todo por ti pero tengo miedo de q se joda todo"
},
{
title: "Canción 23",
text: "Juanes ayudándome a decir lo q siento porq ya me quede sin ideas pero el carreando este tiempo hasta para ya tener palabras para la siguiente canción así q te dejo con Juanes"
},
{
title: "Canción 24",
text: "Mi artista favorito en todo el mundo saco esta canción tan bonita porq yo si pusiera a prueba si apagas la luz se q a ciegas te puedo encontrar y pues como hoy 14 de febrero para mi todos los días son esta fecha cada vez q hablamos"
},
{
title: "Canción 25",
text: "Alfin otra canción en inglés jajajaj pero en si para mi sos una diosa tanto q ya debería hacer un altar para rezarte todos los días"
},
{
title: "Canción 26",
text: "Joder la mejor canción en el mundo del cine para mi y esta llena de verdad porq no hay nada q no haría por ti pueda q este mal pero esta canción sale en una película de Spider-man y yo lo amo con toda mi vida y que mejor canción pa dedicarte"
},
{
title: "Canción 27",
text: "Creeo q no estoy mal y si toy mal perdóname pero creo q dijiste q te gustaba esta banda si toy mal perdóname pero si creo q era asi porq lo busque para escuchar algo de q te gusta ayy na no me acuerdo toy mallll con tanta cosa así q esperare q no me equivoque"
},
{
title: "Canción 28",
text: "Ya casi 30 canciones re desocupado q era espero q te esté gustando esto la verdad y pues la canción de fondo pues ya sabes lo q siento pero como quisiera verte y hacer de todo contigo para q me gustes cada vez más re molesto pedir tanto pero asi muestro mi forma de querer y ojalá algún día quieras y no te moleste mi forma de querer"
},
{
title: "Canción 29",
text: "En pocas solo se q es una canción muy triste de una serie q tiene muy buenas canciones y q prácticamente me recuerda a ti cuando ns nada de ti y q si ya no llegamos a hablar te llevare conmigo todo el tiempo se q sería feo esa sensación pero no quiero ser una molestia con el tiempo y ojalá nunca te vayas o no por este tiempo"
},
{
title: "Canción 30",
text: "Fua llevo una hora escribiendo esto esta valiendo cada segundo hacerlo y como la canción de fondo dice algunas cosas q quiero pero algunas no pero quiero conocerte de aquí hasta más allá tanto para saber que hacer y q no hacer"
},
{
title: "Canción 31",
text: "Es para que sepas cualquier cosa de mi y si te llaga a pasar algo q me cuentes para poderte ayudar pirq me importas mucho y cuando las cosas no la pasan bien todo va a ser mejor y si hay algo q pueda hacer dímelo nomas"
},
{
title: "Canción 32",
text: "Literalmente tienes una carita tan bonita esa canción dice todo lo bella q eres y todo lo q me gusta de ti y q ojalá algún día pudiera verlas de frente y q me gusten más"
},
{
title: "Canción 33",
text: "Ns q decir para esta canción más q es verdad q te llevaste todo lo malo quiero ser alguien q siempre este para ti pero no como un amigo me esforzaré por ti para tener una oportunidad sin forzar nada y si llego a ser una molestia me lo dices y no te molestare más"
},
{
title: "Canción 34",
text: "Pues dicen q esta canción es super triste pero no lo creo se q mi inglés no es el mejor pero si no toy mal hay frases super lindas y pues todo lo lindo me recuerda a ti pueda q este mal no lo sé pero esperare q no"
},
{
title: "Canción 35",
text: "Pues honestamente ns q dice pero solo se q le diste color a mi vida desde que te conocí y como quiero q siga siendo haci por mucho tiempo"
},
{
title: "Canción 36",
text: "Creo q dice lo más principal que yo te veo como una estrella y q como tu no hay nadie más que prefiero perderme contigo porq sosbtan linda q pueda q no seas de aquí y te buscaria de aquí hasta donde estés"
},
{
title: "Canción 37",
text: "Pues en verdad tu me gusta tanto q no me aburriría de ti sino lo contrario me enamoraría porq sos la mejor persona que e conocido es tan puro el sentimiento q no te cambiaría por otra persona"
},
{
title: "Canción 38",
text: "Pues lo que siento por ti va desde lo más profundo de la tierra hasta el infinito del cielo no mucho más que el universo"
},
{
title: "Canción 39",
text: "Para mi sos como una obra maestra por eso esta canción ya q dice mona lisa y se capaz no hay mucho sentido pero a mi sos la obra más bella q puede haber existido"
},
{
title: "Canción 40",
text: "Pues es verdad q pienso en ti todo el tiempo y dice las cosas más importantes y q por más cosa q haga siempre pienso en ti y si antes no servía para nada ahora sirvo pa quererte y pueda solo sea yo con mi tonto pensar"
}
];

function show(id){
screens.forEach(s => s.classList.remove("active"));
document.getElementById(id).classList.add("active");
}

function start(){
index = 0;
loadSong();
show("player");
}

function loadSong(){
if(index >= songs.length){
show("final");
audio.pause();
vinyl.classList.remove("spin");
return;
}
title.textContent = songs[index].title;
description.textContent = songs[index].text;
audio.src = `canciones/${index + 1}.mp3`;
audio.play();
vinyl.classList.add("spin");
}

function toggle(){
if(audio.paused){
audio.play();
vinyl.classList.add("spin");
}else{
audio.pause();
vinyl.classList.remove("spin");
}
}

function next(){
index++;
loadSong();
}

audio.addEventListener("ended", () => {
index++;
loadSong();
});

/* lluvia de corazones */
setInterval(() => {
const heart = document.createElement("span");
heart.textContent = "🤍";
heart.style.left = Math.random() * 100 + "vw";
document.getElementById("hearts").appendChild(heart);
setTimeout(() => heart.remove(), 6000);
}, 300);
const canciones = [
  "https://drive.google.com/uc?id=1Xms0aQh1fPCUeV1b02Wd_KxuvxqEvuW-",
  "https://drive.google.com/uc?id=1FlbtYAXRmPFTbRZPiYtMJoIL261xnk2s",
  "https://drive.google.com/uc?id=1RSdr_lj43_uLmtDM099ysjit5nMVUazV",
  "https://drive.google.com/uc?id=1OgBrGF6WHYUotLRJqzxl8HeFzwwq5M9i",
  "https://drive.google.com/uc?id=1QaSiGx2bWMf_ol8_8NEBisoQE4IJ0XAs",
  "https://drive.google.com/uc?id=1qE_NzR-2vm5Zg-RzwVMjBlyy8YAbF_FW",
  "https://drive.google.com/uc?id=19hVtwpxSkmCxnB6cLHXSMQpaMUpWr47n",
  "https://drive.google.com/uc?id=1J3og8jzVNimbDAkzxjySUYxHIz601BJ3",
  "https://drive.google.com/uc?id=1TGGnS57653yjH1OxtBmuV2oON3ddYEiY",
  "https://drive.google.com/uc?id=1JqViLmfy-M1WSH5OLFBRt35LBlV_mamK",
  "https://drive.google.com/uc?id=1e7KHgoK47qVIb9d0fCmfWXC2oGIQ8O2l",
  "https://drive.google.com/uc?id=1WhH5YVd-73AA1rnelWF3j7lnEMe8NFs2",
  "https://drive.google.com/uc?id=1N0Y1ICPyrYJz9N5s62eLcwbda03KAU2i",
  "https://drive.google.com/uc?id=1SjIsCH0mKv2lQ01486RDSYW_YfgYgnpb",
  "https://drive.google.com/uc?id=1ipwiuVd0jr6opWaOcnVSZlFW3oINysLn",
  "https://drive.google.com/uc?id=15YxzHbFZtkwJGljaoC0oaF1i_beZJERH",
  "https://drive.google.com/uc?id=1tq5xl8-Tej7iZGsygXwu_wRknf-um4lf",
  "https://drive.google.com/uc?id=1iTII1g9cJflBIyntb57MJuplLUdcBPAI",
  "https://drive.google.com/uc?id=17p1N0fM8OIUpi3o2UQJsZFJYDp8qUiBf",
  "https://drive.google.com/uc?id=1289KqlywvcI-_0ljvT0PuWEnQm80gJbd",
  "https://drive.google.com/uc?id=1ykeHf_2dIye6-KxkAPDpUofLKjk7dz6m",
  "https://drive.google.com/uc?id=1bj6mNKJwBuv-Io-vpN_s-Q5Nx6yn5LVi",
  "https://drive.google.com/uc?id=19r2urpj_p3ZoYIXrNVyYQsjIsUoQ0C6X",
  "https://drive.google.com/uc?id=1HsX38lmpMqUbd8i_vgm1dvw_3lcbZokO",
  "https://drive.google.com/uc?id=1GqwtlyQ9n_ARkqcvoxy-eqOemy2-baq2",
  "https://drive.google.com/uc?id=1AIc8WA_pn54m6Cmt7GeL7lqjZLB65lts",
  "https://drive.google.com/uc?id=1k8NKoKGRB3zD1jqkAoC2O2eyu9BRVMHG",
  "https://drive.google.com/uc?id=10CRND7S9vUm6OSbxQxfOGF9G2fyGqpid",
  "https://drive.google.com/uc?id=1BYUGRiyMh-GoElQpVHuDTfDEXpJ2KF1n",
  "https://drive.google.com/uc?id=1oT3tWoY9RrgG7LjdwTYiI6AMfNVyOdAl",
  "https://drive.google.com/uc?id=1mNnxOxzQ0BrCVvq8mO9HpH1sZcVRLOku",
  "https://drive.google.com/uc?id=1JhFEByOFk5PUQr0XqtOH78svGlZpvRHO",
  "https://drive.google.com/uc?id=1whNhRXFjLv4mPyO-RBxfUr3Ibc7z7Ab0",
  "https://drive.google.com/uc?id=14g-cwoVES6Ve543S_eu5JQ6YXhooFLQ4",
  "https://drive.google.com/uc?id=1IUr2pebF8wLk0MyyXFKMpimmXzEDcMKl",
  "https://drive.google.com/uc?id=1RVJZFtjyv7wCSD6zqHUnJN5dOvJKISk4",
  "https://drive.google.com/uc?id=1sT0-WhdO5rkScRPiaBa5txfaqr3O-Ps3",
  "https://drive.google.com/uc?id=1Mr-0CGt8FntoTZTA5CNsj-PGq4NLndyF",
  "https://drive.google.com/uc?id=1brfU8NZfedFGIYbCVoDGrXsXelDwgMmU",
  "https://drive.google.com/uc?id=1zpmU3iD_ZnUh6KpHor-UpfZA-O3QiqgW"
];
