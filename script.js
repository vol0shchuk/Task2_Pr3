function getWeekDay(date) {
    const days = ["НД", "ПН", "ВТ", "СР", "ЧТ", "ПТ", "СБ"];
    return days[date.getDay()];
}

let today = new Date();

document.getElementById("result").textContent =
    getWeekDay(today);
