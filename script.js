function OpenMessageForCart(){
    alert("No Items In Cart")
}

function scrollMenu(amount) {
    const track = document.getElementById('menuTrack');
    track.scrollBy({
        left: amount,
        behavior: 'smooth'
    });
}