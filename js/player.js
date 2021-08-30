setTimeout(function(){
  if(document.getElementById('load')){
    if(!document.getElementById('loaderror')){
      var label = document.createElement('label');
      label.style.width = "100%";
      label.style.height = "100%";
      label.style.fontSize = "3vh";
      label.style.zIndex = "11";
      label.style.color = "white";
      label.style.position = "fixed";
      label.style.display = "block";
      label.style.textAlign = "center";
      label.style.top = "40%";
      label.id = "loaderror";
      label.innerHTML = "<label>Buscando nativo..</label>"
      document.body.insertBefore(label, document.getElementById('load'));
    }
  }
}, 6500);
var playeratual = localStorage.getItem("playeratual")
var volume = localStorage.getItem("nativovolume")
if(!volume){
  localStorage.setItem("nativovolume",1)
}
var menu = document.querySelectorAll(".menu");
if (document.addEventListener) {
  document.addEventListener('contextmenu', function(e) {
    menu[0].style.display = 'block';
    menu[0].style.marginLeft = e.clientX + 'px';
    menu[0].style.marginTop = e.clientY + 'px';
    e.preventDefault();
  }, false);
  document.addEventListener("click",function(event){
      menu[0].style.display = "none";
      menu[0].style.marginLeft = "";
      menu[0].style.marginTop = "";
  },false);
} else {
  document.attachEvent('oncontextmenu', function() {
    menu[0].style.display = 'block';
    menu[0].style.marginLeft = e.clientX + 'px';
    menu[0].style.marginTop = e.clientY + 'px';
    window.event.returnValue = false;
  });
}
function includeHTML() {
    var elmnt = document.getElementById('animepage')
    var file = elmnt.getAttribute("anime-include-html");
    file = animn();
    if (file) {
      xhttp = new XMLHttpRequest();
      xhttp.onreadystatechange = function() {
        if (this.readyState == 4) {
          if (this.status == 200) {
            var response = this.responseText;
            elmnt.innerHTML = response;
            document.getElementsByClassName("episodios")[0].setAttribute("id", "episodios");
            eppage(document.getElementById("episodios"));
          }
          if (this.status == 404) {elmnt.innerHTML = "Ocorreu um erro de contato com nossa página!";}
          elmnt.removeAttribute("anime-include-html");
        }
      }
      xhttp.open("GET", file, true);
      xhttp.send();
      return;
    }
  }
  includeHTML();

