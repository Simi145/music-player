// 辅助函数：将秒数格式化为 "MM:SS"
function formatTime(seconds) {
    if (isNaN(seconds) || seconds < 0) return "00:00";
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    const formattedSec = sec < 10 ? `0${sec}` : sec;
    const formattedMin = min < 10 ? `0${min}` : min;
    return `${formattedMin}:${formattedSec}`;
}

// 1. 获取所有的 HTML 元素
const audioPlayer = document.getElementById('audio-player');
const playPauseBtn = document.getElementById('play-pause-btn');
const progressContainer = document.getElementById('progress-container');
const progressBar = document.getElementById('progress-bar');
const currentTimeEl = document.getElementById('current-time');
const durationTimeEl = document.getElementById('duration-time');
const trackTitleEl = document.getElementById('track-title');
const artistNameEl = document.getElementById('artist-name');


let isPlaying = false;

// 【关键更改】更新播放列表数据以匹配新歌曲和外部链接
const playlist = [
    { 
        src: 'https://s3-us-west-2.amazonaws.com/s.cdpn.io/123941/Yodel_Sound_Effect.mp3', // 外部链接
        title: 'Sweet Life (Luxury Chill) - Test Audio', // 替换歌名
        artist: 'AlexGrohl' // 替换歌手名
    },
];
let currentTrackIndex = 0;

// 设置初始歌曲
function loadTrack(index) {
    const track = playlist[index];
    audioPlayer.src = track.src;
    trackTitleEl.textContent = track.title;
    artistNameEl.textContent = track.artist;
    audioPlayer.load();
}

// --- A. 播放/暂停 功能 ---
playPauseBtn.addEventListener('click', () => {
    // 检查音频是否已加载
    if (audioPlayer.readyState >= 2 || audioPlayer.readyState === 4) { // 4是HAVE_ENOUGH_DATA
        if (isPlaying) {
            audioPlayer.pause();
            playPauseBtn.innerHTML = '<span class="icon">▶</span>'; // 播放图标
        } else {
            audioPlayer.play().catch(error => {
                // 捕获浏览器自动播放限制的错误
                console.error("Autoplay failed:", error);
                // 可以在这里给用户一个提示
            });
            playPauseBtn.innerHTML = '<span class="icon">⏸</span>'; // 暂停图标
        }
        isPlaying = !isPlaying;
    }
});

// --- B. 进度条和时间更新 ---
audioPlayer.addEventListener('timeupdate', () => {
    const currentTime = audioPlayer.currentTime;
    const duration = audioPlayer.duration;
    
    if (!isNaN(duration) && duration > 0) {
        // 更新进度条
        const progressPercent = (currentTime / duration) * 100;
        progressBar.style.width = progressPercent + '%';
        
        // 更新时间显示
        currentTimeEl.textContent = formatTime(currentTime);
    }
});

// --- C. 歌曲加载完成后显示总时长 ---
audioPlayer.addEventListener('loadedmetadata', () => {
    durationTimeEl.textContent = formatTime(audioPlayer.duration);
});

// --- D. 跳跃/快进功能 (点击进度条) ---
progressContainer.addEventListener('click', (e) => {
    const width = progressContainer.clientWidth;
    const clickX = e.offsetX; 
    const duration = audioPlayer.duration;
    
    if (!isNaN(duration) && duration > 0) {
        // 计算新的播放时间点
        audioPlayer.currentTime = (clickX / width) * duration;
    }
});

// --- E. 循环/播放结束 ---
audioPlayer.addEventListener('ended', () => {
    isPlaying = false;
    playPauseBtn.innerHTML = '<span class="icon">▶</span>'; // 换回播放图标
    // 如果需要循环播放，可以在这里调用 audioPlayer.play();
});


// 首次加载第一首歌
loadTrack(currentTrackIndex);