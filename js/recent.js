var recent = includeHTML()
var news

function includeHTML() {
 var file = "https://otakustation.cf/json/anime.json";
    xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
      if (this.readyState == 4) {
        if (this.status == 200) {
          var response = this.responseText;
          recent = JSON.parse(response).animes;
          news = JSON.parse(response).episodes;
          load();
          load2();
        }
        if (this.status == 404) {alert("Ocorreu um erro de contato com nossa página!");}
      }
    }
    xhttp.open("GET", file, true);
    xhttp.send();
    return;
}

var loaded2 = 1
var inner2 = ""
function load2() {
  var r = Object.keys(news).length-loaded2;
  if(loaded2<13){
    var anime = news[r]
    inner2=inner2+`
    <button class="titulolan" onclick="redirecionar('${anime.mega}','${anime.name} - S${anime.season} Episódio ${anime.ep}','${anime.nativo}','${anime.ep}','${anime.url}')">
    <img class="imagelan" src="${anime.thumb}">
      <div class="time"><span>Lançado em ${checkdata(anime.day,anime.month,anime.year,anime.hour,anime.minute)}</span></div>
      <div class"lanarea" style="position:relative;display:flex;justify-content:center">
          <label class="lanname"><strong>${animename(anime.name)}</strong></label>
          <label class="lanepe">Episódio ${anime.ep}</label>
      </div>
     <div class="overlay">
       <div class="oback"></div>
      <img class="icon" src="https://cdn.glitch.com/529589e3-3f08-41f3-8e65-591b93869532%2Fplay-icon.png?v=1628099240385">
    </div>
   </button>
    `;
    loaded2=loaded2+1;
    load2();
  }else{
    lan();
  }
}

function checkdata(day,month,year,hour,minutes){
  var currentdate = new Date();
  var rday = currentdate.getDate();
  var rmonth = (currentdate.getMonth()+1);
  var ryear = currentdate.getFullYear();
  var rhour = currentdate.getHours();
  var rminutes = currentdate.getMinutes();

  if(day==rday && month==rmonth && year==ryear){
    if(hour==rhour){
      if(rminutes==minutes){
        return `segundos atrás`;
      }else{
        return rminutes-minutes+` minutos atrás`;
      }
    }else{
     if(rhour-hour>0 && (rminutes==minutes || rminutes>minutes)){
      return rhour-hour+` horas atrás`;
     }else{
      if(rhour-hour>1){
       if(rminutes>minutes || rminutes==minutes){
        return rhour-hour+` horas atrás`;
       }else{
        return (rhour-hour)-1+` horas atrás`;
       }
      }else{
        return 60-(minutes-rminutes)+` minutos atrás`;
      }
     }
    }
  }else{
    if(month==rmonth && year==ryear){
      if(rday-day==1&&24-(hour-rhour)<25){
       if(rminutes>minutes || rminutes==minutes){
        return 24-(hour-rhour)+` horas atrás`;
       }else{
        return 24-((hour-rhour)+1)+` horas atrás`;
       }
      }else{
       if(rday-day>0 && (rhour>hour || rhour==hour)){
        if((rminutes>minutes || rminutes==minutes)||(rhour-hour>0)){
         if(rday-day==1){
          return `1 dia atrás`;
         }else{
          return rday-day+` dias atrás`;
         }
        }else{
         if(rday-day==1){
          return `1 dia atrás`;
         }else{
          return (rday-day)-1+` dias atrás`;
         }
        }
       }else{
        if(rday-day==1){
         return `1 dia atrás`;
        }else{
         return (rday-day)-1+` dias atrás`;
        }
       }
      }
    }else{
      if(year==ryear){
        return rmonth-month+` meses atrás`;
      }else{
        return ryear-year+` anos atrás`;
      }
    }
  }
}

var loaded = 1
var inner = ""
function load() {
  var r = Object.keys(recent).length-loaded;
  if(loaded<9){
    var anime = recent[r]
    inner=inner+`<button class="anime" href=${anime.url}><a href=${anime.url}><img class="image" src=${anime.icon} align="left"><div class="areaa"><a class="textarea" style="color:white" href=${anime.url}><strong>${animename(anime.name)}</strong><div class="text"><strong>${anime.data}</strong></div></a></div></a></button>`;
    loaded=loaded+1;
    load();
  }else{
    rec();
  }
}

function getAverageRGB(imgEl) {
    
    var blockSize = 5, // only visit every 5 pixels
        defaultRGB = {r:0,g:0,b:0}, // for non-supporting envs
        canvas = document.createElement('canvas'),
        context = canvas.getContext && canvas.getContext('2d'),
        data, width, height,
        i = -4,
        length,
        rgb = {r:0,g:0,b:0},
        count = 0;
        
    if (!context) {
        return defaultRGB;
    }
    
    height = canvas.height = imgEl.naturalHeight || imgEl.offsetHeight || imgEl.height;
    width = canvas.width = imgEl.naturalWidth || imgEl.offsetWidth || imgEl.width;
    
    context.drawImage(imgEl, 0, 0);
    
    try {
        data = context.getImageData(0, 0, width, height);
    } catch(e) {
        return defaultRGB;
    }
    
    length = data.data.length;
    
    while ( (i += blockSize * 4) < length ) {
        ++count;
        rgb.r += data.data[i];
        rgb.g += data.data[i+1];
        rgb.b += data.data[i+2];
    }
    
    // ~~ used to floor values
    rgb.r = ~~(rgb.r/count);
    rgb.g = ~~(rgb.g/count);
    rgb.b = ~~(rgb.b/count);
    
    return rgb;
    
}


function animename(name)
{
  var checked = name;
  if(name.length > 28){
    checked = name.substring(0,28)+".."
  }
  return checked
}

function rec() {
  document.getElementById("recents").innerHTML= inner;
  backgroundimage();
}

var loadback = 0;
function backgroundimage() {
  if(loadback<8){
    var area = document.getElementsByClassName("textarea");
    var image = document.getElementsByClassName("image");
    console.log(image[loadback]);
    var atimage = image[loadback];
    atimage.id = "imagel";
    var rgb = getAverageRGB(document.getElementById("imagel"));
    console.log(rgb);
    area[loadback].style.backgroundColor = 'rgb('+rgb.r+','+rgb.g+','+rgb.b+')';
    loadback=loadback+1;
    atimage.id = "";
    backgroundimage();
  }
}

function lan() {
  document.getElementById("neweps").innerHTML= inner2;
}
