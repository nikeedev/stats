const url = window.location.href;
console.log(url);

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
