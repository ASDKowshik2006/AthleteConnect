const images = [
    "images/slide1.jpg",
    "images/slide2.jpg",
    "images/slide3.jpg",
    "images/slide4.jpg"
];

let index = 0;

function changeSlide() {

    index++;

    if(index >= images.length){
        index = 0;
    }

    document.getElementById("slideImage").src = images[index];
}

setInterval(changeSlide, 2000);