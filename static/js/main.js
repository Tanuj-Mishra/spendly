// main.js — students will add JavaScript here as features are built

// ------------------------------------------------------------------ //
// Video modal ("See how it works" on the landing page)                //
// ------------------------------------------------------------------ //
// Any link with a data-video-id attribute opens the YouTube video in
// the #video-modal dialog. Closing the dialog (× button, click outside
// the video, or Esc) unloads the video so it stops playing.

(function () {
    const modal = document.getElementById("video-modal");
    if (!modal) return;

    const iframe = modal.querySelector("iframe");
    const closeButton = modal.querySelector(".video-modal-close");

    function openVideo(videoId) {
        iframe.src = "https://www.youtube-nocookie.com/embed/" +
            encodeURIComponent(videoId) + "?autoplay=1&rel=0";
        modal.showModal();
        document.documentElement.classList.add("modal-open");
    }

    function closeVideo() {
        if (modal.open) modal.close();
    }

    // Runs however the dialog closes, including the Esc key
    modal.addEventListener("close", function () {
        iframe.src = "about:blank";
        document.documentElement.classList.remove("modal-open");
    });

    document.querySelectorAll("[data-video-id]").forEach(function (trigger) {
        trigger.addEventListener("click", function (event) {
            event.preventDefault();
            openVideo(trigger.dataset.videoId);
        });
    });

    closeButton.addEventListener("click", closeVideo);

    // A click lands on the <dialog> itself only when it is outside the video
    modal.addEventListener("click", function (event) {
        if (event.target === modal) closeVideo();
    });
})();
