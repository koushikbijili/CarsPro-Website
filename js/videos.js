const popup = document.getElementById("videoPopup");
const player = document.getElementById("youtubePlayer");
const closeBtn = document.querySelector(".close-video");

function playVideo(videoUrl) {

    player.src = videoUrl + "&autoplay=1";

    popup.style.display = "flex";
}

function closeVideo() {

    player.src = "";

    popup.style.display = "none";
}

closeBtn.onclick = closeVideo;

popup.onclick = function(e) {

    if(e.target === popup) {
        closeVideo();
    }

};