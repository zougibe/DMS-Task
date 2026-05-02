// ── Department → Doctor data ──────────────────────
const DEPT_DOCTORS = {
    cardiology: [
        { name: 'Dr. Ahmed Mohamed', slots: '17/35', color: '#4e8cff' },
        { name: 'Dr. Ahmed Mohamed', slots: '12/30', color: '#22c55e' },
        { name: 'Dr. Ahmed Mohamed', slots: '35/35', color: '#a78bfa', full: true },
    ],
    dental: [
        { name: 'Dr. Ahmed Mohamed', slots: '28/35', color: '#f59e0b' },
        { name: 'Dr. Ahmed Mohamed', slots: '10/30', color: '#2dd4bf' },
    ],
    neurology: [
        { name: 'Dr. Ahmed Mohamed', slots: '20/35', color: '#4e8cff' },
        { name: 'Dr. Ahmed Mohamed', slots: '35/35', color: '#ef4444', full: true },
        { name: 'Dr. Ahmed Mohamed', slots: '15/30', color: '#22c55e' },
    ],
};

function selectDept(chip) {
    // Highlight selected chip
    document.querySelectorAll('.dept-chip').forEach(c => c.classList.remove('selected'));
    chip.classList.add('selected');

    const dept = chip.dataset.dept;
    const doctors = DEPT_DOCTORS[dept] || [];
    const select = document.getElementById('doctorSelect');

    // Populate doctor options
    select.innerHTML = '<option value="" disabled selected>Select a doctor…</option>';
    doctors.forEach(doc => {
        const opt = document.createElement('option');
        opt.value = doc.name;
        opt.textContent = doc.name + '  (' + doc.slots + ')' + (doc.full ? ' — Full' : '');
        if (doc.full) opt.disabled = true;
        select.appendChild(opt);
    });

    // Reveal doctor field
    document.getElementById('doctorField').classList.add('visible');
    select.focus();
}

// Modal open/close
function openModal(time, dept) {
    // Reset state
    document.querySelectorAll('.dept-chip').forEach(c => c.classList.remove('selected'));
    document.getElementById('doctorField').classList.remove('visible');
    document.getElementById('doctorSelect').innerHTML = '<option value="" disabled selected>Select a doctor…</option>';
    document.getElementById('patientId').value = '';

    document.getElementById('modalOverlay').classList.add('open');

    if (time) {
        document.getElementById('slotTime').value = time;
        document.getElementById('modalSub').textContent = 'Slot: ' + time;
    } else {
        document.getElementById('slotTime').value = '';
        document.getElementById('modalSub').textContent = 'New appointment';
    }

    // If called from a slot that knows its dept, pre-select it
    if (dept) {
        const chip = document.querySelector(`.dept-chip[data-dept="${dept}"]`);
        if (chip) selectDept(chip);
    }

    document.getElementById('patientId').focus();
}

function closeModal() {
    document.getElementById('modalOverlay').classList.remove('open');
}
function closeModalOutside(e) {
    if (e.target === document.getElementById('modalOverlay')) closeModal();
}

// Dept tabs
document.querySelectorAll('.dept-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.dept-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
    });
});
