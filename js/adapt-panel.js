document.addEventListener("DOMContentLoaded", function () {
const adaptiveToggles = document.querySelectorAll('[data-demo]');
if (adaptiveToggles.length > 0) {
	const demoWrapper = document.querySelector('#demo-wrapper');

	for (let item of adaptiveToggles) {
		item.addEventListener('click', function () {
			document.querySelector('.adapt-modal').classList.add('active');
			document.querySelector('body').classList.add('noscroll');

		
			for (let i = 0; i < adaptiveToggles.length; i++) {
				adaptiveToggles[i].classList.remove('active');
				item.classList.add('active');
			}
			const itemData = item.getAttribute('data-demo');
			switch (itemData) {
				case 'tablets-v':
					demoWrapper.setAttribute('class', 'demo-tablet');
					break;

				case 'tablets-h':
					demoWrapper.setAttribute('class', 'demo-tablet view-horiz');
					break;

				case 'smartphone-v':
					demoWrapper.setAttribute('class', 'demo-smartphone');
					break;

				case 'smartphone-h':
					demoWrapper.setAttribute('class', 'demo-smartphone view-horiz');
					break;

				default:
					demoWrapper.setAttribute('class', 'demo-computer');

			}

		});
	}
	//- toggle btn
	const adaptPanelBtn = document.querySelector('.adaptive-toggle__btn ');
	const adaptPanel = document.querySelector('.adaptive-toggle');
	adaptPanelBtn.addEventListener('click', function () {
		if (adaptPanel.classList.contains('active')) {
			adaptPanel.classList.remove('active');
		}
		else {
			adaptPanel.classList.add('active');
		}
	});

	document.querySelector('.adapt-modal__close').addEventListener('click',function(){
		document.querySelector('.adapt-modal').classList.remove('active');
		document.querySelector('body').classList.remove('noscroll');
		for (let i = 0; i < adaptiveToggles.length; i++) {
			adaptiveToggles[i].classList.remove('active');
			document.querySelector('body').classList.remove('noscroll');
		}
	});
	
}
});