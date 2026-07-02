const reviews = [];

for (let i = 1; i <= 100; i++) {
    reviews.push(`reviews/review${i}.jpg`);
}

const grid = document.getElementById("reviewsGrid");

reviews.forEach(src => {

    const img = new Image();

    img.onload = function () {

        const div = document.createElement("div");
        div.className = "review-card";

        div.innerHTML = `
            <img src="${src}" onclick="openLightbox('${src}')">
        `;

        grid.appendChild(div);
    };

    img.src = src;

});


function openLightbox(src){
    document.getElementById("lightbox").style.display = "flex";
    document.getElementById("lightbox-img").src = src;
}

function closeLightbox(){
    document.getElementById("lightbox").style.display = "none";
}