


function animation() {
    document.querySelectorAll(".exp-more-list-item").forEach(item => {
        item.style.opacity = 1;
    })
}
document.getElementById("sewedy").addEventListener('click', () => {
    document.getElementById("sewedy-window").style.display = "none"
    document.getElementById("sewedy-window").style.opacity = 0
})

document.getElementById("sewedyMoreBtn").addEventListener('click', () => {
    document.getElementById("sewedy-window").style.display = "block";

    setTimeout(() => {
        document.getElementById("sewedy-window").style.opacity = 1;
        setTimeout(animation, 600);
    }, 200);

})


