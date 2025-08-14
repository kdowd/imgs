var hamburgerElement = document.querySelector( '.hamburger');

hamburgerElement.addEventListener('click', onHamburgerClicked);


function onHamburgerClicked(){
    var menuElement = document.querySelector( '.offscreen-menu');

    menuElement.classList.toggle('show-menu');
    // sweet
}
