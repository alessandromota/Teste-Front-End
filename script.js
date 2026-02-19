$(document).ready(function () {

  $(document).on("click", ".cta", function () {
    $("#modal").addClass("active");
  });

  $("#close-modal, #modal").on("click", function (e) {
    if (e.target.id === "close-modal" || e.target.id === "modal") {
      $("#modal").removeClass("active");
    }
  });

  let $cloneSection = $("#vitrine-original").clone();

  $cloneSection.attr("id", "vitrine-clone");

  $cloneSection.find(".arrow.right").attr("id", "next-clone");
  $cloneSection.find(".arrow.left").attr("id", "prev-clone");

  $cloneSection.find(".carousel-track").attr("id", "carousel-track-clone");

  let $tituloClone = $(
    '<h2 class="titulo" style="margin-top: 50px;">Vitrine de produtos da Agrada Digital</h2>',
  );

  $(".mosaico").after($tituloClone, $cloneSection);

  function setupCarousel($track, $nextBtn, $prevBtn) {
    if ($track.length === 0) return;

    $prevBtn.on("click", function () {
      $track.append($track.children().first());
    });

    $nextBtn.on("click", function () {
      $track.prepend($track.children().last());
    });
  }

  setupCarousel($("#carousel-track"), $("#next"), $("#prev"));

  setupCarousel($("#carousel-track-clone"), $("#next-clone"), $("#prev-clone"));
});
