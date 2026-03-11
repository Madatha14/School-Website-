// Banner Images Array
var banners = [
    "digital.jpg",
    "play.jpg",
    "teacher.jpg",
    "lab.png",
    "liberay.jpg"

    
];

var index = 0;

// Function to change banner
function changeBanner() {

    var banner = document.querySelector(".banner");

    banner.style.backgroundImage = "url('" + banners[index] + "')";

    index++;

    if(index >= banners.length){
        index = 0;
    }

}

// Start banner rotation when page loads
window.onload = function(){

    changeBanner(); // first image

    setInterval(changeBanner, 3000); // change every 3 seconds

};

 // rating //

document.getElementById("ratingForm").addEventListener("submit", function(e){

e.preventDefault();

let rating = document.querySelector('input[name="rating"]:checked');

document.getElementById("error").innerHTML="";
document.getElementById("success").innerHTML="";

if(!rating)
    {
document.getElementById("error").innerHTML="Please select a rating before submitting.";
}
else
{
document.getElementById("success").innerHTML="Thank you! Your rating has been submitted.";
}

});
/// acadamics page //

function applyNow()
{
window.location.href="admissions.html";
}

function scrollPrograms()
{
window.scrollTo({
top:500,
behavior:"smooth"
});
}

// admissions page//

// gallery page //

// Open image in lightbox
function openImage(img) 
{
    var lightbox = document.getElementById("lightbox");
    var lightboxImg = document.getElementById("lightbox-img");

    lightbox.style.display = "flex";   // show lightbox
    lightboxImg.src = img.src;         // set clicked image
}

// Close image
function closeImage() 
{
    document.getElementById("lightbox").style.display = "none";
}

// conctact page //

