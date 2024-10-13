if (sessionStorage.getItem("stated") == undefined) sessionStorage.setItem("stated", "false");

const url = window.location.href;

// console.log(sessionStorage);

if (sessionStorage.getItem("stated") == "false") {
    console.log("running the command");

    const http = await fetch("https://stats.nikee.dev/update", {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            url: url,
        }),
    });

    sessionStorage.setItem("stated", "true");
    console.log(http.status);
}

