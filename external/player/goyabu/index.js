var src = "https://pitou.goyabu.com/"
var href = location.host.split(".");
var pathname = location.pathname+location.hash;

if(href[0]=="www"&&href[1]=="otakustation"&&href[2]=="cf"){
} else {
  loadcontent(1);
}

function loadcontent(type){
  var content = document.getElementById("content");
  if(type==1){
    document.location.href="https://www.otakustation.cf"+pathname;
    content.innerHTML = ""
  }
}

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