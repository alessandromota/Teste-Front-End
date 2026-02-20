$(document).ready(function () {
  $(document).on("click", ".cta", function () {
    $("#modal").addClass("active");
  });

  $("#close-modal, #modal").on("click", function (e) {
    if (e.target.id === "close-modal" || e.target.id === "modal") {
      $("#modal").removeClass("active");
    }
  });

  if ($("#vitrine-clone").length === 0) {
    let $cloneSection = $("#vitrine-original").clone();
    $cloneSection.attr("id", "vitrine-clone");
    let $tituloClone = $(
      '<h2 class="titulo" style="margin-top: 50px;">Vitrine de produtos da Agrada Digital</h2>',
    );
    $(".mosaico").after($tituloClone, $cloneSection);
  }

  $(".carousel").each(function () {
    const swiperContainer = $(this).find(".swiper")[0];
    const $swiperWrapper = $(this).find(".swiper-wrapper");
    const $slides = $swiperWrapper.find(".swiper-slide");

    const btnNext = $(this).find(".next-btn")[0];
    const btnPrev = $(this).find(".prev-btn")[0];

    if ($slides.length <= 4) {
      $slides.clone().appendTo($swiperWrapper);
    }

    new Swiper(swiperContainer, {
      loop: true,
      spaceBetween: 10,
      observer: true,
      observeParents: true,

      navigation: {
        nextEl: btnNext,
        prevEl: btnPrev,
      },

      breakpoints: {
        0: { slidesPerView: 1.2 },
        600: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
        1315: { slidesPerView: 4 },
      },
    });
  });
});
