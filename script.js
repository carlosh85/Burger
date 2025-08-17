const list = document.querySelector("ul")
const buttonShowAll = document.querySelector(".show-all")
const mapAll = document.querySelector(".map-all")
const SumAll = document.querySelector(".sum-all")
const filterAll = document.querySelector(".filter-all")


function formatCurrency(value) {
    const newValue = new Intl.NumberFormat("pt-Br", {
        style: "currency",
        currency: "BRL"
    }).format(value)
    return newValue
}

function showAll(array) {
    let myLi = ""
    array.forEach((product) => {
        myLi = myLi + `
        <li>
            <img src=${product.src}>
            <p>${product.name}</p>
            <p class="item-price">${formatCurrency(product.price)}</p>
        </li>
        `
    })
    list.innerHTML = myLi
}

function mapAllDescont() {
    const newArray = menuOptions.map((product) => ({
        ...product,
        price: product.price * 0.9,
    }))

    showAll(newArray)
}

function sumAllItems() {
    const totalValue = menuOptions.reduce((acc, curr) => acc + curr.price, 0)
    list.innerHTML = `
        <li>
            <p>O valor total dos itens é ${formatCurrency(totalValue)}</p>
        </li>
    `
}

function filterAllItems() {
    const filterItems = menuOptions.filter((product) => product.vegan === true)

    showAll(filterItems)
}


buttonShowAll.addEventListener("click", () => showAll(menuOptions))
mapAll.addEventListener("click", mapAllDescont)
SumAll.addEventListener("click", sumAllItems)
filterAll.addEventListener("click", filterAllItems)