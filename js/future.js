var recentF = includeHTMLF()

function includeHTMLF() {
 var file = "https://www.otakustation.cf/json/future.json";
    xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
      if (this.readyState == 4) {
        if (this.status == 200) {
          var response = this.responseText;
          recentF = JSON.parse(response).animes;
          loadF();
        }
        if (this.status == 404) {alert("Ocorreu um erro de contato com nossa página!");}
      }
    }
    xhttp.open("GET", file, true);
    xhttp.send();
    return;
}

var loadedF = 1
var innerF = ""
function loadF() {
  var r = Object.keys(recentF).length-loadedF;
  if(loadedF<9){
    var anime = recentF[r]
    innerF=innerF+`<button class="anime" onmouseover="this.getElementsByTagName('img')[0].style='filter: none'" onmouseleave="this.getElementsByTagName('img')[0].style=''" href=${anime.url}><a href=${anime.url}><img class="image" src=${anime.icon} align="left"><div class="areaa"><a class="textarea" style="color:white" href=${anime.url}><strong>${animename(anime.name)}</strong><div class="textr"><strong>${anime.data}</strong></div></a></div></a><div class="effectbutton"></div></button>`;
    loadedF=loadedF+1;
    loadF();
  }else{
    recF();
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

function recF() {
  var checkExist = setInterval(function() {
     if (document.getElementById("futureAnime")) {
        document.getElementById("futureAnime").innerHTML= innerF;
        const slider1 = document.getElementById("futureAnime");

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
