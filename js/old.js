var recentO = includeHTMLO()

function includeHTMLO() {
 var file = "https://www.otakustation.cf/json/old.json";
    xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
      if (this.readyState == 4) {
        if (this.status == 200) {
          var response = this.responseText;
          recentO = JSON.parse(response).animes;
          loadO();
        }
        if (this.status == 404) {alert("Ocorreu um erro de contato com nossa página!");}
      }
    }
    xhttp.open("GET", file, true);
    xhttp.send();
    return;
}

var loadedO = 1
var innerO = ""
function loadO() {
  var r = Object.keys(recentO).length-loadedO;
  if(loadedO<9){
    var anime = recentO[r]
    innerO=innerO+`<button class="anime" onmouseover="this.getElementsByTagName('img')[0].style='filter: none'" onmouseleave="this.getElementsByTagName('img')[0].style=''" href=${anime.url}><a href=${anime.url}><img class="image" src=${anime.icon} align="left"><div class="areaa"><a class="textarea" style="color:white" href=${anime.url}><strong>${animename(anime.name)}</strong><div class="textr"><strong>${anime.data}</strong></div></a></div></a><div class="effectbutton"></div></button>`;
    loadedO=loadedO+1;
    loadO();
  }else{
    recO();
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

function recO() {
  var checkExist = setInterval(function() {
     if (document.getElementById("oldAnime")) {
        document.getElementById("oldAnime").innerHTML= innerO;
        const slider1 = document.getElementById("oldAnime");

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
