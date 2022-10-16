var recent = includeHTML()

function includeHTML() {
 var file = "https://www.otakustation.cf/json/recomended.json";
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
    console.log(anime)
    inner=inner+`<button class="anime" href=${anime.url}><a href=${anime.url}><img class="image" src=${anime.icon} align="left"><div class="areaa"><a class="textarea" style="color:white" href=${anime.url}><img class="PosterGo" src="https://sportshub.cbsistatic.com/i/2022/07/03/d4cf2f69-7e20-49e4-bcb6-5a6c858a332b/bleach-thousand-year-blood-war-anime-poster.jpg"><strong>${animename(anime.name)}</strong><div class="textr"><strong>${anime.data}</strong></div></a></div></a></button>`;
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
  document.getElementById("recomendedAnime").innerHTML= inner;
}
