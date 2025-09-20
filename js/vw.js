document.addEventListener('DOMContentLoaded', () => {

	const vwWrapper = document.querySelector('#video-widget');
	const youtubeWrapper = document.querySelector('#youtube-wrapper');
	const customWrapper = document.querySelector('#custom-wrapper');
	const iframeWidget = document.querySelector('#vw-iframe');
	// Attach logic to YT videos
	for (let yVideo of youtubeWrapper.children) {
		yVideoHandler(yVideo);
	}

	// Attach logic to Custom videos
	for (let cVideo of customWrapper.children) {
		cVideoHandler(cVideo);
	}

	function yVideoHandler(yVideo) {

		function yVideoCloseHandler(e, yVideo) {
			console.log('CLICKED YV CLOSE BTN!');
			console.log(yVideo);

			e.preventDefault();
			if (!(yVideo instanceof HTMLElement)) return;
			yVideo.classList.add('widget-hide');
			
		}

		const closeBtn = yVideo.querySelector('.video-widget__close');
		const videoLink = yVideo.querySelector('a[href^="https://www.youtube.com"]');

		if (closeBtn && videoLink) {
			closeBtn.addEventListener('click', (e) => yVideoCloseHandler(e, yVideo))
			console.log('LISTENER ATTACHED TO YT VIDEO!');
		}
	}

	function cVideoHandler(cVideo) {
		const closeBtn = cVideo.querySelector('.video-widget__close');
		const video = cVideo.querySelector('video');

		if (closeBtn && video) {
			closeBtn.addEventListener('click',
				(e) => cVideoCloseHandler({ event: e, wrapper: cVideo, video }));

			video.addEventListener('click',
				(e) => cVideoClickHandler({ event: e, wrapper: cVideo, video }));

			console.log('LISTENERS ATTACHED TO CUSTOM VIDEO!');
		}

		function cVideoCloseHandler(argumentObj) {
			console.log('CUSTOM VIDEO BTN HANDLER FIRED!');

			// Destructure argument
			const { event, wrapper, video } = argumentObj;

			// Argument Guard clause
			if (
				!event
				|| !wrapper
				|| !video
				|| !event instanceof PointerEvent
				|| !(wrapper instanceof HTMLElement)
				|| !(video instanceof HTMLVideoElement)
			) return;

			// Stop default behaviour
			event.preventDefault();

			// If container minimized -> close video entirely
			if (!wrapper.classList.contains('vw--open'))
				cVideoClose();
			// If container maximized and video has poster
			else if (video.getAttribute('poster'))
				cVideoCollapsePoster()
			// If container maximized and video has preview
			else
				cVideoCollapsePreview();

			function cVideoCollapsePoster() {
				console.log('CUSTOM VIDEO - COLLAPSE WITH POSTER FIRED!');
				wrapper.classList.remove('vw--open');
				video.muted = true;
				video.controls = false;
				video.pause();
				video.load();
				video.currentTime = 0;
			};

			function cVideoCollapsePreview() {
				console.log('CUSTOM VIDEO - COLLAPSE WITH PREVIEW FIRED!');
				wrapper.classList.remove('vw--open');
				video.muted = true;
				video.controls = false;
				video.loop = true;

				const previewSrc = video.getAttribute('data-preview');

				if (!previewSrc) return;

				video.src = previewSrc;
			}

			function cVideoClose() {
				console.log('CUSTOM VIDEO CLOSE FIRED!');
				video.pause();
				wrapper.classList.add('widget-hide');
				console.log('109');
			};
		}

		function cVideoClickHandler(argumentObj) {
			console.log('CUSTOM VIDEO CLICKED!');

			const { event, wrapper, video } = argumentObj;
			console.log(event, wrapper, video)
			// Argument Guard clause
			if (
				!event
				|| !wrapper
				|| !video
				|| !event instanceof PointerEvent
				|| !(wrapper instanceof HTMLElement)
				|| !(video instanceof HTMLVideoElement)
			) return;

			// Stop default behaviour
			event.preventDefault();

			// If container minimized
			if (!wrapper.classList.contains('vw--open'))
				cVideoClickMinimized();

			// If container maximized
			else
				cVideoClickMaximized();

			function cVideoClickMaximized() {
				console.log('CLICKED MAXIMIZED VIDEO!');
				// If paused
				if (video.paused)
					cVideoClickMaxPaused();

				// If playing
				else
					cVideoClickMaxPlaying();

				function cVideoClickMaxPaused() {
					console.log('CLICKED MAXIMIZED PAUSED!');
					video.play();
					video.muted = false;
				};

				function cVideoClickMaxPlaying() {
					console.log('CLICKED MAXIMIZED PLAYING!');
					video.pause();
					video.muted = true;
				};
			};

			function cVideoClickMinimized() {
				console.log('CLICKED MINIMIZED VIDEO!');
				wrapper.classList.add('vw--open');
				// If with poster
				if (video.getAttribute('poster'))
					cVideoClickMinPoster();

				// If with preview
				else
					cVideoClickMinPreview();


				function cVideoClickMinPoster() {
					console.log('CLICKED MINIMIZED VIDEO WITH POSTER!');
					video.controls = true;
					video.muted = false;
					video.play();
				};

				function cVideoClickMinPreview() {
					console.log('CLICKED MINIMIZED VIDEO WITH POSTER!');

					video.controls = true;
					video.muted = false;
					video.loop = false;

					const fullSrc = video.getAttribute('data-src');
					if (!fullSrc) return;
					video.src = fullSrc;
				};

			};
		}
	}


	const iframeWidgetImg = iframeWidget.querySelector('.vw-iframe__image');
	const iframeWidgetFrame = iframeWidget.querySelector('iframe');
	const iframeWidgetClose = iframeWidget.querySelector('.video-widget__close');
	function controlPlayer(player_iframe, command) {
		// Посылает комманду встроенному плееру 
		// В аргумент `command` передается строка, например `playVideo` или `pauseVideo`
		// Доступные комманды https://developers.google.com/youtube/iframe_api_reference#Playback_controls
		player_iframe.contentWindow.postMessage(JSON.stringify({ event: 'command', func: command }), 'https://www.youtube.com')
	}

	iframeWidgetImg.addEventListener('click', function () {
		iframeWidget.classList.add('vw--open');
		
	});
	iframeWidgetClose.addEventListener('click', function () {
		if (iframeWidget.classList.contains('vw--open')) {
			iframeWidget.classList.remove('vw--open');			
			controlPlayer(iframeWidgetFrame, 'pauseVideo');
		} else {
			iframeWidget.remove();
		}

	});


	/***********скрипты для демонтсрации работы трех вариантов видео-виджета **********/
	const widgetToggle = document.querySelectorAll('.widget-toggle-button');
	const youtWidget = document.querySelector('#youtube-wrapper');
	const posterWidget = document.querySelector('#custom-wrapper');
	const gifPoster = posterWidget.querySelector('#custom-1');
	const mpPoster = posterWidget.querySelector('#custom-2');

	widgetToggle[0].addEventListener('click', function () {
		youtWidget.classList.remove('widget-hide');
		posterWidget.classList.add('widget-hide');
		iframeWidget.classList.add('widget-hide');
	});
	widgetToggle[1].addEventListener('click', function () {
		youtWidget.classList.add('widget-hide');
		posterWidget.classList.remove('widget-hide');
		gifPoster.classList.remove('widget-hide');
		mpPoster.classList.add('widget-hide');
		iframeWidget.classList.add('widget-hide');
	});
	widgetToggle[2].addEventListener('click', function () {
		youtWidget.classList.add('widget-hide');
		posterWidget.classList.remove('widget-hide');
		gifPoster.classList.add('widget-hide');
		mpPoster.classList.remove('widget-hide');
		iframeWidget.classList.add('widget-hide');
	});
	widgetToggle[3].addEventListener('click', function () {
		youtWidget.classList.add('widget-hide');
		posterWidget.classList.add('widget-hide');
		gifPoster.classList.add('widget-hide');
		mpPoster.classList.add('widget-hide');
		iframeWidget.classList.remove('widget-hide');
	});
});