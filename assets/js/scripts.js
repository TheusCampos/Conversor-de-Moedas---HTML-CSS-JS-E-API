const form = document.getElementById("converterForm");
const amount = document.getElementById("amount");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const convertedAmount = document.getElementById("convertedAmount");
const loading = document.querySelector(".loading");
const result = document.querySelector(".result");
const error = document.querySelector(".error");

const API_URL = "https://api.exchangerate-api.com/v4/latest/";

document.addEventListener("DOMContentLoaded", function(){
    const splitCard = document.querySelector(".split-card");
    if (splitCard) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("appear");
                }
            });
        }, { threshold: 0.2 });
        observer.observe(splitCard);
    }

    const media = document.querySelector(".split-card__media");
    const image = document.querySelector(".split-card__image");
    if (media && image) {
        media.addEventListener("mousemove", (e) => {
            const rect = media.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            image.style.transform = `scale(1.05) translate(${x * 8}px, ${y * 6}px)`;
        });
        media.addEventListener("mouseleave", () => {
            image.style.transform = `scale(1) translate(0, 0)`;
        });
    }
});

async function converterMoedas(){

    loading.style.display = "block"
    error.style.display = "none"
    result.style.display = "none"
    result.classList.remove("is-visible")

    try {
    const response = await fetch(API_URL + fromCurrency.value)
    const data = await response.json()

    const rate = data.rates[toCurrency.value]
    const convertedValueNumber = Number(amount.value || 0) * rate
    const formatNumber = (value, fractionDigits = 2) =>
        new Intl.NumberFormat('en-US', {
            minimumFractionDigits: fractionDigits,
            maximumFractionDigits: fractionDigits
        }).format(Number(value));
    const convertedValue = formatNumber(convertedValueNumber, 2)
    const rateFormatted = formatNumber(rate, 4)

    convertedAmount.value = convertedValue;
    result.style.display = "block"
    result.classList.add("is-visible")

    const convertedLabel = `$${convertedValue} ${toCurrency.value}`
    const amountLabel = `$${amount.value} ${fromCurrency.value}`
    const rateLabel = `$${rateFormatted} ${toCurrency.value}`

    result.innerHTML = `
        <div class="result__content">
            <div class="result__title">${amountLabel} = ${convertedLabel}</div>
            <div class="result__subtitle">Taxa: $1 ${fromCurrency.value} = ${rateLabel}</div>
        </div>
    `;


    } catch (error) {
        error.style.display = "block"
        error.innerHTML = `Ocorreu um erro ao converter as moedas. Por favor, tente novamente mais tarde.`
    }

    loading.style.display = "none"


}
form.addEventListener("submit", function(event){
    event.preventDefault();
    converterMoedas();
})
