const start = document.getElementById('start');
const stop = document.getElementById('stop');
const clear = document.getElementById('clear');

let timer = null;

function updateTime() {

    let hour = document.getElementById('hour');
    let minute = document.getElementById('minute');
    let second = document.getElementById('second');

    second.textContent = String(Number(second.textContent) + 1).padStart(2, '0');

    if (Number(second.textContent) == 60) {
        second.textContent = '00';
        minute.textContent = String(Number(minute.textContent) + 1).padStart(2, '0');

        if (Number(minute.textContent) == 60) {
            minute.textContent = '00';
            hour.textContent = String(Number(hour.textContent) + 1).padStart(2, '0');

            if (Number(hour.textContent) == 24) {
                hour.textContent = '00';
            }
        }
    }
}

start.addEventListener('click', () => {
    if (timer === null) {
        timer = setInterval(updateTime, 1000);
    }
});

stop.addEventListener('click', () => {
    clearInterval(timer);
    timer = null;
});

clear.addEventListener('click', () => {
    clearInterval(timer);
    timer = null;


    let hour = document.getElementById('hour');
    let minute = document.getElementById('minute');
    let second = document.getElementById('second');

    hour.textContent = '00';
    minute.textContent = '00';
    second.textContent = '00';
})