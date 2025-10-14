// import a library
import flatpickr from "flatpickr";
import "flatpickr/dist/flatpickr.min.css";
import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";

// page elements
const refs = {
  startBtn: document.querySelector('[data-start]'),
  input: document.querySelector('#datetime-picker'),
  days: document.querySelector('[data-days]'),
  hours: document.querySelector('[data-hours]'),
  minutes: document.querySelector('[data-minutes]'),
  seconds: document.querySelector('[data-seconds]'),
};

// initial state
refs.startBtn.disabled = true;
let userSelectedDate = null;
let timerId = null;

// settings flatpickr
const options = {
  enableTime: true,       // time selection
  time_24hr: true,        // format 24 hours
  defaultDate: new Date(),// current date default
  minuteIncrement: 1,     // selection step minute
  onClose(selectedDates) {
    const selectedDate = selectedDates[0];
    const now = new Date();

    if (selectedDate <= now) {
      refs.startBtn.disabled = true;
      iziToast.error({
        title: 'Error',
        message: 'Please choose a date in the future',
        position: 'topRight',
        timeout: 3000,
      });
      return;
    }

    // store the date if it is valid
    userSelectedDate = selectedDate;
    refs.startBtn.disabled = false;
  },
};

// initialization flatpickr
flatpickr(refs.input, options);

// Event listenerStart
refs.startBtn.addEventListener('click', () => {
  refs.startBtn.disabled = true;
  refs.input.disabled = true;

  timerId = setInterval(() => {
    const now = new Date();
    const diff = userSelectedDate - now;

    if (diff <= 0) {
      clearInterval(timerId);
      updateTimer(0);
      refs.input.disabled = false;
      return;
    }

    updateTimer(diff);
  }, 1000);
});

// Convert milliseconds to days, hours, minutes, seconds
function convertMs(ms) {
  const second = 1000;
  const minute = second * 60;
  const hour = minute * 60;
  const day = hour * 24;

  const days = Math.floor(ms / day);
  const hours = Math.floor((ms % day) / hour);
  const minutes = Math.floor(((ms % day) % hour) / minute);
  const seconds = Math.floor((((ms % day) % hour) % minute) / second);

  return { days, hours, minutes, seconds };
}

// Adds a leading 0 if the number is < 10
function addLeadingZero(value) {
  return String(value).padStart(2, '0');
}

// Updates the timer DOM
function updateTimer(ms) {
  const { days, hours, minutes, seconds } = convertMs(ms);
  refs.days.textContent = addLeadingZero(days);
  refs.hours.textContent = addLeadingZero(hours);
  refs.minutes.textContent = addLeadingZero(minutes);
  refs.seconds.textContent = addLeadingZero(seconds);
}