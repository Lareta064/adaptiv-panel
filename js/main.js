document.addEventListener("DOMContentLoaded", function(){ 
	     /* =============== modal с атрибутом frame-modal ===============*/ 
    const modalFramesOpen = document.querySelectorAll('[frame-btn]');
    const modalFrames = document.querySelectorAll('[frame-modal]');
	/**по скроллу страницы добавить верхнему меню класс */
	window.addEventListener('scroll', function(){
		if(window.pageYOffset > 10){
			document.querySelector('#top').classList.add('fixed');
		}
		else{document.querySelector('#top').classList.remove('fixed');}
	});

	// MENU
	const menuToggle = document.querySelector('.menu-toggle');
	const mobMenu = document.querySelector('#mobile-menu');
	const overlayBlock = document.querySelector('#overlay');
	const bodyEl = document.body;
	if (menuToggle) {
		menuToggle.addEventListener('click', function () {
			if (this.classList.contains('active')) {
				
				this.classList.remove('active');
				mobMenu.classList.remove('active');
				overlayBlock.classList.remove('active');
				bodyEl.classList.remove('noscroll');

			} else {
				this.classList.add('active');
				mobMenu.classList.add('active');
				overlayBlock.classList.add('active');
				bodyEl.classList.add('noscroll');
			}
		});
		window.addEventListener('resize', function () {
			menuToggle.classList.remove('active');
			overlayBlock.classList.remove('active');
			if(modalFrames.length>0){
				for(let item of modalFrames){
					if(!item.classList.contains('visible')){
						bodyEl.classList.remove('noscroll');
					}
				}
			}
			
			mobMenu.classList.remove('active');
			
		});
		mobMenu.addEventListener('click', function () {
			this.classList.remove('active');
			menuToggle.classList.remove('active');
			overlayBlock.classList.remove('active');
			bodyEl.classList.remove('noscroll');

		});
		overlayBlock.addEventListener('click', function () {
			mobMenu.classList.remove('active');
			menuToggle.classList.remove('active');
			this.classList.remove('active');
			bodyEl.classList.remove('noscroll');

		});
	}

     /* =============== modal с атрибутом frame-modal ===============*/ 
    
	const modalFramesClose = document.querySelectorAll('[frame-close]');

	for(let item of modalFramesOpen){
		item.addEventListener('click', function(e){
		for(let item of  modalFrames){
			item.classList.remove('visible');
			
			bodyEl.classList.remove('noscroll');
			
			
		}
		e.preventDefault();
		const itemAttr = item.getAttribute('frame-btn');

		for(let frame of modalFrames){
			const frameAttr =frame.getAttribute('frame-modal');	
			if(frameAttr == itemAttr){
			frame.classList.add('visible');
			bodyEl.classList.add('noscroll');
			
			}
		}
		});
	}
		/*=============== закрыть модалки с атрибутом frame-modal по клику на крестик===============*/
	for(let item of modalFramesClose){
		item.addEventListener('click', function(e){
		e.preventDefault();
		item.closest('[frame-modal]').classList.remove('visible');
		bodyEl.classList.remove('noscroll');
		
		
		});
	}
		/*=============== закрыть модалки по клику вне ===============*/
	for(let frame of modalFrames){
		frame.addEventListener('click', function(e){
			if(e.target === e.currentTarget){
				this.classList.remove(`visible`)
				bodyEl.classList.remove('noscroll');
			}
		});
	}
	
})