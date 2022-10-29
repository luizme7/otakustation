var href = location.host.split(".");
var pathname = location.pathname+location.search;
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

var listaRegistros = includeHTML()
document.getElementById("searchscript").remove()
function includeHTML() {
 var file = "https://www.otakustation.cf/json/path.json";
    xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
      if (this.readyState == 4) {
        if (this.status == 200) {
          var response = this.responseText;
          listaRegistros = JSON.parse(response);
          geturl()
        }
        if (this.status == 404) {alert("Ocorreu um erro de contato com nossa página!");}
      }
    }
    xhttp.open("GET", file, true);
    xhttp.send();
    return;
}

var urled = 0
var size = 0;

var count = 0;
var loaded = false;

function geturl() {
  var r = urled;
  if(count == 0){
    count = listaRegistros.count
  }
  if(urled<Object.keys(listaRegistros.animes).length){
    var anime = listaRegistros.animes[r]
    requestHTML(anime.url)
    urled=urled+1;
    size=size+1;
    geturl();
  } else {
    loaded = true;
    checkifhaveansearch();
  }
}

function checkifhaveansearch() {
  if(document.location.search.length > 1) {
    if(document.location.search.substring(1, 5) == "name") {
      if(document.location.search.substring(5,6) == "=") {
        var search = document.location.search.split("=")
        search[1] = search[1].replaceAll('+', ' ')
        search = search[1]
        document.getElementById("inputPesquisa").value = search
        pesquisar(search)
      } else {
        document.getElementById("inputPesquisa").value = ""
      }
    } else {
      document.getElementById("inputPesquisa").value = ""
    }
  } else {
    document.getElementById("inputPesquisa").value = ""
  }
}

var animes = {"animes":[]}
var len = 0

function requestHTML(f) {
  var file = "https://www.otakustation.cf/watch/"+f+"/index.js";
     xhttp = new XMLHttpRequest();
     xhttp.onreadystatechange = function() {
       if (this.readyState == 4) {
         if (this.status == 200) {
           var response = this.responseText;
           response = response.split("\n")
           //cutreturn(response, true)
           var string = response
           string[0] = string[0].split(/[="\"`\`]/)
           string[1] = string[1].split(/[="\"`\`]/)
           string[3] = string[3].split(/[="\"`\`]/)
           string[4] = string[4].split(/[="\"`\`]/)
           string[5] = string[5].split(/[="\"`\`]/)
           string[6] = string[6].split(/[="\"`\`]/)
           Object.assign(animes.animes, {
                [len]: {
                    banner:string[3][2],
                    name:string[0][2],
                    jname:string[1][2],
                    temp:string[4][2],
                    release:string[6][2],
                    time:string[5][2],
                    url:"https://www.otakustation.cf/watch/"+f
                }
            });
           len = len + 1
         }
         if (this.status == 404) {alert("Ocorreu um erro de contato com nossa página!");}
       }
     }
     xhttp.open("GET", file, true);
     xhttp.send();
     return;
 }

var FILTRO = ''

function lerBD(){
    desenhar()
}

function pesquisar(value){
    FILTRO = value;
    desenhar()
}

function desenhar(){
    const tbody = document.getElementById('SearchBody')
    if(tbody){
        var data = animes.animes;
        if(FILTRO.trim()){
            const expReg = eval(`/${FILTRO.trim().replace(/[^\d\w]+/g,'.*')}/i`)
            data = data.filter( anime => {
                return expReg.test( anime.name ) || expReg.test( anime.jname )
            } )
        }
        data = data
            .sort( (a, b) => {
                return a.name < b.name ? -1 : 1
            })
            .map( anime => {
              return `
           <div class="wflex" style="margin-top: calc(1vh + 1vw);">
               <div class="Banner2">
               <div class="imgcontainer">
                     <img class="imgbanner1" src="${anime.banner}">
                 <div class="effectbanner"></div>
               </div>
               </div>
               <div class="NameInfo3">
                   <label class="text AnimeTitle" id="AnimeTitle">
                       <strong>${anime.name}</strong>
                   </label>
                   <label class="text JName" id="JName">
                       ${anime.jname}
                   </label>
                   <div class="InitPlay">
                       <button onclick="document.location.href='${anime.url}'">
                           <img src="https://cdn0.iconfinder.com/data/icons/google-material-design-3-0/48/ic_play_circle_filled_white_48px-512.png">
                       </button>
                   </div>
               <div></div>
               <div class="unset">
                   <label class="text temp">
                       <strong>${anime.temp}</strong>
                   </label>
                   <label class="grey detail" id="release">
                       <strong>${anime.release}</strong>
                   </label>
                   <label class="grey detail" id="time">
                       <strong>${anime.time}</strong>
                   </label></div>
               </div>
           </div>
          `
            } )
        tbody.innerHTML = data.join('')
    }
}

function animename(name)
{
  var checked = name;
  if(name.length > 23){
    checked = name.substring(0,23)+".."
  }
  return checked
}

window.addEventListener('load', () => {
    document.getElementById('inputPesquisa').addEventListener('keyup', e => {
        pesquisar(e.target.value)
    })
    var value = "2022/@iSonork"
    setInterval(function() {
      if (loaded == true & (size >= count)) {
        if (value != document.getElementById("inputPesquisa").value) {
            loaded = false
            value = document.getElementById("inputPesquisa").value
            pesquisar(value)
            console.log("[Entry]")
        }
      }
    }, 750)
})
