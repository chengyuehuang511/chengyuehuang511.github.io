(function () {
  var videos = document.querySelectorAll('video[data-lazy-video]');
  if (!videos.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      var video = entry.target;
      if (entry.isIntersecting) {
        if (!video.getAttribute('src')) video.src = video.dataset.lazyVideo;
        video.muted = true;
        video.play().catch(function () {});
      } else {
        video.pause();
      }
    });
  }, { threshold: 0.1 });

  videos.forEach(function (video) { observer.observe(video); });
}());
