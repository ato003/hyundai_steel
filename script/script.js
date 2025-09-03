$(function () {
  /* 스크롤 아이콘 */
  let scroll_down = 70;
  setInterval(function () {
    scroll_down = scroll_down - 20
    if (scroll_down < 50) { scroll_down = 70 }
    $('.main0 img').animate({ bottom: scroll_down }, 400);
  }, 600);


  /* 로고 */
  $(window).scroll(function(){
    let sc = $(window).scrollTop()
    if( sc >= 900 ){
      $('.logo a img').attr('src', 'images/img_logo.png');
      $('.sound_btn').css({ opacity: 0 })
    }
    if ( sc < 900 ){
      $('.logo a img').attr('src', 'images/img_logo_ft.png');
      $('.sound_btn').css({ opacity: 1 })
    }
  })


  /* 메뉴 아이콘 */
  let toggle = 0;
  $('.top_right .menu_btn').click(function (){
    if(toggle == 0){ 
      toggle = 1
      $('.top_right ul li:nth-child(1)').animate({ rotate: '45deg', top: '15px' });
      $('.top_right ul li:nth-child(2)').animate({ left:-34, opacity: 0 },300);
      $('.top_right ul li:nth-child(3)').animate({ rotate: '-45deg', top: '15px' });
      $('.popmenu').show().animate({ width: '100%' })
      $('.sound_btn').css({ opacity: 0 })
      $('.logo a img').attr('src', 'images/img_logo.png');
      //$('.logo').attr('href')
    }
    else if(toggle == 1){ 
      toggle = 0 
      $('.top_right ul li:nth-child(1)').animate({ rotate: '0deg', top: '6px' });
      $('.top_right ul li:nth-child(2)').animate({ left:0, opacity: 1 },300);
      $('.top_right ul li:nth-child(3)').animate({ rotate: '0deg', top: '24px' });
      $('.popmenu').animate({ width: '0' },function(){
        $('.popmenu').hide()
        $('.sound_btn').css({ opacity: 1 })
        $('.logo a img').attr('src', 'images/img_logo_ft.png');
      })
    }
  });

  let sound = 0;
  $('.sound_btn').click(function (){
    if(sound == 0){ 
      sound = 1
      $('.sound_btn img').attr( 'src', 'images/ico_sound_off.png'  )
    }
    else if(sound == 1){ 
      sound = 0
      $('.sound_btn img').attr( 'src','images/ico_sound_on.png'  )
    }
  });

  /* 오브젝트 이펙트 */
  let object1_4 = -10;
  setInterval(function () {
    object1_4 = object1_4 - 20
    if (object1_4 < -30) { object1_4 = 0 }
    $('.object1_4').animate({ marginTop: object1_4 }, 900);
  }, 900);

  let object1_5 = 70;
  setInterval(function () {
    object1_5 = object1_5 - 30
    if (object1_5 < 40) { object1_5 = 70 }
    $('.object1_5').animate({ marginTop: object1_5 }, 1000);
  }, 1000);

  let object1_6 = 110;
  setInterval(function () {
    object1_6 = object1_6 + 40
    if (object1_6 > 150 ) { object1_6 = 110 }
    $('.object1_6').animate({ marginTop: object1_6 }, 800);
  }, 800);

  /* main_section1 오브젝트 1,2  */
  let ob1 = 0
  $(window).scroll(function(){
    let sc = $(window).scrollTop()
    $('#sc_text').text(sc)
    /////////////////
    if(sc >=400 && sc<916 ){
      ob1 = ob1 +2 
    }
    else if( sc>=916) { 
      ob1 = ob1 - 1
    } 
    $('.object1_1').css({transform:"translateY("+ ob1+"px)" })
    ///////////////////////
    if( 500 <= sc ){
      $('.object1_1').css({opacity:1})
    }
  })

  let ob2 = 0
  $(window).scroll(function(){
    let sc = $(window).scrollTop()
    if(sc >=400 && sc<916 ){
      ob2 = ob2 +2 
    }
    else if( sc>=916) { 
      ob2 = ob2 - 1
    } 
    $('.object1_2').css({transform:"translateY("+ ob2+"px)" })
    ///////////////////////
    if( 500 <= sc ){
      $('.object1_2').css({opacity:1})
    }

    if( 600 < sc ){
      $('.title_slide1 h2').animate({top:0},1000)
      $('.title_slide2 h2').animate({top:0},1000)
    }
  });

  /* main_section2 */
  let ob3 = 0;
  $(window).scroll(function(){
    let sc = $(window).scrollTop()
    if( sc >= $('.section2_wrap').offset().top  && sc < 2500){ 
      $('.section2_wrap').css({'position':'fixed'})
      $('.section2_wrap .bg_white').animate({left:0},1000)
      ob3 = ob3 - 3
      $('.object2_1, .object2_2, .object2_3, .object2_4').css({transform:"translateY(" + ob3 + "px)" })
    }
    if ( sc < 1600 ){
      $('.object2_1, .object2_2, .object2_3, .object2_4').css({transform:"translateY(0px)" })
      $('.section2_wrap').css({'position':'absolute'})
    }
    if ( sc > 2500 ){
      $('.object2_1, .object2_2, .object2_3, .object2_4').css({transform:"translateY(0px)" })
      $('.section2_wrap').css({'position':'absolute'})
    }
  })


  /* main_section3 */
  let num1 = 1
    let sec3_age = 0
  $(window).scroll(function(){
    let sc = $(window).scrollTop()
    
    /* if( sc >= $('.section3_wrap').offset().top ){
      $('.section3_wrap').css({'position':'fixed'}).children('.section3_con1').fadeIn().children('.section3_con2,.section3_con3').hide()
    }*/
    if ( sc < 3700 ){
      $('.section3_wrap').css({'position':'absolute'}).children().hide()
    } 
    if ( sc >= $('.section3_wrap').offset().top /* 3800 */ && sc < 4200 ){
      $('.section3_wrap').css({'position':'fixed'})
      sec3_age = sec3_age + 1
      if( sec3_age == 1 ){
        $('.section3_con1').fadeIn()
        $('.object3_1').animate({marginTop:110,marginLeft:20})
        $('.section3_con1 .title_slide5 h2').animate({top:0},500)
        $('.section3_con1 .title_slide6 h3').animate({top:10},500)
      }
    }else{
      sec3_age = 0;
      $('.section3_con1').stop().fadeOut()
      $('.object3_1').stop().css({marginTop:70,marginLeft:0})
      $('.section3_con1 .title_slide5 h2').stop().css({top:100})
      $('.section3_con1 .title_slide6 h3').stop().css({top:100})
    }
    if ( sc >= 4200 && sc < 4500){
      sec3_age = sec3_age + 1
      if( sec3_age == 1 ){
        $('.section3_con2').fadeIn()/* .siblings('.section3_con1,.section3_con3').fadeOut() */
        $('.section3_con2 .title_slide5 h2').animate({top:0},500)
        $('.section3_con2 .title_slide6 h3').animate({top:10},500)
      }      
    }else{
      sec3_age = 0;
      $('.section3_con2').stop().stop().fadeOut()
      $('.section3_con2 .title_slide5 h2').stop().stop().css({top:100})
      $('.section3_con2 .title_slide6 h3').stop().stop().css({top:100})
    }
    if ( sc >= 4500 && sc < 4800){
      sec3_age = sec3_age + 1
      if( sec3_age == 1 ){
        $('.section3_con3').fadeIn()/* .siblings('.section3_con1,.section3_con2').fadeOut() */
      $('.section3_con3 .title_slide5 h2').animate({top:0},500)
      $('.section3_con3 .title_slide6 h3').animate({top:10},500)
      }
    }else{
      sec3_age = 0;
      $('.section3_con3').stop().fadeOut()
      $('.section3_con3 .title_slide5 h2').stop().css({top:100})
      $('.section3_con3 .title_slide6 h3').stop().css({top:100})
    }
    if ( sc >= 4800 ){
      $('.section3_wrap').css({'position':'absolute'}).children().hide()
    } 
    /* main_section4 */
    if ( sc < 5700 ) {
      $('.round').css({'position':'absolute'})
      $('.round').css({'width':800, 'height':800})
      $('.round_left .left_con').stop().css({top:'450px',opacity:0})
      $('.round_right .right_con').stop().css({top:'400px',opacity:0})
    }
    if ( sc >= 5700 && sc < 7600 ){
      $('.round').css({'position':'fixed'})
      $('.round').css({'width':800, 'height':800})
      $('.round_left .left_con').animate({top:'250px',opacity:1},1000)
      $('.round_right .right_con').animate({top:'200px',opacity:1},1500)
    } 
    if ( sc >= 6000 ){
      $('.round').css({'width':(sc-5000), 'height':(sc-5000)})
      $('.round_light1, .round_light2, .round_light3').css({ opacity:0.5 })
      // $('.round_light2').animate({marginTop:'-200px',marginLeft:'300px' })
      $('.round_light1').stop().animate({marginTop: (-149+(sc-5850)*0.1) ,marginLeft: (sc-13600)*0.1 })
      $('.round_light2').stop().animate({marginTop: (sc-6200)*0.1 ,marginLeft: (sc-5700)*0.1 })
      $('.round_light2').stop().animate({marginTop: (sc-5900)*0.1 ,marginLeft: (sc-5700)*0.1 })
      /* 어떻게 해야할까... 마진도 sc-5800 */ 
    }
    if ( sc >= 7600 ){
      $('.round').stop().css({'position':'absolute'})
      $('.round').stop().css({'width':800, 'height':800})
    }
    // 범위 밖 7300

  });

  /* 섹션3 동그라미 */
  $('.right_wrap ul li:nth-child(1)').click(function(){
    $('.section3_wrap').css({'position':'fixed'}).children('.section3_con1').fadeIn()
    $('.section3_con1').siblings('.section3_con2,.section3_con3').fadeOut()
    $('.section3_con1 .title_slide5 h2').animate({top:0},500)
    $('.section3_con1 .title_slide6 h3').animate({top:10},500)
  })
  $('.right_wrap ul li:nth-child(2)').click(function(){
    $('.section3_wrap').css({'position':'fixed'}).children('.section3_con2').fadeIn()
    $('.section3_con2').siblings('.section3_con1,.section3_con3').fadeOut()
    $('.section3_con2 .title_slide5 h2').animate({top:0},500)
    $('.section3_con2 .title_slide6 h3').animate({top:10},500)
  })
  $('.right_wrap ul li:nth-child(3)').click(function(){
    $('.section3_wrap').css({'position':'fixed'}).children('.section3_con3').fadeIn()
    $('.section3_con3').siblings('.section3_con1,.section3_con2').fadeOut()
    $('.section3_con3 .title_slide5 h2').animate({top:0},500)
    $('.section3_con3 .title_slide6 h3').animate({top:10},500)
  })

  /* main_section5 */
  /* let roop_num = 0;
  setInterval(function(){
    roop_num = roop_num - 300
    $('.card_roop').animate({marginLeft:roop_num},1500)
    if( roop_num <= -2100 ){
      roop_num = 0
      $('.card_roop').css({'margin-left':0})
    }
  },1510) */

  /* main_section5 */
  let roop_num = 0;
  setInterval(function(){
    roop_num = roop_num - 300;
    $('.card_roop').stop().animate({marginLeft: roop_num}, 2000, function(){
      // “애니메이션이 끝난 후에 위치를 0으로 바꿔야 자연스럽다!”
      // 애니메이션이 진행 중일 때 위치를 갑자기 바꾸면 화면이 튀게 됩니다.
      // 위에가 잘못된 부분
      if (roop_num <= -1800) {
        roop_num = 0;
        $('.card_roop').css({'margin-left': '0px'});
      }
    });
}, 2010);

  /* footer */
  let footer_menu = 0;
  $('.footer_wrap>div button').click(function (){
    if(footer_menu == 0){ 
      footer_menu = 1
      $(this).siblings('ul').slideDown();
    }
    else if(footer_menu == 1){ 
      footer_menu = 0 
      $(this).siblings('ul').slideUp();
    }
  });







});