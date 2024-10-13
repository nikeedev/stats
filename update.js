const url = window.location.href;
console

// console.log(sessionStorage);

if (!sessionStorage.getItem('visited') && !sessionStorage.getItem('href') === url) {
    // console.log("running the command");
    
    sessionStorage.setItem('visited', 'true');
    sessionStorage.setItem('href', url);

    const http = await fetch("https://stats.nikee.dev/update", {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            url: url,
        }),
    });

    console.log(http.status);
}

