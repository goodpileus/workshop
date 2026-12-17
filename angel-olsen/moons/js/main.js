let hasDragged = false;

$('.week').each(function() {
  const classes = ['r1', 'r2', 'r3', 'r4', 'r5', 'r6', 'r7'];
  const randomClass = classes[Math.floor(Math.random() * classes.length)];
  $(this).addClass(randomClass);
});

$('.midnight-btn').on('click', function () {
  $('body').toggleClass('midnight');
});

$(document).ready(function() {

  function moveRandomly($element, $container) {
    // Calculate maximum allowed X and Y coordinates to prevent overflow
    var maxLeft = $container.innerWidth() - $element.outerWidth();
    var maxTop = $container.innerHeight() - $element.outerHeight();

    // Generate random coordinates within bounds
    var randomLeft = Math.floor(Math.random() * maxLeft);
    var randomTop = Math.floor(Math.random() * maxTop);

    // Apply new CSS position
    $element.css({
      left: randomLeft + 'px',
      top: randomTop + 'px'
    });
  }

  $('.draggable').each(function() {
    moveRandomly($(this), $('.exaltation-wrap'));
  });

  $( ".draggable" ).hover(
    function() {
      if($(this).hasClass('active')){

      } else {
        $( this ).children('.enhanced').addClass( "hover" );
      }
    }, function() {
      $( this ).children('.enhanced').removeClass( "hover" );
    }
  );

  $('.draggable').on('mouseup', function () {
    $(this).addClass('active');
    $(this).children('.enhanced').addClass('active');
    $(this).children('.enhanced').removeClass('hover');
  });

  $('.enhanced').on('click', function () {
    $('.draggable').removeClass('active');
    $(this).removeClass('active');
    console.log('test');
  });
});

