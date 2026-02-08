function googleSearch() {
    const q = document.getElementById("searchInput").value;
    if (q) {
        window.location.href = "https://www.google.com/search?q=" + q;
    }
}

function feelingLucky() {
    window.location.href = "https://www.google.com/doodles";
}

function toggleDark() {
    document.body.classList.toggle("dark");
}
