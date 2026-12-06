const date = new Date();
//console.log(date.getDay());
    const year = new Date().getFullYear();
    const month = new Date().getMonth();

    // Find the weekday of the first date
    const firstDay = new Date(year, month, 1).getDay();

    // Find total days in the month
    const totalDays = new Date(year, month + 1, 0).getDate();
 console.log(firstDay);
 console.log(totalDays)