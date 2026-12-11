$(document).ready(function () {

  // 1. Thema-wissel (click() + addClass() / removeClass())
  $("#btn-donker").click(function () {
    $("body, #hoofdcontainer")
      .removeClass("w3-white w3-light-grey")
      .addClass("w3-dark-grey");
  });

  $("#btn-licht").click(function () {
    $("body, #hoofdcontainer")
      .removeClass("w3-dark-grey w3-black")
      .addClass("w3-white");
  });

  // 2. Hover-effect op filmkaarten (mouseenter() + mouseleave() + addClass() / removeClass())
  $(".filmkaart").on("mouseenter", function () {
    $(this).addClass("w3-border w3-border-amber w3-pale-yellow");
  }).on("mouseleave", function () {
    $(this).removeClass("w3-border w3-border-amber w3-pale-yellow");
  });

  // 3. Favoriet aanduiden met dubbelklik (dblclick() + css() met meerdere eigenschappen)
  $(".favoriet-doel").dblclick(function () {
    $(this).css({
      "color": "#d4af37",
      "background-color": "#fff8e1",
      "font-size": "1.6em"
    });
  });

  // 4. Actieknop met muisklik (mousedown() + addClass() / css() + bevestigingsbericht)
  $(".btn-reserveer").mousedown(function () {
    $(this)
      .removeClass("w3-indigo")
      .addClass("w3-green")
      .css("font-weight", "bold");

    $(this).siblings(".bevestiging").removeClass("w3-hide");
  });

});