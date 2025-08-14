let data = JSON.parse(localStorage.getItem('athlog_data') || '{}');
let currentTeam = 'default';
let currentView = 'week';

function saveData() {
    localStorage.setItem('athlog_data', JSON.stringify(data));
}

function changeTeam() {
    const id = document.getElementById('teamId').value.trim();
    if(id) {
        currentTeam = id;
        if(!data[currentTeam]) data[currentTeam] = {};
        saveData();
        render();
    }
}

function addAthlete() {
    const name = document.getElementById('athleteName').value.trim();
    if(!name) return;
    if(!data[currentTeam]) data[currentTeam] = {};
    if(!data[currentTeam][name]) data[currentTeam][name] = [];
    saveData();
    render();
}

function setView(view) {
    currentView = view;
    render();
}

function render() {
    const container = document.getElementById('display');
    container.innerHTML = `<h2>チーム: ${currentTeam} (${currentView}表示)</h2>`;
    if(data[currentTeam]) {
        Object.keys(data[currentTeam]).forEach(name => {
            container.innerHTML += `<div class="athlete">${name}</div>`;
        });
    } else {
        container.innerHTML += "<p>選手がいません</p>";
    }
}

// 初期描画
render();
