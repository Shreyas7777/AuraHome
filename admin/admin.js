const isStaticAdmin = document.body.dataset.mode === 'static';

function switchTab(tabName) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.add('hidden'));
  document.querySelectorAll('.tab-btn').forEach(b => {
    b.classList.remove('border-gray-900', 'text-gray-900', 'font-semibold');
    b.classList.add('border-transparent', 'text-gray-500', 'font-medium');
  });

  document.getElementById('panel-' + tabName).classList.remove('hidden');
  const activeBtn = document.getElementById('tab-' + tabName);
  activeBtn.classList.remove('border-transparent', 'text-gray-500', 'font-medium');
  activeBtn.classList.add('border-gray-900', 'text-gray-900', 'font-semibold');
}

const getStore = (k) => JSON.parse(localStorage.getItem(k) || '[]');
const setStore = (k, v) => localStorage.setItem(k, JSON.stringify(v));

function updateStatus(key, id, newStatus) {
  const list = getStore(key).map(item => item.id === id ? { ...item, status: newStatus } : item);
  setStore(key, list);
  renderAll();
}

function deleteBooking(id) {
  if (!confirm('Delete this booking?')) return;
  setStore('aurahome_bookings', getStore('aurahome_bookings').filter(b => b.id !== id));
  renderAll();
}

function formatList(arr) {
  if (!Array.isArray(arr) || !arr.length) {
    return '<span class="text-gray-400 text-xs">None</span>';
  }
  return arr.map(x => typeof x === 'object' ? `${x.name || x.title || 'Service'}${x.qty ? ` (x${x.qty})` : ''}` : x).join(', ');
}

