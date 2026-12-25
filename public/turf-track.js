const pricing = Object.freeze({
    includedTeamMembers: 5,
    monthlyBasePricePence: 1999,
    additionalMemberMonthlyPricePence: 200
});

const teamSizeInput = document.querySelector("#team-size");
const priceTotal = document.querySelector("#price-total");
const priceSummary = document.querySelector("#price-summary");
const currency = new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
});
const formatPrice = (pence) => currency.format(pence / 100);
const monthlyPriceFor = (teamSize) => pricing.monthlyBasePricePence +
    Math.max(0, teamSize - pricing.includedTeamMembers) *
    pricing.additionalMemberMonthlyPricePence;

document.querySelectorAll("[data-included-members]").forEach((element) => {
    element.textContent = String(pricing.includedTeamMembers);
});
document.querySelectorAll("[data-price-base]").forEach((element) => {
    element.textContent = formatPrice(pricing.monthlyBasePricePence);
});
document.querySelectorAll("[data-price-extra]").forEach((element) => {
    element.textContent = formatPrice(pricing.additionalMemberMonthlyPricePence);
});

const exampleRows = document.querySelector("#pricing-examples");
if (exampleRows) {
    const exampleTeamSizes = [
        pricing.includedTeamMembers,
        pricing.includedTeamMembers + 1,
        10,
        15,
        20,
        30
    ].filter((teamSize, index, teamSizes) => teamSizes.indexOf(teamSize) === index);

    exampleRows.replaceChildren(...exampleTeamSizes.map((teamSize) => {
        const row = document.createElement("tr");
        const members = document.createElement("td");
        const cost = document.createElement("td");

        members.textContent = String(teamSize);
        cost.textContent = formatPrice(monthlyPriceFor(teamSize));
        row.append(members, cost);
        return row;
    }));
}

if (teamSizeInput && priceTotal && priceSummary) {
    const updatePrice = () => {
        const parsedTeamSize = Number(teamSizeInput.value);
        const teamSize = Number.isSafeInteger(parsedTeamSize) && parsedTeamSize > 0
            ? parsedTeamSize
            : pricing.includedTeamMembers;

        priceTotal.textContent = formatPrice(monthlyPriceFor(teamSize));
        priceSummary.textContent = `For ${teamSize} team ${teamSize === 1 ? "member" : "members"}`;
    };

    teamSizeInput.addEventListener("input", updatePrice);
    updatePrice();
}
