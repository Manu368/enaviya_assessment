function toggleSideNav() {
	$('#sideNav').toggleClass('open');
	$('#sideNavOverlay').toggleClass('show');
}

function setActiveNav(el) {
	$('.side-nav-item').removeClass('active');
	$(el).addClass('active');
	if($(window).width() <= 768) toggleSideNav();
}

function toggleUserDropdown() {
	$('#userDropdown').toggleClass('show');
}
$(document).on('click', function(e) {
	if(!$(e.target).closest('.user-area').length) {
		$('#userDropdown').removeClass('show');
	}
});
let currentYear = 2026;
let currentMonth = 0;
let selectedDate = null;
const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function renderCalendar() {
	$('#calMonth').text(months[currentMonth] + ' ' + currentYear);
	const firstDay = new Date(currentYear, currentMonth, 1).getDay();
	let startDay = (firstDay === 0) ? 6 : firstDay - 1;
	const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
	const daysInPrev = new Date(currentYear, currentMonth, 0).getDate();
	let html = '';
	let dayCount = 1;
	let nextMonthDay = 1;
	for(let w = 0; w < 6; w++) {
		html += '<tr>';
		for(let d = 0; d < 7; d++) {
			const cellIndex = w * 7 + d;
			if(cellIndex < startDay) {
				const prevDay = daysInPrev - startDay + cellIndex + 1;
				html += `<td class="other-month">${prevDay}</td>`;
			} else if(dayCount <= daysInMonth) {
				const isSelected = dayCount === selectedDate;
				html += `
          <td class="${isSelected ? 'today' : ''}"
              onclick="selectDate(event, ${dayCount})">
              ${dayCount}
          </td>
        `;
				dayCount++;
			} else {
				html += `<td class="other-month">${nextMonthDay++}</td>`;
			}
		}
		html += '</tr>';
		if(dayCount > daysInMonth && nextMonthDay > 7) break;
	}
	$('#calendarBody').html(html);
}

function changeMonth(dir) {
	currentMonth += dir;
	if(currentMonth < 0) {
		currentMonth = 11;
		currentYear--;
	}
	if(currentMonth > 11) {
		currentMonth = 0;
		currentYear++;
	}
	selectedDate = null;
	const tooltip = document.getElementById('calendarTooltip');
	if(tooltip) tooltip.style.display = 'none';
	renderCalendar();
}

function selectDate(e, day) {
	const rect = e.target.getBoundingClientRect();
	const parentRect = document.querySelector('.calendar-grid').getBoundingClientRect();
	selectedDate = day;
	renderCalendar();
	const tooltip = document.getElementById('calendarTooltip');
	tooltip.style.display = 'block';
	tooltip.style.top = (rect.top - parentRect.top - 80) + 'px';
	tooltip.style.left = (rect.left - parentRect.left - 110) + 'px';
}
renderCalendar();

function taskClick(el) {
	$(el).css('background', '#fff5f4');
	setTimeout(() => $(el).css('background', ''), 600);
	showToast('Task selected');
}

function switchNewsTab(el) {
	$('.news-tab').removeClass('active');
	$(el).addClass('active');
	const tabName = $(el).text();
	showToast('Switched to: ' + tabName);
}

function newsClick(el) {
	$(el).css('background', '#fff5f4');
	setTimeout(() => $(el).css('background', ''), 600);
}

function kmClick(el) {
	$(el).css('background', '#f0f7ff');
	setTimeout(() => $(el).css('background', ''), 600);
}
const deptDocs = {
	hr: [{
		type: 'pdf',
		label: 'HR Leave & Attendance Policy'
	}, {
		type: 'doc',
		label: 'Child Enrolment & Exit SOP'
	}, {
		type: 'excel',
		label: 'Field Visit & Reporting SOP'
	}, {
		type: 'doc',
		label: 'Emergency Response & Safety'
	}, {
		type: 'pdf',
		label: 'Nutrition & Meal Distribution SOP'
	}, {
		type: 'doc',
		label: 'Emergency Response & Safety'
	}, {
		type: 'pdf',
		label: 'Classroom Activity Planning SOP'
	}, {
		type: 'doc',
		label: 'Incident Reporting & Escalation SOP'
	}, {
		type: 'excel',
		label: 'Monthly Data Collection SOP'
	}, {
		type: 'doc',
		label: 'Emergency Response & Safety'
	}, {
		type: 'pdf',
		label: 'Meal Preparation, Storage SOP'
	}, {
		type: 'doc',
		label: 'Emergency Response & Safety'
	}],
	ops: [{
		type: 'doc',
		label: 'Program Operations Manual'
	}, {
		type: 'pdf',
		label: 'Field Operations Guidelines'
	}, {
		type: 'excel',
		label: 'Weekly Progress Report'
	}, {
		type: 'doc',
		label: 'Volunteer Coordination SOP'
	}, {
		type: 'pdf',
		label: 'Site Visit Checklist'
	}, {
		type: 'doc',
		label: 'Partner Communication Protocol'
	}],
	hs: [{
		type: 'pdf',
		label: 'Health & Safety Policy'
	}, {
		type: 'doc',
		label: 'Emergency Response Plan'
	}, {
		type: 'excel',
		label: 'Incident Tracking Sheet'
	}, {
		type: 'doc',
		label: 'First Aid Procedures'
	}, {
		type: 'pdf',
		label: 'Fire Safety Guidelines'
	}, {
		type: 'doc',
		label: 'Hygiene Standards Manual'
	}],
	fin: [{
		type: 'excel',
		label: 'Budget Template FY2026'
	}, {
		type: 'doc',
		label: 'Expense Reimbursement SOP'
	}, {
		type: 'pdf',
		label: 'Financial Controls Manual'
	}, {
		type: 'excel',
		label: 'Monthly Expense Report'
	}, {
		type: 'doc',
		label: 'Procurement Guidelines'
	}, {
		type: 'pdf',
		label: 'Audit Checklist 2026'
	}],
	csr: [{
		type: 'doc',
		label: 'CSR Annual Report 2025'
	}, {
		type: 'pdf',
		label: 'Community Outreach Plan'
	}, {
		type: 'excel',
		label: 'Beneficiary Tracking Sheet'
	}, {
		type: 'doc',
		label: 'Stakeholder Engagement SOP'
	}, {
		type: 'pdf',
		label: 'Impact Assessment Framework'
	}, {
		type: 'doc',
		label: 'Donor Communication Template'
	}]
};

