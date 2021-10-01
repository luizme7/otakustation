var news = includeHTML();
function includeHTML() {
 var file = "https://otakustation.cf/json/anime.json";
    xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
      if (this.readyState == 4) {
        if (this.status == 200) {
          var response = this.responseText;
          news = JSON.parse(response).episodes;
          load();
        }
        if (this.status == 404) {alert("Ocorreu um erro de contato com nossa página!");}
      }
    }
    xhttp.open("GET", file, true);
    xhttp.send();
    return;
}

var inner2 = ""
function load() {
  var urlAsString = document.location.href;var url = new URL(urlAsString);var search = url.search;var page = 1;var list = new Object();list.init = 1;list.back = 0;list.next = 0;var that = url;url.entries = {};var start = search[0] == "?" ? 1 : 0;var params = search.substring(start).split("&");params.forEach(function (str) {var array = str.split("=");var prop = array[0];var value = array[1];that.entries[prop] = value;if(prop=="page"){page = value;}});
  var pageloaded = page*12;
  var pageload = pageloaded-11;
  var ploaded = false;
  if(Object.keys(news).length==pageloaded||Object.keys(news).length>pageloaded||Object.keys(news).length<pageloaded){
    if(page>0){
      if(page>1){
        list.back = page-1;
        document.getElementById("back").href = "?page="+list.back;
        document.getElementById("back").style.color = "white";
      }
      if(Object.keys(news).length==pageloaded+Number(1)||Object.keys(news).length>pageloaded+Number(1)){
        list.next = Number(page)+1;
        document.getElementById("next").href = "?page="+list.next;
        document.getElementById("next").style.color = "white";
      }
    }
    ploaded=true;
  }else{
    var soluction = Object.keys(news).length-pageloaded;
    if(pageloaded-soluction>0){
      pageloaded=pageloaded-soluction;
      ploaded=true;
    }
  }
  if(page>0){
    document.getElementById("pagep1").href = "?page="+page;
    document.getElementById("pagep1").getElementsByTagName("label")[0].innerText = page;
  }
  if(Object.keys(news).length-(pageloaded-1)>-1||Object.keys(news).length-(pageloaded-1)==0){
    if(page>1){
      document.getElementById("pagep1").href = "?page="+(Number(page)-1);
      document.getElementById("pagep1").getElementsByTagName("label")[0].innerText = Number(page)-Number(1);
      document.getElementById("pagep2").href = "?page="+page;
      document.getElementById("pagep2").getElementsByTagName("label")[0].innerText = page;
      document.getElementById("pagep2").style.color = "white";
    }
  }
  if(Object.keys(news).length-(pageloaded+Number(1))>-1||Object.keys(news).length-(pageloaded-Number(1))==0){
    if(page==1){
      document.getElementById("pagep1").href = "?page="+page;
      document.getElementById("pagep1").getElementsByTagName("label")[0].innerText = page;
      document.getElementById("pagep1").style.color = "white";
      document.getElementById("pagep2").href = "?page="+(Number(page)+1);
      document.getElementById("pagep2").getElementsByTagName("label")[0].innerText = Number(page)+Number(1);
    }else{
      document.getElementById("pagep2").href = "?page="+page;
      document.getElementById("pagep2").style.color = "white";
      document.getElementById("pagep2").getElementsByTagName("label")[0].innerText = page;
      document.getElementById("pagep3").href = "?page="+(Number(page)+1);
      document.getElementById("pagep3").getElementsByTagName("label")[0].innerText = Number(page)+Number(1);
    }
  }
  if(Object.keys(news).length-(pageloaded+Number(13))>-1||Object.keys(news).length-(pageloaded-Number(13))==0){
    if(page==1){
      document.getElementById("pagep3").href = "?page="+(Number(page)+2);
      document.getElementById("pagep3").getElementsByTagName("label")[0].innerText = Number(page)+Number(2);
    }else{
      document.getElementById("pagep4").href = "?page="+(Number(page)+2);
      document.getElementById("pagep4").getElementsByTagName("label")[0].innerText = Number(page)+Number(2);
    }
  }
  if(Object.keys(news).length-(pageloaded+Number(25))>-1||Object.keys(news).length-(pageloaded-Number(25))==0){
    if(page==1){
      document.getElementById("pagep4").href = "?page="+(Number(page)+3);
      document.getElementById("pagep4").getElementsByTagName("label")[0].innerText = Number(page)+Number(3);
    }
  }
  load2(ploaded,pageload,pageloaded,page);
}
var typed = false;
var load;
function load2(ploaded,pageload,pageloaded,page) {
  if(ploaded==true){
    if(typed==false){
      typed = true;
      load = Number(pageload);
    }
    var r = Object.keys(news).length-load;
    if(load<pageloaded+1 && r>0){
    load=load+1;
    if(r>0){
      var anime = news[r]
      var thumb = anime.thumb
      if(anime.nativo==""){
      }else{
        thumb = `https://fv2-2.failiem.lv/thumb_video_picture.php?i=${anime.nativo}`;
      }
      inner2=inner2+`
      <button class="titulolan" onclick="redirecionar('${anime.mega}','${anime.name} - S${anime.season} Episódio ${anime.ep}','${anime.nativo}','${anime.ep}','${anime.url}')">
      <img class="imagelan" src="${thumb}">
        <div class="time"><span>Lançado em ${checkdata(anime.day,anime.month,anime.year,anime.hour,anime.minute)}</span></div>
        <div class"lanarea" style="position:relative;display:flex;justify-content:center">
            <label class="lanname"><strong>${animename(anime.name)}</strong></label>
            <label class="lanepe">Episódio ${anime.ep}</label>
        </div>
      <div class="overlay">
        <div class="oback"></div>
        <img class="icon" src="https://cdn.glitch.com/529589e3-3f08-41f3-8e65-591b93869532%2Fplay-icon.png?v=1628099240385">
      </div>
    </button>
      `;
      load2(ploaded,pageload,pageloaded,page);
      return;
    }
    }else{
      lan();
      return;
    }
  }else{
    document.location.reload();
    return;
  }
}

