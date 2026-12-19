const studentHome = document.getElementById('dashboardHome');
const studentOptions = document.getElementById('dashboardOptions');
const studentFeatureView = document.getElementById('featureView');
const studentFeatureContent = document.getElementById('featureContent');
const studentBackButton = document.getElementById('backButton');
const studentLogoutButton = document.getElementById('logoutButton');
const studentTasks = [
  ['View classroom reservations','Search confirmed classroom bookings for your section.'],
  ['View section schedule','See your section classes in date and time order.']
];
function studentSafe(value) { return String(value == null ? '' : value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function studentShowLookup(scheduleMode) {
  studentHome.hidden = true;
  studentFeatureView.hidden = false;
  const title = scheduleMode ? 'Section schedule' : 'Classroom reservations';
  studentFeatureContent.innerHTML = '<p class="eyebrow">Student services</p><h3 class="feature-title">'+title+'</h3><p class="feature-copy">Enter your section information to view reservations.</p><form id="studentSearchForm"><label for="studentDepartment">Department</label><input id="studentDepartment" required maxlength="80" placeholder="e.g. Software Engineering"><label for="studentYear">Year</label><select id="studentYear" required><option value="">Select year</option>'+[1,2,3,4,5].map(year=>'<option value="'+year+'">Year '+year+'</option>').join('')+'</select><label for="studentSemester">Semester</label><select id="studentSemester" required><option value="">Select semester</option><option value="1">Semester 1</option><option value="2">Semester 2</option></select><label for="studentSection">Section</label><input id="studentSection" required maxlength="20" placeholder="e.g. 02"><button class="button primary-button" type="submit">View reservations</button></form><div id="studentResults" aria-live="polite"></div>';
  document.getElementById('studentSearchForm').addEventListener('submit', event => {
    event.preventDefault();
    const department=document.getElementById('studentDepartment').value.trim().toLowerCase();
    const year=document.getElementById('studentYear').value;
    const semester=document.getElementById('studentSemester').value;
    const section=document.getElementById('studentSection').value.trim().toLowerCase();
    const matches=reservationData.filter(item=>String(item.department||'').trim().toLowerCase()===department && String(item.year||'')===year && String(item.semester||'')===semester && String(item.section||'').trim().toLowerCase()===section).sort((a,b)=>String(a.date||'').localeCompare(String(b.date||'')) || String(a.startTime||'').localeCompare(String(b.startTime||'')));
    const result=document.getElementById('studentResults');
    if (!matches.length) { result.innerHTML='<p class="empty">No reservations found for this section.</p>'; return; }
    const rows=matches.map(item=>'<tr><td>'+studentSafe(item.date)+'</td><td>'+studentSafe(item.course)+'</td><td>'+studentSafe(item.instructor)+'</td><td>'+studentSafe(item.roomCode||item.room)+'</td><td>'+studentSafe(item.time||(item.startTime||'')+' - '+(item.endTime||''))+'</td></tr>').join('');
    const heading=scheduleMode ? 'Schedule entries' : 'Reservation results';
    result.innerHTML='<div class="summary"><span>'+matches.length+' '+heading.toLowerCase()+'</span><span>'+studentSafe(department)+' · Year '+studentSafe(year)+' · Semester '+studentSafe(semester)+' · Section '+studentSafe(section)+'</span></div><div class="table-wrap"><table><thead><tr><th>Date</th><th>Course</th><th>Instructor</th><th>Classroom</th><th>Time</th></tr></thead><tbody>'+rows+'</tbody></table></div>';
  });
}
function showStudentDashboard() {
  const params=new URLSearchParams(window.location.search);
  currentUserId=params.get('id')||'';
  currentUserName=params.get('name')||'Student';
  dashboardTitle.textContent='Student Dashboard';
  dashboardWelcome.textContent='Welcome, '+currentUserName+'!';
  studentTasks.forEach((task,index)=>{
    const card=document.createElement('button');
    card.type='button'; card.className='dashboard-card';
    card.innerHTML='<h4>'+studentSafe(task[0])+'</h4><p>'+studentSafe(task[1])+'</p><span>Open feature →</span>';
    card.addEventListener('click',()=>studentShowLookup(index===1));
    studentOptions.appendChild(card);
  });
  studentBackButton.addEventListener('click',()=>{studentFeatureView.hidden=true;studentHome.hidden=false;});
  studentLogoutButton.addEventListener('click',()=>{window.location.href='index.html';});
}
showStudentDashboard();
