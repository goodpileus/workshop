let hasDragged = false;

$('.week').each(function() {
  const classes = ['r1', 'r3', 'r5', 'r7'];
  const randomClass = classes[Math.floor(Math.random() * classes.length)];
  $(this).addClass(randomClass);
});

$(document).ready(function() {

  $(".draggable").each(function () {
    let rangeX = 100;
    let rangeY = 20;
    // center calc doesn't work for elements that are wider or taller than their container...
    const centerX = ($(this).parent().width() - $(this).width())/2;
    const centerY = ($(this).parent().height() - $(this).height())/2;
    const randomX = centerX - (Math.floor(Math.random() * (rangeX * 2 + 1)) - rangeX);
    const randomY = centerY - (Math.floor(Math.random() * (rangeY * 2 + 1)) - rangeY);
    // const randomX = Math.floor(Math.random() * (rangeX * 2 + 1)) - rangeX;
    // const randomY = Math.floor(Math.random() * (rangeY * 2 + 1)) - rangeY;
    const randomZ = Math.floor(Math.random() * 30);

    // Apply the CSS transform
    $(this).css({
      top: randomY,
      left: randomX,
      "z-index": randomZ,
    });

  });

  // function moveRandomly($element, $container) {
  //   // Calculate maximum allowed X and Y coordinates to prevent overflow
  //   var maxLeft = $container.innerWidth() - $element.outerWidth();
  //   var maxTop = $container.innerHeight() - $element.outerHeight();

  //   // Generate random coordinates within bounds
  //   var randomLeft = Math.floor(Math.random() * maxLeft);
  //   var randomTop = Math.floor(Math.random() * maxTop);

  //   // Apply new CSS position
  //   $element.css({
  //     left: randomLeft + 'px',
  //     top: randomTop + 'px'
  //   });
  // }

  // $('.draggable').each(function() {
  //   moveRandomly($(this), $('.exaltation-wrap'));
  // });


  // const $container = $('.container');
  // const $content = $('.scroller');
  
  // // 1. Clone the items so the content is doubled
  // const $items = $content.children().clone();
  // $content.append($items);

  // // 2. Calculate the height of the original set of items
  // const halfHeight = $content.height() / 2;

  // // 3. Listen to the scroll event and loop seamlessly
  // $container.on('scroll', function() {
  //   const currentScroll = $container.scrollTop();

  //   if (currentScroll >= halfHeight) {
  //     // Scrolling down past the original set: jump back up seamlessly
  //     $container.scrollTop(currentScroll - halfHeight);
  //   } else if (currentScroll <= 10) {
  //     // Scrolling up to the very top: jump down to the cloned set
  //     $container.scrollTop(halfHeight);
  //   }
  // });

  // Start slightly offset so the user can immediately scroll up or down
  // $container.scrollTop(1);

  $('.draggable').on('mouseup', function () {
    if (!hasDragged) {
      $(this).toggleClass('active');
      $(this)
        .children('.enhanced')
        .clone(true)
        .appendTo($('.enhanced-target'));
    }
  });

  $('.enhanced').on('mouseup', function () {
      $(this).remove();
  });
});