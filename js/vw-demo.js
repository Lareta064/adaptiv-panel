
/***********скрипты для демонтсрации работы трех вариантов видео-виджета **********/
const widgetToggle = document.querySelectorAll('.widget-toggle-button');
const youtWidget = document.querySelector('#youtube-wrapper');
const posterWidget = document.querySelector('#custom-wrapper');
const gifPoster = posterWidget.querySelector('#custom-1');
const mpPoster = posterWidget.querySelector('#custom-2');
const iframeWidg = document.querySelector('#vw-iframe');

widgetToggle[0].addEventListener('click', function () {
	youtWidget.classList.remove('widget-hide');
	posterWidget.classList.add('widget-hide');
	iframeWidg.classList.add('widget-hide');
});
widgetToggle[1].addEventListener('click', function () {
	youtWidget.classList.add('widget-hide');
	posterWidget.classList.remove('widget-hide');
	gifPoster.classList.remove('widget-hide');
	mpPoster.classList.add('widget-hide');
	iframeWidg.classList.add('widget-hide');
});
widgetToggle[2].addEventListener('click', function () {
	youtWidget.classList.add('widget-hide');
	posterWidget.classList.remove('widget-hide');
	gifPoster.classList.add('widget-hide');
	mpPoster.classList.remove('widget-hide');
	iframeWidg.classList.add('widget-hide');
});
widgetToggle[3].addEventListener('click', function () {
	youtWidget.classList.add('widget-hide');
	posterWidget.classList.add('widget-hide');
	gifPoster.classList.add('widget-hide');
	mpPoster.classList.add('widget-hide');
	iframeWidg.classList.remove('widget-hide');
});