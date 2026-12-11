$(document).ready(function () {


  $("#btn-donker").click(function () {
    $("body, #hoofdcontainer").removeClass("w3-white").addClass("w3-dark-grey");
  });

  $("#btn-licht").click(function () {
    $("body, #hoofdcontainer").removeClass("w3-dark-grey").addClass("w3-white");
  });

  
  $(".filmkaart").mouseenter(function () {
    $(this).addClass("w3-border w3-border-amber w3-pale-yellow");
  }).mouseleave(function () {
    $(this).removeClass("w3-border w3-border-amber w3-pale-yellow");
  });

 
  $(".favoriet").dblclick(function () {
    $(this).css({
      "color": "red",
      "background-color": "#fff8e1",
      "font-size": "1.5em"
    });
  });

  /
  $(".btn-reserveer").mousedown(function () {
    $(this).removeClass("w3-indigo").addClass("w3-green");
    $(this).next(".bevestiging").removeClass("w3-hide");
  });

});