function checkdata(day,month,year,hour,minutes){
  var pastmonthdays=30;

  var currentdate = new Date();
  var rday = currentdate.getDate();
  var rmonth = (currentdate.getMonth()+1);
  var ryear = currentdate.getFullYear();
  var rhour = currentdate.getHours();
  var rminutes = currentdate.getMinutes();

  if(day==rday && month==rmonth && year==ryear){
    if(hour==rhour){
      if(rminutes==minutes){
        return `segundos atrás`;
      }else{
        return rminutes-minutes+` minutos atrás`;
      }
    }else{
     if(rhour-hour>0 && (rminutes==minutes || rminutes>minutes)){
      return rhour-hour+` horas atrás`;
     }else{
      if(rhour-hour>1){
       if(rminutes>minutes || rminutes==minutes){
        return rhour-hour+` horas atrás`;
       }else{
        return (rhour-hour)-1+` horas atrás`;
       }
      }else{
        return 60-(minutes-rminutes)+` minutos atrás`;
      }
     }
    }
  }else{
    if(month==rmonth && year==ryear){
      if(rday-day==1&&24-(hour-rhour)<25){
       if(rminutes>minutes || rminutes==minutes){
        return 24-(hour-rhour)+` horas atrás`;
       }else{
        return 24-((hour-rhour)+1)+` horas atrás`;
       }
      }else{
       if(rday-day>0 && (rhour>hour || rhour==hour)){
        if((rminutes>minutes || rminutes==minutes)||(rhour-hour>0)){
         if(rday-day==1){
          return `1 dia atrás`;
         }else{
          return rday-day+` dias atrás`;
         }
        }else{
         if(rday-day==1){
          return `1 dia atrás`;
         }else{
          return (rday-day)-1+` dias atrás`;
         }
        }
       }else{
        if(rday-day==1){
         return `1 dia atrás`;
        }else{
         return (rday-day)-1+` dias atrás`;
        }
       }
      }
    }else{
      if(year==ryear){
        if(rday-day>-1){
          if(rmonth-month>0){
            if(rmonth-month==1){
              return `1 mês atrás`;
            }else{
              return rmonth-month+` meses atrás`;
            }
          }
        }else{
          if(rmonth-month>1){
            if((rmonth-month)-1==1){
              return `1 mês atrás`;
            }else{
              return (rmonth-month)-1+` meses atrás`;
            }
          }else{
            if((rday-day)+pastmonthdays==1&&24-(hour-rhour)<25){
              if(rminutes>minutes || rminutes==minutes){
               return 24-(hour-rhour)+` horas atrás`;
              }else{
               return 24-((hour-rhour)+1)+` horas atrás`;
              }
             }else{
              if((rday-day)+pastmonthdays>0 && (rhour>hour || rhour==hour)){
               if((rminutes>minutes || rminutes==minutes)||(rhour-hour>0)){
                if((rday-day)+pastmonthdays==1){
                 return `1 dia atrás`;
                }else{
                 return (rday-day)+pastmonthdays+` dias atrás`;
                }
               }else{
                if((rday-day)+pastmonthdays==1){
                 return `1 dia atrás`;
                }else{
                 return ((rday-day)+pastmonthdays)-1+` dias atrás`;
                }
               }
              }else{
               if((rday-day)+pastmonthdays==1){
                return `1 dia atrás`;
               }else{
                return ((rday-day)+pastmonthdays)-1+` dias atrás`;
               }
              }
             }
          }
        }
      }else{
        return ryear-year+` anos atrás`;
      }
    }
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

function lan() {
  document.getElementById("neweps").innerHTML= inner2
}
