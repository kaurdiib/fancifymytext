function makeBigger() {
    document.getElementById("textInput").style.fontSize = "24pt";
}

function changeStyle() {
    var text = document.getElementById("textInput");
    if (document.getElementById("fancy").checked) {
        text.style.fontWeight = "bold";
        text.style.color = "blue";
        text.style.textDecoration = "underline";
    } else {
        text.style.fontWeight = "normal";
        text.style.color = "black";
        text.style.textDecoration = "none";
    }
}

function moo() {
    var text = document.getElementById("textInput");
    var sentences = text.value.toUpperCase().split(".");
    for (var i = 0; i < sentences.length - 1; i++) {
        if (sentences[i].trim() !== "") {
            sentences[i] = sentences[i].replace(/\s*$/, "-Moo$&");
        }
    }
    text.value = sentences.join(".");
}
