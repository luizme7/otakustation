getvideo()
function getvideo() {
    if(document.location.search.length > 1) {
        if(document.location.search.substring(1, 3) == "id") {
          if(document.location.search.substring(3,4) == "=") {
              var search = document.location.search.split("=")
              search[1] = search[1].replaceAll('+', ' ')
              search = search[1]
              var anime = search+document.location.hash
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
  document.getElementById("episode").setAttribute("src", "https://drive.google.com/file/d/"+anime+"/preview")
}