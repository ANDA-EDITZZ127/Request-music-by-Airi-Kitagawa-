emailjs.init("mhNeDAUHh_CPF75rt");

const form = document.getElementById("requestForm");
const popup = document.getElementById("successPopup");

const musicButton = document.getElementById("musicButton");
const bgm = document.getElementById("bgm");

const toast = document.getElementById("songToast");

const playlist = [
{
    file:"music1.mp3",
    title:"If I Could Be A Constellation - Kessoku Band"
},
{
    file:"music2.mp3",
    title:"Time Left - ZUTOMAYO"
},
{
    file:"music3.mp3",
    title:"Void - Diamond Dust"
}
];

let currentSong = 0;
let isPlaying = false;

bgm.src = playlist[currentSong].file;

function showSongToast(){

    toast.innerHTML =
    "♪ " + playlist[currentSong].title;

    toast.classList.add("show");

    setTimeout(()=>{
        toast.classList.remove("show");
    },2000);
}

musicButton.addEventListener(
"click",
async()=>{

    if(!isPlaying){

        await bgm.play();

        isPlaying = true;

        musicButton.innerHTML =
        "Music OFF";

        showSongToast();

    }else{

        bgm.pause();

        isPlaying = false;

        musicButton.innerHTML =
        "Music ON";

    }

});

bgm.addEventListener(
"ended",
()=>{

    currentSong++;

    if(currentSong >= playlist.length){
        currentSong = 0;
    }

    bgm.src =
    playlist[currentSong].file;

    if(isPlaying){
        bgm.play();
        showSongToast();
    }

});

document.addEventListener(
"contextmenu",
e=>e.preventDefault()
);

form.addEventListener(
"submit",
function(e){

    e.preventDefault();

    const templateParams = {
        from_name: from_name.value,
        from_email: from_email.value,
        song_name: song_name.value,
        message: message.value
    };

    emailjs.send(
        "service_0s19fjk",
        "template_7a6i0wx",
        templateParams
    )
    .then(()=>{

        popup.classList.remove("hide");
        popup.classList.add("show");

        if(navigator.vibrate){
            navigator.vibrate([1000,100,1000]);
        }

        setTimeout(()=>{
            popup.classList.remove("show");
            popup.classList.add("hide");
        },2800);

        form.reset();

    });

});