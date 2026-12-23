const coffee = document.querySelector(".coffee")
const tea = document.querySelector(".tea")
const empty = document.querySelector(".empty")

let save = ""

coffee.addEventListener("click", function () {
    if (save == "" && coffee.getAttribute("class") == "coffee") {
        coffee.setAttribute("class", "empty")
        save = "coffee"
    } else if (save == "tea" && coffee.getAttribute("class") == "empty") {
        coffee.setAttribute("class", "tea")
        save = ""
    }
})

tea.addEventListener("click", function () {
    if (save == "" && tea.getAttribute("class") == "tea") {
        tea.setAttribute("class", "empty")
        save = "tea"
    } else if (tea.getAttribute("class") == "empty" && save == "coffee") {
        tea.setAttribute("class", "coffee")
        save = ""
    }
})

empty.addEventListener("click", function () {
    if (empty.getAttribute("class") == "empty" && save == "coffee") {
        empty.setAttribute("class", "coffee")
        save = ""
    } else if (empty.getAttribute("class") == "coffee" && save == "") {
        empty.setAttribute("class", "empty")
        save = "coffee"
    }
})