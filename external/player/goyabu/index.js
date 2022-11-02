var src = "https://pitou.goyabu.com/"

getvideo()
function getvideo() {
    if(document.location.hash.length > 1) {
        if(document.location.hash.substring(1, 5) == "name") {
          if(document.location.hash.substring(5,6) == "=") {
              var hash = document.location.hash.split("=")
              hash[1] = hash[1].replaceAll('+', ' ')
              hash = hash[1]
              const find = setInterval(function (){
                if(document.getElementById("episode")){
                  document.getElementById("episode").setAttribute("src", src+hash+".mp4")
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