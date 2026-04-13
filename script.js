document.addEventListener("DOMContentLoaded", function() {
    const modal = document.getElementById("momentsModal");
    const btn = document.getElementById("momentsBtn");
    const closeSpan = document.querySelector("#momentsModal .close-btn");

    if (!modal || !btn || !closeSpan) {
        console.error("Modal elements not found!");
        return;
    }

    btn.onclick = function() {
        modal.style.display = "block";
    }

    closeSpan.onclick = function() {
        modal.style.display = "none";
    }

    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }
});