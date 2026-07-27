let counter = 1;
document.documentElement.addEventListener("click", function(e) {
    const x = e.clientX;
    const y = e.clientY;
    createSquare(x, y);
    counter++;
});

function createSquare(x, y) {
    const div = document.createElement("div");
    const r = randomColor();
    const g = randomColor();
    const b = randomColor();
    const sizeSquare = 50;

    div.style.width = sizeSquare + "px";
    div.style.height = sizeSquare + "px";
    div.style.background = `rgb(${r}, ${g}, ${b})`;
    div.style.position = "absolute";
    div.style.left = (x - sizeSquare / 2) + "px";
    div.style.top = (y - sizeSquare / 2)  + "px";
    div.style.textAlign = "center";
    div.style.lineHeight = sizeSquare + "px";
    div.style.color = "white";
    div.textContent = counter;
    div.style.cursor = "default";

    document.documentElement.append(div);
};

function randomColor() {
    const color = Math.round(Math.random() * 255);

    return color;
};