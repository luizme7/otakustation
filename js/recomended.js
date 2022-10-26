var recent = includeHTML()

function includeHTML() {
 var file = "https://ver.otakustation.cf/json/recomended.json";
    xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
      if (this.readyState == 4) {
        if (this.status == 200) {
          var response = this.responseText;
          recent = JSON.parse(response).animes;
          load();
        }
        if (this.status == 404) {alert("Ocorreu um erro de contato com nossa página!");}
      }
    }
    xhttp.open("GET", file, true);
    xhttp.send();
    return;
}

var loaded = 1
var inner = ""
function load() {
  var r = Object.keys(recent).length-loaded;
  if(loaded<9){
    var anime = recent[r]
    inner=inner+`<button class="anime" onmouseover="this.getElementsByTagName('img')[0].style='filter: none'" onmouseleave="this.getElementsByTagName('img')[0].style=''" href=${anime.url}><a href=${anime.url}><img class="image" src=${anime.icon} align="left"><div class="areaa"><a class="textarea" style="color:white" href=${anime.url}><strong>${animename(anime.name)}</strong><div class="textr"><strong>${anime.data}</strong></div></a></div></a><div class="effectbutton"></div></button>`;
    loaded=loaded+1;
    load();
  }else{
    rec();
  }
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
  var checkExist = setInterval(function() {
     if (document.getElementById("recomendedAnime")) {
        document.getElementById("recomendedAnime").innerHTML= inner;
        clearInterval(checkExist);
     }
  }, 100);
}
