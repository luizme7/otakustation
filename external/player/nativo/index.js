var src = "https://www.dailymotion.com/embed/video/"

getvideo()
function getvideo() {
    if(document.location.hash.length > 1) {
        if(document.location.hash.substring(1, 5) == "name") {
          if(document.location.hash.substring(5,6) == "=") {
              var hash = document.location.hash.split("=")
              hash[1] = hash[1].replaceAll('+', ' ')
              hash = hash[1]
              var anime = hash.split("/")[0]
              var ep = hash.split("/")[1]
              var epid = getEP(anime, ep)
              const find = setInterval(function (){
                if(document.getElementById("episode")){
                  document.getElementById("episode").style = "height:100%;width:100%;"
                  document.getElementById("episode").setAttribute("src", src+epid+"?sharing-enable=false&amp;dm-logo-enable=false&amp;queue-enable=false&amp;autonext-enable=false&amp;info_enable=false&amp;startscreen_dm_link_enable=false&amp;titles_in_video_cards_enable=false&amp;channel_link_enable=false&amp;video_title_link_enable=false")
                  clearInterval(find)
                }
              }, 1);
          } else {
              document.getElementById("episode").setAttribute("src", "")
          }
        } else {
            document.getElementById("episode").setAttribute("src", "")
        }
    } else {
        document.getElementById("episode").setAttribute("src", "")
    }
}

function getEP(anime, ep) {
 var file = anime+".json";
    xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
      if (this.readyState == 4) {
        if (this.status == 200) {
          var response = this.responseText;
          epid = JSON.parse(response)[ep];
          return epid;
        }
        if (this.status == 404) {alert("Ocorreu um erro de contato com nossa página!");}
      }
    }
    xhttp.open("GET", file, true);
    xhttp.send();
    return;
}