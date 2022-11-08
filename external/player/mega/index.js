getvideo()
function getvideo() {
    if(document.location.hash.length > 1) {
        if(document.location.hash.substring(1, 3) == "id") {
          if(document.location.hash.substring(3,4) == "=") {
              var hash = document.location.hash.split("=")
              hash[1] = hash[1].replaceAll('+', ' ')
              hash = hash[1]
              var anime = hash
              const find = setInterval(function (){
                if(document.getElementById("episode")){
                  getEP(anime)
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

function getEP(anime) {
  document.getElementById("episode").style = "height:100%;width:100%;"
  document.getElementById("episode").setAttribute("src", "https://mega.nz/embed/"+anime)
}