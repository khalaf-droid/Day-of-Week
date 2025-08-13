document.addEventListener("DOMContentLoaded", () => {

    const days = [
        { name: 'Sunday', quote: 'Time to chillax!' },
        { name: 'Monday', quote: 'Monday morning blues!' },
        { name: 'Tuesday', quote: 'Taco Time!' },
        { name: 'Wednesday', quote: 'Two more days to the weekend.' },
        { name: 'Thursday', quote: 'The weekend is almost here...' },
        { name: 'Friday', quote: 'Weekend is here!' },
        { name: 'Saturday', quote: 'Time to party!' }
    ];

    function updateDateTime() {
        const now = new Date();
        const today = days[now.getDay()];

      
        document.getElementById("weekday").textContent = today.name;

     
        const date = now.toLocaleDateString(undefined, {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        const time = now.toLocaleTimeString(undefined, {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });

        document.getElementById("date-time").textContent = `${date} - ${time}`;

        document.getElementById("phrase").textContent = today.quote;
    }

    
    updateDateTime();
    setInterval(updateDateTime, 1000);

});
