let counters = document.querySelectorAll('#count')

let handleCounter = (lastValue,counter) => {
    let count = 0;

    let intervalId = setInterval(() => {
        count++;
        counter.textContent = count;
        if (count == lastValue) {
            clearInterval(intervalId)
        }
    },0.005)
}

counters.forEach((counter) => {
    handleCounter(counter.textContent,counter);
    counter.textContent = 0;
})

counters = document.querySelectorAll('.count')

handleCounter = (lastValue,counter) => {
    let count = 0;

    let intervalId = setInterval(() => {
        count++;
        counter.textContent = count;
        if (count == lastValue) {
            clearInterval(intervalId)
        }
    },10)
}

counters.forEach((counter) => {
    handleCounter(counter.textContent,counter);
    counter.textContent = 0;
})
