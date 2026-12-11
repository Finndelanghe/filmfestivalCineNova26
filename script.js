$(document).ready(function () {

  // 1. Thema-wissel
  $("#btn-donker").click(function () {
    $("body, #hoofdcontainer").removeClass("w3-white").addClass("w3-dark-grey");
  });

  $("#btn-licht").click(function () {
    $("body, #hoofdcontainer").removeClass("w3-dark-grey").addClass("w3-white");
  });

  // 2. Hover-effect op filmkaarten
  $(".filmkaart").mouseenter(function () {
    $(this).addClass("w3-border w3-border-amber w3-pale-yellow");
  }).mouseleave(function () {
    $(this).removeClass("w3-border w3-border-amber w3-pale-yellow");
  });

  // 3. Favoriet met dubbelklik
  $(".favoriet").dblclick(function () {
    $(this).css({
      "color": "red",
      "background-color": "#fff8e1",
      "font-size": "1.5em"
    });
  });

  // 4. Actieknop met muisklik
  $(".btn-reserveer").mousedown(function () {
    $(this).removeClass("w3-indigo").addClass("w3-green");
    $(this).next(".bevestiging").removeClass("w3-hide");
  });

});