function renderDeptDocs(dept) {
	const docs = deptDocs[dept] || deptDocs.hr;
	let html = '';
	docs.forEach((doc, i) => {
		let iconImg = './assets/pdf.png';
		if(doc.type === 'doc') {
			iconImg = './assets/doc.png';
		}
		if(doc.type === 'excel') {
			iconImg = './assets/excel.png';
		}
		html += `
      <div class="doc-card" onclick="docClick('${doc.label}')">
        <img src="${iconImg}" alt="${doc.type}" class="doc-img">
        <div class="doc-label">${doc.label}</div>
      </div>
    `;
	});
	$('#deptDocsGrid').html(html);
}

function switchDept(el, dept) {
	$('.dept-list-item').removeClass('active');
	$(el).addClass('active');
	renderDeptDocs(dept);
}

function docClick(name) {
	showToast('Opening: ' + name);
}

function filterDocs(val) {
	if(!val) {
		renderDeptDocs('hr');
		return;
	}
	const all = deptDocs.hr;
	const filtered = all.filter(d => d.label.toLowerCase().includes(val.toLowerCase()));
	let html = '';
	filtered.forEach(doc => {
		let iconClass = 'pdf-icon',
			iconFa = 'fa-file-pdf';
		if(doc.type === 'doc') {
			iconClass = 'doc-icon-blue';
			iconFa = 'fa-file-word';
		}
		if(doc.type === 'excel') {
			iconClass = 'excel-icon';
			iconFa = 'fa-file-excel';
		}
		html += `<div class="doc-card" onclick="docClick('${doc.label}')">
      <div class="doc-icon ${iconClass}"><i class="fas ${iconFa}"></i></div>
      <div class="doc-label">${doc.label}</div>
    </div>`;
	});
	$('#deptDocsGrid').html(html || '<div style="color:#999;font-size:12px;padding:12px;">No documents found.</div>');
}
renderDeptDocs('hr');

function galleryClick(name) {
	showToast('Opening gallery: ' + name);
}

function switchDot(el, idx) {
	$('.gallery-dots span').removeClass('active');
	$(el).addClass('active');
}

function quickCardClick(name) {
	showToast('Navigating to: ' + name);
}

function openModal(type) {
	$('#modalExport').toggle(type === 'export');
	$('#modalEvent').toggle(type === 'event');
	$('#modalOverlay').addClass('show');
}

function closeModal() {
	$('#modalOverlay').removeClass('show');
}
$('#modalOverlay').on('click', function(e) {
	if($(e.target).is('#modalOverlay')) closeModal();
});

function showToast(msg) {
	const id = 'toast_' + Date.now();
	const toast = $(`<div id="${id}" style="background:#333;color:#fff;padding:8px 18px;border-radius:6px;font-size:12px;margin-bottom:8px;animation:fadeInUp 0.25s ease;box-shadow:0 2px 8px rgba(0,0,0,0.2);white-space:nowrap;">${msg}</div>`);
	$('#toastContainer').append(toast);
	setTimeout(() => toast.remove(), 2400);
}
$(window).on('scroll', function() {
	if($(this).scrollTop() > 300) $('#scrollTopBtn').addClass('visible');
	else $('#scrollTopBtn').removeClass('visible');
});

function handleGlobalSearch(val) {
	if(val.length > 2) {
		showToast('Searching for: "' + val + '"...');
	}
}
$('<style>.fadeInUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}</style>').appendTo('head');
$('<style>@keyframes fadeInUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}</style>').appendTo('head');