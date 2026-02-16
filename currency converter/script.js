const countryList = {
    BRL: "BR",
    AUD: "AU",
    CNY: "CN",
    ZWD: "ZW",
    EUR: "FR",
    EGP: "EG",
    USD: "US",
    INR: "IN"
};

const baseURL = "https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies/";
const btn = document.querySelector("form button");
const dropdowns = document.querySelectorAll(".dropdown select");
const fromcurr = document.querySelector(".from select");
const tocurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

dropdowns.forEach(select => {
    Object.entries(countryList).forEach(([currencyCode, countryCode]) => {
        let newOption = document.createElement("option");
        newOption.textContent = currencyCode;
        newOption.value = currencyCode;
        select.append(newOption);
    });

    select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
    });
});

const updateFlag = (element) => {
    let currencyCode = element.value;
    let countryCode = countryList[currencyCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
};

btn.addEventListener("click", async(evt) => {
    evt.preventDefault();
    let amount = document.querySelector(".amount input");
    let amtval = amount.value;
    if (amtval === "" || amtval < 1) {
        amtval = 1;
        amount.value = "1";
    }
    const url = `${baseURL}/${fromcurr.value.toLowerCase()}/${tocurr.value.toLowerCase()}.json`;
    let response = await fetch(url);
    let data = await response.json();
    let rate = data[tocurr.value.toLowerCase()]; 
    let finalamount = amount.value * rate;
    msg.innerHTML = `${amtval} ${fromcurr.value} = ${finalamount} ${tocurr.value}`;
});
