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

everySubCon.forEach((con) => {
    con.addEventListener("mouseover", (event) => {
        let currentOpacity = Number(window.getComputedStyle(event.target).opacity);
        if (currentOpacity < 1)
            event.target.style.opacity = currentOpacity + 0.1;
    });
});

// console.log(document.body.style.backgroundColor);
console.log(window.getComputedStyle(document.body).backgroundColor);
const button = document.createElement("button");
button.textContent = "Reset";
document.body.appendChild(button);

button.addEventListener("click", () => {
    everySubCon.forEach((con) => {
        // con.style.backgroundColor = "lightblue";
        con.style.opacity = 0;
        // console.log(window.getComputedStyle(con).opacity);
    });
});
