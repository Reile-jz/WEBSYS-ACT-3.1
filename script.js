let styleStep = 0;

function changeStyle() {
    let paragraphs = document.querySelectorAll(".myBio");

    if (styleStep === 0) {
        paragraphs.forEach(p => {
            p.style.fontFamily = "Courier New";
            p.style.fontSize = "22px";
            p.style.color = "blue";
        });
        styleStep = 1;

    } else if (styleStep === 1) {
        paragraphs.forEach(p => {
            p.style.fontFamily = "Impact, fantasy";
            p.style.fontSize = "28px";
            p.style.color = "purple";
        });
        styleStep = 2;

    } else if (styleStep === 2) {
        paragraphs.forEach(p => {
            p.style.fontFamily = "Comic Sans MS, Cursive";
            p.style.fontSize = "36px";
            p.style.color = "red";
        });
        styleStep = 3;

    } else if (styleStep === 3) {
        paragraphs.forEach(p => {
            p.style.fontFamily = "Arial, sans-serif";
            p.style.fontSize = "16px";
            p.style.color = "black";
        });
        styleStep = 0;
    }
}

function highlight(element) {
    element.style.backgroundColor = "yellow";
}

function removeHighlight(element) {
    element.style.backgroundColor = "transparent";
}