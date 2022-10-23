var Selected = document.getElementById("b1").getElementsByClassName("imageb")[0]
var Mobile = false
  var selected = "b1"

  function banner(n, m) {
      var banner = document.getElementById(n);
      var button = document.getElementById(m);
      var b = banner.getBoundingClientRect();
      if (n == "banner b1"){
          b = 0
      }
      if (n == "banner b2"){
          b = b.width
      }
      if (n == "banner b3"){
          b = b.width*2
      }
      if (n == "banner b4"){
          b = b.width*3
      }
      Selected.src = "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Circle_file.487.png/1200px-Circle_file.487.png"
      button.getElementsByClassName("imageb")[0].src = "https://www.pngall.com/wp-content/uploads/13/Circle.png"
      Selected = button.getElementsByClassName("imageb")[0]
      selected = m;
      document.getElementsByClassName("mounth")[0].scrollTo(b, 0)
  }

  const slider = document.getElementsByClassName('mounth')[0];

  function slid() {
    if (Mobile==false) {
      slider.style = "overflow-x: hidden;"
      var banner1 = document.getElementById("banner b1").getBoundingClientRect();
      var banner2 = document.getElementById("banner b2").getBoundingClientRect();
      var banner3 = document.getElementById("banner b3").getBoundingClientRect();
      var banner4 = document.getElementById("banner b4").getBoundingClientRect();
      var b = slider.getBoundingClientRect();
      if (b.x >= banner1.x - banner1.width/1.01 & b.x < banner1.x + banner1.width & selected != "b1"){
          b = 0
          Selected.src = "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Circle_file.487.png/1200px-Circle_file.487.png"
          document.getElementById("b1").getElementsByClassName("imageb")[0].src = "https://www.pngall.com/wp-content/uploads/13/Circle.png"
          Selected = document.getElementById("b1").getElementsByClassName("imageb")[0]
          selected = "b1"
          slider.scrollTo(b, 0)
      }
      if (b.x >= banner2.x - banner2.width/1.01 & b.x < banner2.x + banner2.width & selected != "b2"){
          b = banner2.width
          Selected.src = "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Circle_file.487.png/1200px-Circle_file.487.png"
          document.getElementById("b2").getElementsByClassName("imageb")[0].src = "https://www.pngall.com/wp-content/uploads/13/Circle.png"
          Selected = document.getElementById("b2").getElementsByClassName("imageb")[0]
          selected = "b2"
          slider.scrollTo(b, 0)
      }
      if (b.x >= banner3.x - banner3.width/1.01 & b.x < banner3.x + banner3.width & selected != "b3"){
          b = banner3.width*2
          Selected.src = "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Circle_file.487.png/1200px-Circle_file.487.png"
          document.getElementById("b3").getElementsByClassName("imageb")[0].src = "https://www.pngall.com/wp-content/uploads/13/Circle.png"
          Selected = document.getElementById("b3").getElementsByClassName("imageb")[0]
          selected = "b3"
          slider.scrollTo(b, 0)
      }
      if (b.x >= banner4.x - banner4.width/1.01 & b.x < banner4.x + banner4.width & selected != "b4"){
          b = banner4.width*3
          Selected.src = "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Circle_file.487.png/1200px-Circle_file.487.png"
          document.getElementById("b4").getElementsByClassName("imageb")[0].src = "https://www.pngall.com/wp-content/uploads/13/Circle.png"
          Selected = document.getElementById("b4").getElementsByClassName("imageb")[0]
          selected = "b4"
          slider.scrollTo(b, 0)
      }
    } else{
      slider.style = "overflow-x: auto;"
      var banner1 = document.getElementById("banner b1").getBoundingClientRect();
      var banner2 = document.getElementById("banner b2").getBoundingClientRect();
      var banner3 = document.getElementById("banner b3").getBoundingClientRect();
      var banner4 = document.getElementById("banner b4").getBoundingClientRect();
      var b = slider.getBoundingClientRect();
      if (b.x >= banner1.x - banner1.width/1.01 & b.x < banner1.x + banner1.width & selected != "b1"){
          b = 0
          Selected.src = "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Circle_file.487.png/1200px-Circle_file.487.png"
          document.getElementById("b1").getElementsByClassName("imageb")[0].src = "https://www.pngall.com/wp-content/uploads/13/Circle.png"
          Selected = document.getElementById("b1").getElementsByClassName("imageb")[0]
          selected = "b1"
          slider.scrollTo(b, 0)
      }
      if (b.x >= banner2.x - banner2.width/1.01 & b.x < banner2.x + banner2.width & selected != "b2"){
          b = banner2.width
          Selected.src = "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Circle_file.487.png/1200px-Circle_file.487.png"
          document.getElementById("b2").getElementsByClassName("imageb")[0].src = "https://www.pngall.com/wp-content/uploads/13/Circle.png"
          Selected = document.getElementById("b2").getElementsByClassName("imageb")[0]
          selected = "b2"
          slider.scrollTo(b, 0)
      }
      if (b.x >= banner3.x - banner3.width/1.01 & b.x < banner3.x + banner3.width & selected != "b3"){
          b = banner3.width*2
          Selected.src = "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Circle_file.487.png/1200px-Circle_file.487.png"
          document.getElementById("b3").getElementsByClassName("imageb")[0].src = "https://www.pngall.com/wp-content/uploads/13/Circle.png"
          Selected = document.getElementById("b3").getElementsByClassName("imageb")[0]
          selected = "b3"
          slider.scrollTo(b, 0)
      }
      if (b.x >= banner4.x - banner4.width/1.01 & b.x < banner4.x + banner4.width & selected != "b4"){
          b = banner4.width*3
          Selected.src = "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Circle_file.487.png/1200px-Circle_file.487.png"
          document.getElementById("b4").getElementsByClassName("imageb")[0].src = "https://www.pngall.com/wp-content/uploads/13/Circle.png"
          Selected = document.getElementById("b4").getElementsByClassName("imageb")[0]
          selected = "b4"
          slider.scrollTo(b, 0)
      }
    }
  }

  let isDown = false;
  let startX;
  let scrollLeft;

  slider.addEventListener('mousedown', (e) => {
    isDown = true;
    slider.classList.add('active');
    startX = e.pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
  });
  slider.addEventListener('mouseleave', () => {
    isDown = false;
    slider.classList.remove('active');
    slid();
  });
  slider.addEventListener('mouseup', () => {
    isDown = false;
    slider.classList.remove('active');
    slid();
  });
  slider.addEventListener('mousemove', (e) => {
    if(!isDown) return;
    e.preventDefault();
    const x = e.pageX - slider.offsetLeft;
    const walk = (x - startX) * 1.5; //scroll-fast
    slider.scrollLeft = scrollLeft - walk;
  });

  var touching = false;
  var scrollTimer = -1;

  window.ontouchstart = function() { 
    touching = true;
  }
  
  window.ontouchend = function() { 
    touching = false;
  }
  
  slider.onscroll = function (e) {
    if (scrollTimer != -1) {
      clearTimeout(scrollTimer);
    }
    scrollTimer = setTimeout("scrollFinished()", 20);
  }

  function scrollFinished() {
    var executed = false;
    return function() {
      if (!executed) {
        if (Mobile == true) {
          if (touching == false) {
            executed = false;
            slid()
          } else {
            executed = false;
            scrollFinished()
          }
        }
      }
    }
  }

  if (!matchMedia('(pointer:fine)').matches) {
    slider.style = "overflow-x: auto;"
    Mobile = true;
  } else {
    Mobile = false;
  }
