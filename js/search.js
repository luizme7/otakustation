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
          lerBD()
        }
        if (this.status == 404) {alert("Ocorreu um erro de contato com nossa página!");}
      }
    }
    xhttp.open("GET", file, true);
    xhttp.send();
    return;
}

function requestHTML(f) {
 var file = "https://www.otakustation.cf/watch/"+f+"/index.js";
    xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
      if (this.readyState == 4) {
        if (this.status == 200) {
          var response = this.responseText;
          console.log(response)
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
        var data = listaRegistros.animes;
        if(FILTRO.trim()){
            const expReg = eval(`/${FILTRO.trim().replace(/[^\d\w]+/g,'.*')}/i`)
            data = data.filter( anime => {
                return expReg.test( anime.name ) || expReg.test( anime.altname )
            } )
        }
        data = data
            .sort( (a, b) => {
                return a.name < b.name ? -1 : 1
            })
            .map( anime => {
              return requestHTML(anime.url)
                //return `
                //<a class="anime" href=${anime.url}>
                // <img class="image" src=${anime.icon} align="left">
                //  <div class="area">
                //   <label class="textarea" style="color:white"><strong>${animename(anime.name)}</strong></label>
                //     <hr class="mr-2" style="color:white;margin-top:-5px">
                //       <div class="text">
                //           <label class="label"><strong>Lançado: ${anime.data}</strong></label>
                //       </div>
                //     <hr class="mr-2" style="color:white;margin-top:-5px">
                //       <div class="text">
                //           <label class="label"><strong>Formato: ${anime.format}</strong></label>
                //       </div>
                //     <hr class="mr-2" style="color:white;margin-top:-5px">
                //   </div>
                //</a>
                //`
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

})