function listaep(anime)
    {
        window.location.href = "https://otakustation.cf/watch/"+anime
    }
    function player(player)
    {
      var megab = document.getElementById('playerb2')
      var nativob = document.getElementById('playerb1')
      var mega = document.getElementById('videomega')
      var nativo = document.getElementById('nativovideo')
      if(nativof()=="" || videoid()=="https://mega.nz/embed/"){
        alert("Este video não tem outros players!")
      }else{
        if(player=="mega"){
          megab.style.borderColor = "white";
          nativob.style.borderColor = "black";
          if(document.getElementById('videomega')){
            mega.style.display = "block";
            nativo.pause();
            nativo.style.display = "none";
            document.getElementById('nativo_container__videoelement').style.display = "none";
          }else{
            location.reload();
          }
          localStorage.setItem("playeratual","mega");
        }
        if(!nativof()==""){
          if(player=="nativo"){
            //document.getElementById('nativo_html5_api').style.display = "block";
            document.getElementById('nativo_container__videoelement').style.display = "block";
            megab.style.borderColor = "black";
            nativob.style.borderColor = "white";
            if(mega){
              mega.remove();
            }
            if(document.getElementById('nativovideo')){
              nativo.style.display = "block";
            }
            localStorage.setItem("playeratual","nativo");
          }
        }
        
      }
    }
    var episodes = ""
    var prev = ""
    var next = ""
    function prevbutton(){
      if(!prev==""){
        redirecionar(prev.substring(13,prev.length-1))
      }
    }
    function nextbutton(){
      if(!next==""){
        redirecionar(next.substring(13,next.length-1))
      }
    }
    function redirect(value){
        var id = value.split("'", 10)[1];
        var title = value.split("'", 10)[3];
        var nativo = value.split("'", 10)[5];
        var ep = value.split("'", 10)[7];
        var getInput = 'https://mega.nz/embed/' + id
        console.log(id)
        console.log(title)
        console.log(nativo)
        console.log(ep)
        console.log(getInput)
        redirecionar(`'${getInput}','${title}','${nativo}','${ep}'`)
        return(title,nativo,ep,getInput)
    }
    function redirecionar(value)
    {
        var id = value.split("'", 10)[1];
        var title = value.split("'", 10)[3];
        var nativo = value.split("'", 10)[5];
        var ep = value.split("'", 10)[7];
        var getInput = 'https://mega.nz/embed/' + id
        localStorage.setItem("video",getInput);
        localStorage.setItem("videotitle",title);
        localStorage.setItem("anime",anim());
        localStorage.setItem("episodio",ep)
        if(!nativo==""){
          localStorage.setItem("nativo",nativo);
        }else{
          localStorage.setItem("nativo","");
        }
        window.location.href = "https://otakustation.cf/watch/player"
    }
    var end = ""
    var badend = 0
    function ended(){
      document.getElementById('eps').innerHTML = end;
      badend=badend+1;
    }

    var epadd = 0;
    var current = "";
    function epinlist() {
      if(current=="" || current=="+"){
        if(document.getElementById(Number(epadd)+0.5)){
          var value = "";
          value=document.getElementById(Number(epadd)+0.5).getAttribute("onclick");
          end = end+`
          <button class="ep" id="ep">
          ${document.getElementById(Number(epadd)+0.5).getElementsByTagName("label")[0].innerHTML}
          </button>
          `
          epadd=Number(epadd)+0.5;
          current="+";
          epinlist("");
        }else{
          if(document.getElementById(Number(epadd)+1)){
            var value = "";
            value=document.getElementById(Number(epadd)+1).getAttribute("onclick");
            end = end+`
            <button class="ep" id="ep">
            ${document.getElementById(Number(epadd)+1).getElementsByTagName("label")[0].innerHTML}
            </button>
            `
            epadd=Number(epadd)+1;
            current="+";
            epinlist("");
          }else{
            if(current=="+"){
              ended();
              current="end";
            }else{
              current="-";
              epinlist("");
            }
          }
        }
      }
      if(current=="-"){
        if(document.getElementById(Number(epadd)-0.5)){
          var value = "";
          value=document.getElementById(Number(epadd)-0.5).getAttribute("onclick");
          end = end+`
          <button class="ep" id="ep">
          ${document.getElementById(Number(epadd)-0.5).getElementsByTagName("label")[0].innerHTML}
          </button>
          `
          epadd=epadd-0.5;
          epinlist("");
        }else{
          if(document.getElementById(Number(epadd)-1)){
            var value = "";
            value=document.getElementById(Number(epadd)-1).getAttribute("onclick");
            end = end+`
            <button class="ep" id="ep">
            ${document.getElementById(Number(epadd)-1).getElementsByTagName("label")[0].innerHTML}
            </button>
            `
            epadd=epadd-1;
            epinlist("");
          }else{
            ended();
            current="end";
          }
        }
      }
    }
    function eppage(div){
       var page = document.getElementById('animepage');
       page.style.display="none";
       episodes = div.innerHTML;
       if(document.getElementById("info18")){
        var s18 = document.createElement("div");
        s18.innerHTML = `
        <div class="s18"><label class="selo18">Selo <strong>+18</strong></label><button class="infob18" id="infob18"></button><div class="info18" id="info18"><label>Esta obra apresenta conteúdo não indicado para menores de 18 anos.</label></div></div><script>const b18 = document.getElementById('infob18');const i18 = document.getElementById('info18');b18.addEventListener('mouseenter', e => {i18.style.left = "0";});b18.addEventListener('mouseleave', e => {i18.style.left = "-1000px";});</script>
        `
        document.body.insertBefore(s18, document.getElementById('title'));
       }
       var epcurrent = episode();
       if(epadd==0){
         epadd=epcurrent;
       }
       epinlist();

       
       if(document.getElementById(Number(epcurrent)-0.5)){
         prev = document.getElementById(Number(epcurrent)-0.5).getAttribute("onclick");
       }else{
        if(document.getElementById(Number(epcurrent)-1)){
         prev = document.getElementById(Number(epcurrent)-1).getAttribute("onclick");
        }else{
         document.getElementById("prev").style.opacity = 0.2;
        }
       }
       if(document.getElementById(Number(epcurrent)+0.5)){
         next = document.getElementById(Number(epcurrent)+0.5).getAttribute("onclick");
       }else{
         if(document.getElementById(Number(epcurrent)+1)){
          next = document.getElementById(Number(epcurrent)+1).getAttribute("onclick");
         }else{
          document.getElementById("next").style.opacity = 0.2;
         }
       }
       badend=badend+1;
    }
    function animn() {
      return "https://otakustation.cf/watch/"+localStorage.getItem("anime")+"/index.html"
    }
    function episode() {  
      return localStorage.getItem("episodio")
    }
    function anim() {  
      return localStorage.getItem("anime")
    }
    function nativof() {  
      return localStorage.getItem("nativo")
    }
    function videoid() {  
      return localStorage.getItem("video")
    }
    function videotitle() {  
      return localStorage.getItem("videotitle")
    }
    if(nativof()==""){
      if(videoid()=="https://mega.nz/embed/"){
      }else{
        document.getElementById('nativo_container__videoelement').style.display = "none";
        document.getElementById('playerb2').style.borderColor = "white";
        document.getElementById('playerb1').style.borderColor = "black";
        if(document.getElementById('videomega')){
          document.getElementById('videomega').style.display = "block";
        }
        if(document.getElementById('nativovideo')){
          document.getElementById('nativovideo').style.display = "none";
        }
        localStorage.setItem("playeratual","mega");
      }
    }
    if(videoid()=="https://mega.nz/embed/" && nativof()==""){
      document.getElementById('videomega').remove()
      document.getElementById('players').remove()
      document.getElementById('setts').remove()
      document.body.write("<label style='color:white;text-align:center;display:block;font-size:20px;z-index:11;position:fixed;'><strong>Este conteúdo ainda não foi adicionado ou houve algum problema. Contate-nos para solucionarmos o problema!</strong></label>")
      if(document.getElementById("load")){
        document.getElementById("load").remove()
        }
        if(document.getElementById("loaderror")){
        document.getElementById("loaderror").remove()
        }
        if(document.getElementById("nativo_container__videoelement")){
        document.getElementById("nativo_container__videoelement").remove()
        }
        if(document.getElementById("eps")){
        document.getElementById("eps").remove()
      }
    }
    var id = videoid()
    var title = videotitle()
    var nid = nativof()
    document.getElementById('title').innerHTML = title
    var nativovideo = nid
    if(nid.substring(0,4)=="http"){
      //document.getElementById('videonativo').src = nid
    }else{
      //document.getElementById('videonativo').src = "https://cdn.glitch.com/"+nid
    }
    document.getElementById('videomega').src = videoid()+"?autoplay=0&fs=1&iv_load_policy=3&showinfo=0&rel=0&cc_load_policy=0&start=0"
    var video = document.getElementsByClassName('logo-container')[0]
    var auded = false;
    var timed = false;
    var checkExist = setInterval(function() {
      if(badend>1){
        if(document.getElementById('animepage')){
          document.getElementById('animepage').remove();
        }
      }
      if(document.getElementById('nativovideo')){
        if(document.getElementById('nativovideo').duration>0){
          if(document.getElementById('load')){
            document.getElementById('load').remove();
          }
          if(document.getElementById('loaderror')){
            document.getElementById('loaderror').remove();
          }
        }
      }else{
        if(nativof()==""){
          if(document.getElementById('load')){
            document.getElementById('load').remove();
          }
          if(document.getElementById('loaderror')){
            document.getElementById('loaderror').remove();
          }
        }
      }
          if(document.getElementById('nativovideo')){
            if(document.getElementById('title').innerHTML == videotitle()){
              if(localStorage.getItem(anim()+"ep"+episode())){
                if(document.getElementById("nativovideo").currentTime>0){
                  if(timed==false){
                    timed=true;
                    document.getElementById("nativovideo").currentTime = localStorage.getItem(anim()+"ep"+episode());
                  }
                }
              }else{
                if(timed==false){
                  timed=true;
                }
              }
            }
            if(document.getElementById("nativovideo").currentTime>5){
              if(document.getElementById('title').innerHTML == videotitle()){
                if(localStorage.getItem(anim()+"ep"+episode())){
                  localStorage.setItem(anim()+"ep"+episode(),document.getElementById("nativovideo").currentTime);
                }else{
                  localStorage.setItem(anim()+"ep"+episode(),document.getElementById("nativovideo").currentTime);
                }
              }
            }
            if(localStorage.getItem("nativovolume")){
              if(localStorage.getItem("nativovolume")==document.getElementById('nativovideo').volume){
              }else{
                if(document.getElementById("nativovideo").currentTime>0){
                  if(auded==false){
                    auded=true;
                    document.getElementById('nativovideo').volume = localStorage.getItem("nativovolume");
                  }
                  localStorage.setItem("nativovolume",document.getElementById('nativovideo').volume);
                }
              }
            }
          }
      if(playeratual=="nativo"){
        if(!nativof()==""){
          if(document.getElementById('nativovideo')){
            if(document.getElementById('nativovideo').hasAttribute('display')==false){
              document.getElementById('nativovideo').style.display="block";
              document.getElementById('nativo_container__videoelement').style.display = "block";
              if(document.getElementById('videomega')){
                document.getElementById('videomega').remove()
              }
              document.getElementById('playerb2').style.borderColor = "black";
              document.getElementById('playerb1').style.borderColor = "white";
            }else{
              if(document.getElementById('nativovideo').style.display=="none"){
                document.getElementById('nativovideo').style.display="block";
                document.getElementById('nativo_container__videoelement').style.display = "block";
                if(document.getElementById('videomega')){
                  document.getElementById('videomega').remove()
                }
                document.getElementById('playerb2').style.borderColor = "black";
                document.getElementById('playerb1').style.borderColor = "white";
              }else{
              }
            }
          }
        }
       }else{
         if(playeratual=="mega"){
           if(videoid()=="https://mega.nz/embed/"){
           }else{
             if(document.getElementById('videomega')){
               if(document.getElementById('videomega').hasAttribute('display')==false){
                document.getElementById('videomega').style.display="block";
                if(document.getElementById('nativovideo')){
                  document.getElementById('nativovideo').pause()
                  document.getElementById('nativovideo').style.display = "none";
                }
                document.getElementById('nativo_container__videoelement').style.display = "none";
                document.getElementById('playerb2').style.borderColor = "white";
                document.getElementById('playerb1').style.borderColor = "black";
              }else{
                if(videoid()=="https://mega.nz/embed/"){
                }else{
                  if(document.getElementById('videomega').style.display=="none"){
                    document.getElementById('videomega').style.display="block";
                    if(document.getElementById('nativovideo')){
                      document.getElementById('nativovideo').pause()
                      document.getElementById('nativovideo').style.display = "none";
                    }
                    document.getElementById('nativo_container__videoelement').style.display = "none";
                    document.getElementById('playerb2').style.borderColor = "white";
                    document.getElementById('playerb1').style.borderColor = "black";
                  }
                }
              }
             }
           }
           
         }
       }
    }, 100); // check every 100ms
