// ==UserScript==
// @name         Eklas survey filler
// @namespace    https://github.com/lkro13
// @version      1.2
// @description  Automatically fill out survey! Only tested with course evaluation
// @author       lkro13
// @match        https://eklas.msu.edu.my/app/mycampus/survey/keyin_run_survey_be_STUDENT.php*
// @match        https://eklas.msu.edu.my/app/mycampus/survey/list_survey_student.php
// @icon         https://eklas.msu.edu.my/favicon.ico
// @grant        none
// @updateURL    https://raw.githubusercontent.com/lkro13/msu_eklas_fix/refs/heads/main/survey.js
// @downloadURL  https://raw.githubusercontent.com/lkro13/msu_eklas_fix/refs/heads/main/survey.js
// ==/UserScript==

(function () {
  "use strict";

  var s = document.createElement("script");

  function createButton() {
    var base = document.createElement("div");
    var text = document.createElement("p");

    text.innerText = "Fill form";

    base.appendChild(text);
    base.style.position = "fixed";
    base.style.top = "5px";
    base.style.left = "5px";
    base.style.backgroundColor = "#000";
    base.style.padding = "0px 16px";
    base.style.opacity = "0.4";
    base.style.color = "#fff";
    base.style.width = "90px !important";

    base.onclick = new Function("event", "autofillform()");

    document.body.appendChild(base);

    var base = document.createElement("div");
    var text = document.createElement("p");

    text.innerText = "Fill & submit";

    base.appendChild(text);
    base.style.position = "fixed";
    base.style.top = "5px";
    base.style.left = "90px";
    base.style.backgroundColor = "#000";
    base.style.padding = "0px 16px";
    base.style.opacity = "0.4";
    base.style.color = "#fff";
    base.style.width = "90px !important";

    base.onclick = new Function("event", "autofillform(true)");

    document.body.appendChild(base);

    s.textContent=`
  function autofillform(sub = false) {
    var lists = document.getElementsByTagName("select");

    for (var i = 0; i < lists.length; i++) {
      lists[i].value = lists[i].children[1].value;
    }
    var inputs = document.getElementsByTagName("input");

    for (var i = 0; i < inputs.length; i++) {
      if (inputs[i].type == "radio") {
        console.log(inputs[i]);
        if (inputs[i].value == "7" || inputs[i].value == "1") {
          inputs[i].click();
        }
      } else if (inputs[i].type == "button") {
        if (inputs[i].value == "Submit") {
          if (sub) inputs[i].click();
        }
      }
    }
  }

    var auto = localStorage.getItem("automated")
    if(auto == "true"){
      setTimeout(autofillform(true),1000);
    }
    `
  }

  function createButtonCE() {
    var base = document.createElement("div");
    var text = document.createElement("p");

    text.innerText = "Fill all CE";

    base.appendChild(text);
    base.style.position = "fixed";
    base.style.top = "5px";
    base.style.right = "5px";
    base.style.backgroundColor = "#000";
    base.style.padding = "0px 16px";
    base.style.opacity = "0.8";
    base.style.color = "#fff";
    base.style.width = "90px !important";
    base.style.zIndex="999";

    base.onclick = new Function("event", "openAll()");

    document.body.appendChild(base);

    s.textContent=`
  function openAll() {
    var ce = course_evaluation.getElementsByTagName('img')
    var con = confirm("This will open multiple popup, allow it first before running. Select cancel to request permission, ok to procceed")

    if(con){
    localStorage.setItem("automated","true")
    for(var i = 0; i < ce.length; i++){
      ce[i].click()
    }
    setInterval(() => {
      var ce = course_evaluation.getElementsByTagName('img')
      if(ce.length == 0){
		    localStorage.removeItem("automated")
      }
	  }, 1000);
  }else{
    allowPopup()
  }
  }

  function allowPopup(){
    alert("this will open 3 blank pages, your browser will ask you for permission. Allow the popup and close the tabs")
    for(var i = 0; i < 3; i++){
      window.open("",i);
    }
  }

  var injectCounter = 0

  function open_win(url,a,b,c,d,e,f,g,h,i,j,k,l,m){
    injectCounter++;
    window.open(url,injectCounter)
  }
    `
  }


  if(window.location.href.indexOf("list_survey_student.php")>-1){
    createButtonCE();
  }else{
    createButton();

  }
  (document.head || document.documentElement).appendChild(s);
})();
