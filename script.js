// ==========================================
// ระบบเลือกตั้งออนไลน์ — script.js
// ==========================================

function loadVotes() {
    const data = localStorage.getItem('votes');
    return data ? JSON.parse(data) : { 1: 0, 2: 0 };
}

function saveVotes(votes) {
    localStorage.setItem('votes', JSON.stringify(votes));
}

function checkVoted() {
    const v = localStorage.getItem('voted');
    return v ? parseInt(v) : 0;
}

function updateUI(votes, myVote) {
    const total = votes[1] + votes[2];
    const p1 = total > 0 ? Math.round(votes[1] / total * 100) : 0;
    const p2 = total > 0 ? Math.round(votes[2] / total * 100) : 0;

    document.getElementById('bar-1').style.width = p1 + '%';
    document.getElementById('bar-2').style.width = p2 + '%';
    document.getElementById('count-1').textContent = votes[1] + ' คะแนน (' + p1 + '%)';
    document.getElementById('count-2').textContent = votes[2] + ' คะแนน (' + p2 + '%)';
    document.getElementById('v1-num').textContent = votes[1];
    document.getElementById('v2-num').textContent = votes[2];
    document.getElementById('total-num').textContent = total;

    if (myVote) {
        [1, 2].forEach(n => {
            const b = document.getElementById('btn-' + n);
            if (b) b.style.display = 'none';
        });
        const cls = myVote === 1 ? 'selected-green' : 'selected-orange';
        document.getElementById('card-' + myVote).classList.add(cls);
        const card = document.getElementById('card-' + myVote);
        if (!card.querySelector('.voted-chip')) {
            const chip = document.createElement('div');
            chip.className = 'voted-chip ' + (myVote === 1 ? 'vc-g' : 'vc-o');
            chip.textContent = '✓ คุณเลือกแล้ว';
            card.appendChild(chip);
        }
        document.getElementById('status-msg').textContent = 'ขอบคุณที่มาใช้สิทธิ์ 🙏';
    } else {
        document.getElementById('status-msg').textContent = 'กดปุ่มเพื่อลงคะแนน';
    }
}

function castVote(num) {
    const myVote = checkVoted();
    if (myVote) return;
    [1, 2].forEach(n => document.getElementById('btn-' + n).disabled = true);
    document.getElementById('status-msg').textContent = 'กำลังบันทึก...';
    const votes = loadVotes();
    votes[num]++;
    saveVotes(votes);
    localStorage.setItem('voted', String(num));
    updateUI(votes, num);
}

function init() {
    const votes = loadVotes();
    const myVote = checkVoted();
    updateUI(votes, myVote);
}

init();
