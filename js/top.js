$(function(){
	"use strict";
	var obj = {
		init : function(){
			this.sliderMain();
			this.scrollBGbox09();
		},
		
		sliderMain : function() {
			$('.main-slide').slick({
				  infinite: true,
				  speed: 1000,
				  fade: true,
				  cssEase: 'linear',
				  autoplay: true,
				  autoplaySpeed: 5000,
				  arrows: false,
				  dots: false
				});
			$('#tiny').load("tiny/news.php");
		},
		
		scrollBGbox09: function(){
				var x = 0;
				setInterval(function(){
					x-=1;
					$('.b09-bg').css({'background-position': x +'px'+' 0'});
				}, 50);
					
		},
		
	};
	
	obj.init();
	
});