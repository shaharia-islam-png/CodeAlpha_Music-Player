// script.js

// সব HTML এলিমেন্টকে ধরে নেওয়া হলো
const playBtn = document.getElementById('play-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const audioPlayer = document.getElementById('audio-player');
const artistImage = document.getElementById('artist-image');
const artistName = document.getElementById('artist-name');
const songTitle = document.getElementById('song-title');
const progressBar = document.querySelector('.progress-bar');
const currentTimeEl = document.getElementById('current-time');
const totalTimeEl = document.getElementById('total-time');
const progressContainer = document.querySelector('.progress-container');

const songs = [
    {
        title: 'Adat (Unplugged Version)',
        artist: 'Atif Aslam',
        src: './song/song1.mp3', // আপনার গানের ফাইলের নাম
        cover: './image/ar1.jpg' // আপনার ছবির ফাইলের নাম
    },
    {
        title: 'Shudhu Tomake',
        artist: 'Franklin (Official Audio)',
        src: './song/song2.mp3',
        cover: './image/ar2.png'
    },
    {
        title: 'Sanam Re',
        artist: 'Arijit Singh',
        src: './song/song3.mp3',
        cover: './image/ar3.png'
    },
    {
        title: 'Labon Ko',
        artist: 'KK (Official Audio)',
        src: './song/song4.mp3',
        cover: './image/ar4.png'
    },
    {
        title: 'Mitthe',
        artist: 'Tanveer Evan',
        src: './song/song5.mp3',
        cover: './image/ar5.png'
    },
    {
        title: 'Baarish Mein Phir',
        artist: 'Saahel',
        src: './song/song6.mp3',
        cover: './image/ar6.png'
    },
    {
        title: 'Luz Roja',
        artist: 'bxkq',
        src: './song/song7.mp3',
        cover: './image/ar7.png'
    },
    {
        title: 'Shunno',
        artist: 'Tanveer Evan',
        src: './song/song8.mp3',
        cover: './image/ar8.png'
    },
    {
        title: 'Ehsaas',
        artist: 'Faheem Abdullah',
        src: './song/song9.mp3',
        cover: './image/ar9.png'
    },
    {
        title: 'Khola Janala',
        artist: 'Tahsin Ahmed',
        src: './song/song10.mp3',
        cover: './image/ar10.png'
    },
    {
        title: 'Na Paoya Purnota',
        artist: 'Shamiul Shezan',
        src: './song/song11.mp3',
        cover: './image/ar11.png'
    },
    {
        title: 'KAMIN',
        artist: 'EMIN feat.JONY',
        src: './song/song12.mp3',
        cover: './image/ar12.png'
    },
    {
        title: 'Arz Kiya Hai (Coke Studio)',
        artist: 'Anuv Jain',
        src: './song/song13.mp3',
        cover: './image/ar13.png'
    },
    {
        title: 'Sitare (Ikkis)',
         artist: 'Arijit Singh',
        src: './song/song14.mp3',
        cover: './image/ar3.png'
    },
    {
        title: 'Pal Pal-Afusic',
        artist: 'Afusic',
        src: './song/song15.mp3',
        cover: './image/ar14.png'
    },
    {
        title: 'Jana Samjho Na',
        artist: 'Aditya R, Tulsi Kumar',
        src: './song/song16.mp3',
        cover: './image/ar15.png'
    },
    {
        title: 'Tomar Obhisare',
        artist: 'Arifur rahman jony',
        src: './song/song17.mp3',
        cover: './image/ar16.png'
    },
    {
        title: 'Chahun Main Ya Naa',
        artist: 'Arijit Singh,Palak Muchhal',
        src: './song/song19.mp3',
        cover: './image/ar18.png'
    },
    {
        title: 'JHOL (coke studio)',
        artist: 'Maanu x Annural Khalid',
        src: './song/song20.mp3',
        cover: './image/ar19.png'
    }
];

let songIndex = 0;

loadSong(songs[songIndex]);


function loadSong(song) {
    artistName.innerText = song.artist;
    songTitle.innerText = song.title;
    audioPlayer.src = song.src;
    artistImage.src = song.cover;
    artistImage.classList.remove('playing');
}


function playSong() {
    audioPlayer.play();
    playBtn.innerHTML = '<i class="fas fa-pause"></i>'; 
    

    artistImage.classList.remove('paused');
    artistImage.classList.add('playing');
         artistImage.classList.add('playing');
}


function pauseSong() {
    audioPlayer.pause();
    playBtn.innerHTML = '<i class="fas fa-play"></i>'; 
    artistImage.classList.add('paused');
        artistImage.classList.remove('playing');
}

function prevSong() {
    songIndex--;
    if (songIndex < 0) {
        songIndex = songs.length - 1; 
    }
    loadSong(songs[songIndex]);
    playSong();
}

function nextSong() {
    songIndex++;
    if (songIndex > songs.length - 1) {
        songIndex = 0; 
    }
    loadSong(songs[songIndex]);
    playSong();
}
function updateProgress(e) {
    const { duration, currentTime } = e.srcElement;
    const progressPercent = (currentTime / duration) * 100;
    progressBar.style.width = `${progressPercent}%`;
    
    const currentMinutes = Math.floor(currentTime / 60);
    let currentSeconds = Math.floor(currentTime % 60);
    currentSeconds = currentSeconds < 10 ? '0' + currentSeconds : currentSeconds;

    const durationMinutes = Math.floor(duration / 60) || '0';
    let durationSeconds = Math.floor(duration % 60) || '00';
    durationSeconds = durationSeconds < 10 ? '0' + durationSeconds : durationSeconds;

    currentTimeEl.textContent = `${currentMinutes}:${currentSeconds}`;
    totalTimeEl.textContent = `${durationMinutes}:${durationSeconds}`;
}

function setProgress(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const duration = audioPlayer.duration;
    audioPlayer.currentTime = (clickX / width) * duration;
}
playBtn.addEventListener('click', () => {
    const isPlaying = audioPlayer.paused;
    if (isPlaying) {
        playSong();
    } else {
        pauseSong();
    }
});

prevBtn.addEventListener('click', prevSong);
nextBtn.addEventListener('click', nextSong);

audioPlayer.addEventListener('timeupdate', updateProgress);
progressContainer.addEventListener('click', setProgress);
audioPlayer.addEventListener('ended', nextSong);