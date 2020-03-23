jQuery(document).ready(function($) {
  $(".eb-slider").each(function() {
    let adaptiveHeight = $(this).data("adaptive-height"),
    autoplay = $(this).data("autoplay"),
      autoplaySpeed = $(this).data("autplay-speed"),
      dots = $(this).data("dots"),
      infinite = $(this).data("infinite"),
      speed = $(this).data("speed"),
      slidesToShow = $(this).data("show-slides"),
      fade = $(this).data("fade"),
      pauseOnHover = $(this).data("hover-pause");

    $(this).slick({
      adaptiveHeight,
      autoplay,
      autoplaySpeed,
      dots,
      infinite,
      speed,
      slidesToShow,
      fade,
      pauseOnHover
    });
  });
});
