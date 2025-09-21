let val = 100;

const superContainer = document.querySelector(".superContainer");

for (let i = 0; i < val; i++) {
    const divContainer = document.createElement("div");

    divContainer.classList.add("container");

    superContainer.appendChild(divContainer);

    for (let j = 0; j < val; j++) {

        const anotherDiv = document.createElement("div");

        anotherDiv.classList.add("subContainer");

        divContainer.appendChild(anotherDiv);
    }
}

const everySubCon = document.querySelectorAll(".subContainer");

function getRandomColor() {
    const red = Math.floor(Math.random() * 256);
    const green = Math.floor(Math.random() * 256);
    const blue = Math.floor(Math.random() * 256);
    return `rgb(${red},${green},${blue})`;
}

everySubCon.forEach((con) => {
    con.addEventListener("mouseover", (event) => {
        // event.target.style.backgroundColor = "pink"
        event.target.style.backgroundColor = getRandomColor();
    });
});

const button = document.createElement("button");
button.textContent = "Reset";
document.body.appendChild(button);

button.addEventListener("click", () => {
    everySubCon.forEach((con) => {
        con.style.backgroundColor = "lightblue";
    });
});
