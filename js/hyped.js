var recent = includeHTML()

function includeHTML() {
 var file = "https://www.otakustation.cf/json/hyped.json";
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
     if (document.getElementById("hypedAnime")) {
        document.getElementById("hypedAnime").innerHTML= inner;    
        const slider1 = document.getElementById("hypedAnime");

        let isDown = false;
        let startX;
        let scrollLeft;

        slider1.addEventListener('mousedown', (e) => {
          isDown = true;
          slider1.classList.add('active');
          startX = e.pageX - slider1.offsetLeft;
          scrollLeft = slider1.scrollLeft;
        });
        slider1.addEventListener('mouseleave', () => {
          isDown = false;
          slider1.classList.remove('active');
        });
        slider1.addEventListener('mouseup', () => {
          isDown = false;
          slider1.classList.remove('active');
        });
        slider1.addEventListener('mousemove', (e) => {
          if(!isDown) return;
          e.preventDefault();
          const x = e.pageX - slider1.offsetLeft;
          const walk = (x - startX) * 1.5; //scroll-fast
          slider1.scrollLeft = scrollLeft - walk;
        });
        clearInterval(checkExist);
     }
  }, 100);
}