function renderAll() {
  if (!isStaticAdmin) return;

  const bookings = getStore('aurahome_bookings');
  const quotes = getStore('aurahome_ai_quotes');
  const members = getStore('aurahome_memberships');
  const claims = getStore('aurahome_warranty_claims');

  document.getElementById('kpi-bookings').textContent = bookings.length;
  document.getElementById('kpi-revenue').textContent = '₹' + bookings.reduce((s, b) => s + Number(b.total_amount || 0), 0).toLocaleString('en-IN');
  document.getElementById('kpi-members').textContent = members.filter(m => m.status === 'Active').length;
  document.getElementById('kpi-claims').textContent = claims.filter(c => c.status === 'Pending').length;

  document.getElementById('tbody-bookings').innerHTML = bookings.length ? bookings.map(b => `
    <tr class="hover:bg-gray-50/60">
      <td class="px-5 py-4 align-top">
        <div class="font-semibold">${b.booking_ref}</div>
        <span class="inline-block mt-1 px-2 py-0.5 text-[11px] font-medium rounded-full bg-gray-100 text-gray-700 uppercase">${b.booking_type}</span>
      </td>
      <td class="px-5 py-4 align-top">
        <div class="font-medium">${b.customer_name}</div>
        <div class="text-xs text-gray-500">${b.customer_phone}</div>
        <div class="text-xs text-gray-500 mt-1">${b.address}</div>
      </td>
      <td class="px-5 py-4 align-top max-w-xs">
        <div class="text-xs font-medium">${formatList(b.services)}</div>
        <div class="text-[11px] text-gray-500 mt-1"><b>Prefs:</b> ${formatList(b.preferences)}</div>
      </td>
      <td class="px-5 py-4 align-top">
        <div class="text-xs font-medium">${b.scheduled_slot}</div>
        <div class="flex gap-1.5 mt-1.5">
          <span class="px-2 py-0.5 text-[11px] bg-blue-50 text-blue-700 rounded font-mono">Start: ${b.start_otp}</span>
          <span class="px-2 py-0.5 text-[11px] bg-emerald-50 text-emerald-700 rounded font-mono">End: ${b.end_otp}</span>
        </div>
      </td>
      <td class="px-5 py-4 align-top font-semibold">₹${Number(b.total_amount).toLocaleString('en-IN')}</td>
      <td class="px-5 py-4 align-top">
        <select onchange="updateStatus('aurahome_bookings', ${b.id}, this.value)" class="text-xs border border-gray-300 rounded-lg px-2.5 py-1.5 bg-white">
          ${['Confirmed', 'Pro Assigned', 'On the Way', 'Completed'].map(st => `<option ${b.status === st ? 'selected' : ''}>${st}</option>`).join('')}
        </select>
      </td>
      <td class="px-5 py-4 align-top text-right">
        <button onclick="deleteBooking(${b.id})" class="text-xs text-red-600 hover:text-red-800 font-medium">Delete</button>
      </td>
    </tr>
  `).join('') : '<tr><td colspan="7" class="px-5 py-10 text-center text-gray-400">No bookings yet.</td></tr>';

  document.getElementById('tbody-quotes').innerHTML = quotes.length ? quotes.map(q => `
    <tr>
      <td class="px-5 py-4 font-medium">${q.detected_issue}</td>
      <td class="px-5 py-4 text-emerald-700 font-semibold">${q.estimated_range}</td>
      <td class="px-5 py-4">${q.recommended_service}</td>
      <td class="px-5 py-4 text-xs text-gray-500">${new Date(q.created_at).toLocaleString()}</td>
    </tr>
  `).join('') : '<tr><td colspan="4" class="px-5 py-10 text-center text-gray-400">No AI photo quotes yet.</td></tr>';

  document.getElementById('tbody-memberships').innerHTML = members.length ? members.map(m => `
    <tr>
      <td class="px-5 py-4 font-medium">${m.customer_name}</td>
      <td class="px-5 py-4">${m.plan_name}</td>
      <td class="px-5 py-4 font-semibold">₹${m.price}</td>
      <td class="px-5 py-4">
        <select onchange="updateStatus('aurahome_memberships', ${m.id}, this.value)" class="text-xs border border-gray-300 rounded-lg px-2.5 py-1.5 bg-white">
          <option ${m.status === 'Active' ? 'selected' : ''}>Active</option>
          <option ${m.status === 'Expired' ? 'selected' : ''}>Expired</option>
        </select>
      </td>
    </tr>
  `).join('') : '<tr><td colspan="4" class="px-5 py-10 text-center text-gray-400">No AMC memberships yet.</td></tr>';

  document.getElementById('tbody-warranties').innerHTML = claims.length ? claims.map(c => `
    <tr>
      <td class="px-5 py-4 font-medium">${c.original_service}</td>
      <td class="px-5 py-4 text-gray-600">${c.issue_note}</td>
      <td class="px-5 py-4">
        <select onchange="updateStatus('aurahome_warranty_claims', ${c.id}, this.value)" class="text-xs border border-gray-300 rounded-lg px-2.5 py-1.5 bg-white">
          ${['Pending', 'Scheduled', 'Resolved'].map(st => `<option ${c.status === st ? 'selected' : ''}>${st}</option>`).join('')}
        </select>
      </td>
    </tr>
  `).join('') : '<tr><td colspan="3" class="px-5 py-10 text-center text-gray-400">No warranty claims yet.</td></tr>';
}

if (isStaticAdmin) {
  if (!localStorage.getItem('aurahome_bookings')) {
    localStorage.setItem('aurahome_bookings', JSON.stringify([{
      id: 1001,
      booking_ref: 'AH-DEMO01',
      customer_name: 'Aarav Mehta',
      customer_phone: '+91 98765 43210',
      address: 'Sector 13, Gandhinagar',
      services: [{ name: 'AC Deep Jet Service', qty: 1 }],
      total_amount: 899,
      booking_type: 'express',
      scheduled_slot: 'Today, 4:30 PM',
      preferences: ['Shoe covers', 'No doorbell'],
      start_otp: '4821',
      end_otp: '9034',
      status: 'Pro Assigned',
      created_at: new Date().toISOString()
    }]));
  }
  renderAll();
}