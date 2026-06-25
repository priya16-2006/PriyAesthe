(function ($) {
    "use strict";
    
    // Loader hide
    var loader = function () {
        setTimeout(function () {
            if ($('#loader').length > 0) {
                $('#loader').removeClass('show');
            }
        }, 200);
    };
    loader();
    
    // Back to top button scroll interaction
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1200, 'easeInOutExpo');
        return false;
    });

    // Mobile nav hamburger toggle
    $('.mobile-nav-toggle').on('click', function (e) {
        e.stopPropagation();
        $('.mobile-nav-menu').toggleClass('show');
    });

    // Close mobile nav when clicking a link or anywhere outside
    $('.mobile-nav-link').on('click', function () {
        $('.mobile-nav-menu').removeClass('show');
    });
    $(document).on('click', function (e) {
        if (!$(e.target).closest('.mobile-header').length) {
            $('.mobile-nav-menu').removeClass('show');
        }
    });

    // Smooth scroll for nav links (Left fixed nav & Mobile nav)
    $('.nav-sidebar-left .nav-link, .mobile-nav-link, .hero-actions a').on('click', function (event) {
        if (this.hash !== "") {
            event.preventDefault();
            var hash = this.hash;
            var offset = $(window).width() < 992 ? 70 : 0;
            
            $('html, body').animate({
                scrollTop: $(hash).offset().top - offset
            }, 1200, 'easeInOutExpo');
        }
    });

    // ScrollSpy: auto-detect current section on scroll
    $(window).on('scroll', function () {
        var scrollPos = $(document).scrollTop();
        var windowHeight = $(window).height();
        var docHeight = $(document).height();
        var offset = $(window).width() < 992 ? 80 : 150;

        // Special case: if scrolled near the bottom, select the last item (Contact)
        if (scrollPos + windowHeight >= docHeight - 50) {
            $('.nav-sidebar-left .nav-link').removeClass('active');
            $('#link-contact').addClass('active');
            $('.mobile-nav-link').removeClass('active');
            $('.mobile-nav-menu a[href="#contact"]').addClass('active');
            return;
        }

        $('.section-block').each(function () {
            var id = $(this).attr('id');
            var currLink = $('#link-' + id);
            var refElement = $(this);
            var top = refElement.offset().top - offset;
            var bottom = top + refElement.outerHeight();
            
            if (scrollPos >= top && scrollPos < bottom) {
                $('.nav-sidebar-left .nav-link').removeClass('active');
                currLink.addClass('active');
                
                // sync mobile link active state
                $('.mobile-nav-link').removeClass('active');
                $('.mobile-nav-menu a[href="#' + id + '"]').addClass('active');
            }
        });
    });

    // Typed.js initialization for Hero Text
    if ($('.hero-typed-text').length == 1) {
        var typed_strings = $('.typed-source').text();
        var typed = new Typed('.hero-typed-text', {
            strings: typed_strings.split(', '),
            typeSpeed: 70,
            backSpeed: 30,
            smartBackspace: true,
            loop: true
        });
    }

    // Journey Section interactive tab selector
    $('.journey-tab-btn').on('click', function() {
        var targetPanel = $(this).data('target');
        
        // Deactivate other buttons and activate the current one
        $('.journey-tab-btn').removeClass('active');
        $(this).addClass('active');
        
        // Deactivate other panels and activate current one with animation
        $('.journey-panel').removeClass('active');
        $('#' + targetPanel).addClass('active');
    });

    // Projects sticky section scroll transition (Desktop only)
    $(window).on('scroll', function() {
        if ($(window).width() >= 992) {
            var stickySection = $('.projects-sticky-section');
            if (stickySection.length > 0) {
                var scrollTop = $(window).scrollTop();
                var sectionTop = stickySection.offset().top;
                var sectionHeight = stickySection.outerHeight();
                var viewportHeight = $(window).height();
                
                // Calculate progress of scroll through the 160vh container
                var scrollRange = sectionHeight - viewportHeight;
                var relativeScroll = scrollTop - sectionTop;
                
                if (relativeScroll >= 0 && relativeScroll <= scrollRange) {
                    var progress = relativeScroll / scrollRange;
                    var activeIndex = progress < 0.5 ? 0 : 1;
                    
                    var slides = $('.project-scroll-slide');
                    if (!$(slides[activeIndex]).hasClass('active')) {
                        slides.removeClass('active');
                        $(slides[activeIndex]).addClass('active');
                    }
                } else if (relativeScroll < 0) {
                    // Before section, show first project slide
                    var slides = $('.project-scroll-slide');
                    if (!$(slides[0]).hasClass('active')) {
                        slides.removeClass('active');
                        $(slides[0]).addClass('active');
                    }
                } else if (relativeScroll > scrollRange) {
                    // After section, show second project slide
                    var slides = $('.project-scroll-slide');
                    if (!$(slides[1]).hasClass('active')) {
                        slides.removeClass('active');
                        $(slides[1]).addClass('active');
                    }
                }
            }
        }
    });

})(jQuery);
