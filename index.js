

document.getElementById('btn').addEventListener('click', function() {
    fetch('https://apis.scrimba.com/bored/api/activity')
        .then(res => res.json())
        .then(data => {
            document.getElementById('activity').textContent = data.activity
            document.getElementById('title').textContent = "🦾 HappyBot 🦿"
            document.querySelector('main').classList.add('grad')
        })
})