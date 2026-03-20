// HandSpeak AI — Patients JS
let allPatients = [];

async function loadPatients() {
  try {
    const data = await apiCall('/patients');
    allPatients = data.patients || [];
    renderPatients(allPatients);
    document.getElementById('ptTotal').textContent = allPatients.length;
    document.getElementById('ptActive').textContent = allPatients.filter(p => p.status === 'active').length;
    document.getElementById('ptCritical').textContent = allPatients.filter(p => p.status === 'critical').length;
    document.getElementById('statPatients').textContent = allPatients.length;
  } catch (e) {
    renderPatients([]);
  }
}

function renderPatients(patients) {
  const tbody = document.getElementById('patientsBody');
  if (patients.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:var(--text-muted);padding:2rem">No patients found.</td></tr>';
    return;
  }
  tbody.innerHTML = patients.map(p => `
    <tr>
      <td><span class="badge badge-teal">${p.patientId || p.id?.slice(-6) || 'N/A'}</span></td>
      <td><strong>${p.name}</strong></td>
      <td>${p.age}</td>
      <td>${p.mobile}</td>
      <td>${p.medicalHistory?.[0]?.condition || p.notes?.slice(0,30) || '—'}</td>
      <td><span class="badge ${p.status === 'active' ? 'badge-teal' : p.status === 'critical' ? 'badge-danger' : 'badge-gold'}">${p.status || 'active'}</span></td>
      <td>
        <div style="display:flex;gap:0.4rem">
          <button onclick="viewPatient('${p._id || p.id}')" style="background:none;border:1px solid var(--card-border);color:var(--teal);padding:4px 10px;border-radius:6px;cursor:pointer;font-size:0.8rem">👁 View</button>
          <button onclick="deletePatient('${p._id || p.id}')" style="background:none;border:1px solid rgba(239,68,68,0.3);color:#fca5a5;padding:4px 10px;border-radius:6px;cursor:pointer;font-size:0.8rem">🗑</button>
        </div>
      </td>
    </tr>
  `).join('');
}

function filterPatients() {
  const q = document.getElementById('patientSearch').value.toLowerCase();
  const filtered = allPatients.filter(p =>
    p.name?.toLowerCase().includes(q) ||
    p.mobile?.includes(q) ||
    p.patientId?.toLowerCase().includes(q)
  );
  renderPatients(filtered);
}

function openPatientModal() {
  document.getElementById('patientModal').classList.remove('hidden');
  document.getElementById('ptError').classList.add('hidden');
}

function closePatientModal() {
  document.getElementById('patientModal').classList.add('hidden');
}

async function savePatient(e) {
  e.preventDefault();
  const btn = document.getElementById('savePtBtn');
  btn.disabled = true;
  btn.innerHTML = '<div class="spinner"></div> Saving...';

  const data = {
    name: document.getElementById('ptName').value,
    age: parseInt(document.getElementById('ptAge').value),
    gender: document.getElementById('ptGender').value,
    bloodGroup: document.getElementById('ptBlood').value,
    mobile: document.getElementById('ptMobile').value,
    email: document.getElementById('ptEmail').value,
    address: document.getElementById('ptAddress').value,
    city: document.getElementById('ptCity').value,
    state: document.getElementById('ptState').value,
    ward: document.getElementById('ptWard').value,
    doctorAssigned: document.getElementById('ptDoctor').value,
    communicationType: document.getElementById('ptCommType').value,
    status: document.getElementById('ptStatus').value,
    notes: document.getElementById('ptNotes').value,
    emergencyContact: {
      name: document.getElementById('ptEcName').value,
      mobile: document.getElementById('ptEcMobile').value
    }
  };

  try {
    await apiCall('/patients', 'POST', data);
    showToast('Patient registered successfully! 🎉', 'success');
    closePatientModal();
    loadPatients();
    // Reset form
    e.target.reset();
  } catch (err) {
    document.getElementById('ptError').textContent = err.message;
    document.getElementById('ptError').classList.remove('hidden');
  }
  btn.disabled = false;
  btn.innerHTML = '💾 Register Patient';
}

async function deletePatient(id) {
  if (!confirm('Delete this patient record?')) return;
  try {
    await apiCall('/patients/' + id, 'DELETE');
    showToast('Patient removed', 'success');
    loadPatients();
  } catch (e) {
    showToast('Error: ' + e.message, 'error');
  }
}

function viewPatient(id) {
  const p = allPatients.find(pt => (pt._id || pt.id) === id);
  if (!p) return;
  const info = `
    <div style="line-height:2">
      <b>Name:</b> ${p.name}<br>
      <b>Age/Gender:</b> ${p.age} / ${p.gender || 'N/A'}<br>
      <b>Blood Group:</b> ${p.bloodGroup || 'Unknown'}<br>
      <b>Mobile:</b> ${p.mobile}<br>
      <b>Email:</b> ${p.email || 'N/A'}<br>
      <b>Address:</b> ${p.address || 'N/A'}, ${p.city || ''}, ${p.state || ''}<br>
      <b>Ward:</b> ${p.ward || 'N/A'}<br>
      <b>Doctor:</b> ${p.doctorAssigned || 'N/A'}<br>
      <b>Communication:</b> ${p.communicationType || 'normal'}<br>
      <b>Status:</b> ${p.status}<br>
      <b>Emergency Contact:</b> ${p.emergencyContact?.name || 'N/A'} - ${p.emergencyContact?.mobile || ''}<br>
      <b>Notes:</b> ${p.notes || 'None'}<br>
    </div>
  `;
  showModal('Patient Details — ' + p.name, info);
}

function showModal(title, content) {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `
    <div class="modal">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1.5rem">
        <h3>${title}</h3>
        <button onclick="this.closest('.modal-overlay').remove()" style="background:none;border:none;color:var(--text-muted);font-size:1.5rem;cursor:pointer">✕</button>
      </div>
      ${content}
    </div>`;
  document.body.appendChild(overlay);
}

function exportPatients() {
  if (allPatients.length === 0) { showToast('No patients to export', 'warning'); return; }
  const headers = ['Patient ID', 'Name', 'Age', 'Gender', 'Mobile', 'Email', 'City', 'Doctor', 'Status'];
  const rows = allPatients.map(p => [
    p.patientId || p.id?.slice(-6) || '',
    p.name, p.age, p.gender || '', p.mobile, p.email || '', p.city || '', p.doctorAssigned || '', p.status || 'active'
  ]);
  const csv = [headers, ...rows].map(r => r.map(v => `"${v}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'handspeak_patients.csv'; a.click();
  URL.revokeObjectURL(url);
  showToast('Patient data exported!', 'success');
}
