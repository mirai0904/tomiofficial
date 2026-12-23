$(function () {
	"use strict";
	var obj = {
		init: function () {
			this.onPageLoad();
			this.smoothScroll();
			this.Gnavi();
			this.toTop();
		},
		
		onPageLoad: function(){
			$(document).ready(function(){
				$("#wrapper").delay(1000).animate({
					opacity:1
				},1500);	
			});			
		},

		smoothScroll: function () {
			$('a[href^="#"]').click(function () {
				if ($($(this).attr('href')).length) {
					var p = $($(this).attr('href')).offset();
					if ($(window).width() > 640) {
						$('html,body').animate({
							scrollTop: p.top - 82
						}, 600);
					} else {
						$('html,body').animate({
							scrollTop: p.top - 63
						}, 600);
					}
				}
				return false;
			});
			$(window).load(function () {
				var hash1 = location.hash;
				var $root = $('html, body');
				if (hash1 !== "") {
					var top01 = $(hash1).offset().top;
					if ($(window).width() > 640) {
						$root.animate({
							scrollTop: top01 - 82
						}, 600);
					} else {
						$root.animate({
							scrollTop: top01 - 63
						}, 600);
					}
				}
			});

		},
		
		toTop : function(){
			$("#totop").hide();
			$(window).scroll(function () {
				if ($(this).scrollTop() > 100) {
					$('#totop').fadeIn();
				} else {
					$('#totop').fadeOut();
				}
			});
		},

		Gnavi: function () {
			$('.menu-icon').click(function () {
				$('#gnavi').addClass('fixed');
			});
			
			$('.close-btn').click(function () {
				$('#gnavi').removeClass('fixed');
				$('.submenu').removeAttr('style');
			});
			$('.over > p').click(function () {
				$(this).toggleClass('open');
				$(this).siblings('.submenu').stop().slideToggle();
			});
			$(window).bind("load resize scroll", function() {
				var hHead = $('#header').outerHeight();
				if ($(this).scrollTop() > hHead) {
					$('.h-head').addClass('htop');
					if($(this).scrollTop() > 200) {
						$('.h-head').addClass('fixed');
					} else {
						$('.h-head').removeClass('fixed');
					}
				} else {
					$('.h-head').removeClass('htop');
				}
				var hMain = $('#mainvisual').outerHeight(),
					hTop = $('#top').outerHeight();
				if ($(window).width() > 640) {
					$('#top').css({'top': hMain, 'opacity': 1});
					$('#mainvisual').css('margin-bottom', hTop);
				} else {
					$('#top').removeAttr('style');
					$('#mainvisual').removeAttr('style');
				}
			});
		},
		

	};

	obj.init();

});
