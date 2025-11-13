$('header .owl-carousel').owlCarousel({
    loop:true,
    margin:10,
    nav:false,
    dots:false,
    items:1,
    autoplay:true,
    animateIn: 'animate__fadeIn',
    animateOut: 'animate__fadeOut',
})

$('a[href^="#"]').on('click',function (e) {
  var container = this.hash,
      $container = $(container);

  $('html, body').stop().animate({
    'scrollTop': $container.offset().top-70
  }, 900, 'swing', function () {
    window.location.hash = container;
  });
});

 document.addEventListener(
                "DOMContentLoaded", () => {
                    new Mmenu( "#menu", {
                       "offCanvas": {
                          "position": "left"
                       },
                       "theme": "white-contrast",
                       "navbars": [
                          {
                             "position": "bottom",
                             "content": [
                                "<a class='fa fa-envelope' href='#/'></a>",
                                "<a class='fa fa-twitter' href='#/'></a>",
                                "<a class='fa fa-facebook' href='#/'></a>"
                             ]
                          }
                       ]
                    });
                }
            );


jQuery(function($) {
  
  // Function which adds the 'animated' class to any '.animatable' in view
  var doAnimations = function() {
    
    // Calc current offset and get all animatables
    var offset = $(window).scrollTop() + $(window).height(),
        $animatables = $('.animatable');
    
    // Unbind scroll handler if we have no animatables
    if ($animatables.length == 0) {
      $(window).off('scroll', doAnimations);
    }
    
    // Check all animatables and animate them if necessary
		$animatables.each(function(i) {
       var $animatable = $(this);
			if (($animatable.offset().top + $animatable.height() - 20) < offset) {
        $animatable.removeClass('animatable').addClass('animated');
			}
    });

	};
  
  // Hook doAnimations on scroll, and trigger a scroll
	$(window).on('scroll', doAnimations);
  $(window).trigger('scroll');

});

$('.client-section .owl-carousel').owlCarousel({
    loop:true,
    margin:40,
    nav:false,
    dots:false,
    autoplay:true,
    responsive:{
        0:{
            items:1,
        },
        600:{
            items:2,
        },
        1000:{
            items:2,
        }
    }
})



