$(document).ready(function() {

  // Variables
  var $nav = $('nav'),
      $body = $('body'),
      $window = $(window),
      navOffsetTop = $nav.offset().top,
      $document = $(document),
      entityMap = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': '&quot;',
        "'": '&#39;',
        "/": '&#x2F;'
      }

  function init() {
    $window.on('scroll', onScroll);
    $window.on('resize', resize);
    $('a[href^="#"]').on('click', smoothScroll);
    $(".nav-container ul li a").on('click', toggleResponsiveMenu);
    createSchedule();
  }

  function smoothScroll(e) {
    e.preventDefault();
    $document.off("scroll");

    var target = this.hash,
        menu = target,
        width = window.innerWidth,
        offset = $(target).offset().top;
    
    if (width < 576) {
      offset -= 15;
    } else if (width < 768) {
      offset -= 40;
    } else if (width < 992) {
      offset -= 60;
    } else {
      offset -= 125;
    }

    $target = $(target);
    $('html, body').animate({ 'scrollTop': offset }, 1000, 'swing', function () {
        $document.on("scroll", onScroll);
    });
  }

  function resize() {
    $body.removeClass('has-docked-nav');
    navOffsetTop = $nav.offset().top;
    onScroll();
  }

  function onScroll() {
    if(navOffsetTop < $window.scrollTop() && !$body.hasClass('has-docked-nav')) {
      $body.addClass('has-docked-nav')
    };
    if(navOffsetTop > $window.scrollTop() && $body.hasClass('has-docked-nav')) {
      $body.removeClass('has-docked-nav')
    };
  }

  function toggleResponsiveMenu() {
    var nav = document.getElementById("nav");
    if (nav.checked == true) {
      nav.checked = false
    }; 
  }

  function createSchedule() {
    const scheduleDiv = document.getElementById("schedule-container");
    if (!scheduleDiv) return;

    const h2 = document.createElement('h2');
    h2.classList.add('body-header');
    h2.id = "upcoming-schedule";
    h2.innerText = "Upcoming schedule";

    scheduleDiv.appendChild(h2);

    const STATUS = {
      MEETING: 'Meeting',
      NO_SESSION: 'No session',
      SPECIAL: 'Special'
    }

    // Date generation code:
    // 
    // ((year) => {
    //   let result = '[';
    //   let d = new Date('2026-01-01');
    // 
    //   while (d.getFullYear() === year) {
    //     if (d.getDay() === 2) {
    //       result += `\n  createScheduleDate('${d.toISOString().split('T')[0]}'),`;
    //     }
    //     d.setDate(d.getDate() + 1);
    //   }
    // 
    //   result += '\n];'
    //   console.log(result)
    // })(2026);

    const dates = [
      // 2025
      createScheduleDate('2025-11-04'),
      createScheduleDate('2025-11-11'),
      createScheduleDate('2025-11-18'),
      createScheduleDate('2025-11-25'),
      createScheduleDate('2025-12-02'),
      createScheduleDate('2025-12-09', STATUS.SPECIAL, 'Final session: movie night!'),
      createScheduleDate('2025-12-16', STATUS.NO_SESSION, 'Summer break'),
      createScheduleDate('2025-12-23', STATUS.NO_SESSION, 'Summer break'),
      createScheduleDate('2025-12-30', STATUS.NO_SESSION, 'Summer break'),

      // 2026
      createScheduleDate('2026-01-06', STATUS.NO_SESSION, 'Summer break'),
      createScheduleDate('2026-01-13', STATUS.NO_SESSION, 'Summer break'),
      createScheduleDate('2026-01-20', STATUS.NO_SESSION, 'Summer break'),
      createScheduleDate('2026-01-27', STATUS.NO_SESSION, 'Summer break'),
      createScheduleDate('2026-02-03'),
      createScheduleDate('2026-02-10'),
      createScheduleDate('2026-02-17'),
      createScheduleDate('2026-02-24'),
      createScheduleDate('2026-03-03'),
      createScheduleDate('2026-03-10'),
      createScheduleDate('2026-03-17'),
      createScheduleDate('2026-03-24'),
      createScheduleDate('2026-03-31'),
      createScheduleDate('2026-04-07', STATUS.NO_SESSION, 'Uni closed for Easter'),
      createScheduleDate('2026-04-14'),
      createScheduleDate('2026-04-21', STATUS.NO_SESSION, 'Uni closed due to extreme weather'),
      createScheduleDate('2026-04-28'),
      createScheduleDate('2026-05-05'),
      createScheduleDate('2026-05-12'),
      createScheduleDate('2026-05-19', STATUS.SPECIAL, 'Annual General Meeting (short) - games afterwards as usual'),
      createScheduleDate('2026-05-26'),
      createScheduleDate('2026-06-02'),
      createScheduleDate('2026-06-09'),
      createScheduleDate('2026-06-16'),
      createScheduleDate('2026-06-23'),
      createScheduleDate('2026-06-30'),
      createScheduleDate('2026-07-07'),
      createScheduleDate('2026-07-14'),
      createScheduleDate('2026-07-21'),
      createScheduleDate('2026-07-28'),
      createScheduleDate('2026-08-04', STATUS.SPECIAL, 'Annual General Meeting (short) - games afterwards as usual'),
      createScheduleDate('2026-08-11'),
      createScheduleDate('2026-08-18'),
      createScheduleDate('2026-08-25'),
      createScheduleDate('2026-09-01'),
      createScheduleDate('2026-09-08'),
      createScheduleDate('2026-09-15'),
      createScheduleDate('2026-09-22'),
      createScheduleDate('2026-09-29'),
      createScheduleDate('2026-10-06'),
      createScheduleDate('2026-10-13'),
      createScheduleDate('2026-10-20'),
      createScheduleDate('2026-10-27'),
      createScheduleDate('2026-11-03'),
      createScheduleDate('2026-11-10'),
      createScheduleDate('2026-11-17'),
      createScheduleDate('2026-11-24'),
      createScheduleDate('2026-12-01', STATUS.SPECIAL, 'Last day - pizza night!'),
      createScheduleDate('2026-12-08', STATUS.NO_SESSION, 'Holiday break'),
      createScheduleDate('2026-12-15', STATUS.NO_SESSION, 'Holiday break'),
      createScheduleDate('2026-12-22', STATUS.NO_SESSION, 'Holiday break'),
      createScheduleDate('2026-12-29', STATUS.NO_SESSION, 'Holiday break'),

      // 2027
      createScheduleDate('2027-01-05', STATUS.NO_SESSION, 'Holiday break'),
      createScheduleDate('2027-01-12', STATUS.NO_SESSION, 'Holiday break'),
      createScheduleDate('2027-01-19', STATUS.NO_SESSION, 'Holiday break'),
      createScheduleDate('2027-01-26', STATUS.NO_SESSION, 'Holiday break'),
      createScheduleDate('2026-12-01', STATUS.MEETING, 'First day back!'),
      createScheduleDate('2027-02-09'),
      createScheduleDate('2027-02-16'),
      createScheduleDate('2027-02-23'),
      createScheduleDate('2027-03-02'),
      createScheduleDate('2027-03-09'),
      createScheduleDate('2027-03-16'),
      createScheduleDate('2027-03-23'),
      createScheduleDate('2027-03-30'),
      createScheduleDate('2027-04-06'),
      createScheduleDate('2027-04-13'),
      createScheduleDate('2027-04-20'),
      createScheduleDate('2027-04-27'),
      createScheduleDate('2027-05-04'),
      createScheduleDate('2027-05-11'),
      createScheduleDate('2027-05-18'),
      createScheduleDate('2027-05-25'),
      createScheduleDate('2027-06-01'),
      createScheduleDate('2027-06-08'),
      createScheduleDate('2027-06-15'),
      createScheduleDate('2027-06-22'),
      createScheduleDate('2027-06-29'),
      createScheduleDate('2027-07-06'),
      createScheduleDate('2027-07-13'),
      createScheduleDate('2027-07-20'),
      createScheduleDate('2027-07-27'),
      createScheduleDate('2027-08-03'),
      createScheduleDate('2027-08-10'),
      createScheduleDate('2027-08-17'),
      createScheduleDate('2027-08-24'),
      createScheduleDate('2027-08-31'),
      createScheduleDate('2027-09-07'),
      createScheduleDate('2027-09-14'),
      createScheduleDate('2027-09-21'),
      createScheduleDate('2027-09-28'),
      createScheduleDate('2027-10-05'),
      createScheduleDate('2027-10-12'),
      createScheduleDate('2027-10-19'),
      createScheduleDate('2027-10-26'),
      createScheduleDate('2027-11-02'),
      createScheduleDate('2027-11-09'),
      createScheduleDate('2027-11-16'),
      createScheduleDate('2027-11-23'),
      createScheduleDate('2027-11-30'),
      createScheduleDate('2027-12-07'),
      createScheduleDate('2027-12-14'),
      createScheduleDate('2027-12-21'),
      createScheduleDate('2027-12-28'),
    ];

    const dateList = document.createElement('ol');
    dateList.classList.add('schedule-list');
    scheduleDiv.appendChild(dateList);

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    for (const date of dates) {
      if (date.date < yesterday)
        continue;

      if (dateList.childElementCount >= 4)
        break;

      const li = document.createElement('li');

      if (date.status === STATUS.NO_SESSION) {
        li.classList.add('schedule-list--cancelled');
      } else if (date.status === STATUS.SPECIAL) {
        li.classList.add('schedule-list--special');
      }

      const dateDiv = document.createElement('div');
      dateDiv.classList.add('schedule-list__date');
      dateDiv.innerHTML = date.date.toDateString();

      const statusDiv = document.createElement('div');
      statusDiv.classList.add('schedule-list__status');
      statusDiv.innerHTML = date.status + '<br>' + date.message;

      li.appendChild(dateDiv);
      li.appendChild(statusDiv);
      dateList.appendChild(li);
    }

    if (dateList.childElementCount > 0) {
      // Don't show schedule if there aren't any sessions scheduled
      scheduleDiv.removeAttribute('hidden');
    }
    
    function createScheduleDate(dateString, status = STATUS.MEETING, message = '') {
      return {
        date: new Date(dateString),
        status: status,
        message: message,
      }
    }
  }

  init();

});
