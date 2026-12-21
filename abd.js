const tasks = [
  ['View available classrooms','Check room type, capacity and current availability.'],
  ['Request a classroom','Submit a reservation request for your section.'],
  ['View class reservations','Look up the schedule for your department and section.']
];
function safe(value) { return String(value == null ? '' : value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function openFeature(render) { dashboardHome.hidden = true; featureView.hidden = false; featureContent.innerHTML = ''; render(); }
function showRooms() {
  const rooms = classroomData.filter(room => room.status === 'Available');
  const rows = rooms.map(room => '<tr><td>'+safe(room.roomCode)+'</td><td>'+safe(room.building)+'</td><td>'+safe(room.type)+'</td><td>'+safe(room.capacity)+'</td><td>'+safe(room.status)+'</td></tr>').join('');
  featureContent.innerHTML = '<p class="eyebrow">Room directory</p><h3 class="feature-title">Available classrooms</h3><p class="feature-copy">'+rooms.length+' room(s) currently available in the sample schedule.</p><div class="table-wrap"><table><thead><tr><th>Room</th><th>Building</th><th>Type</th><th>Capacity</th><th>Status</th></tr></thead><tbody>'+ (rows || '<tr><td colspan="5">No classrooms are currently available.</td></tr>') +'</tbody></table></div>';
}
function showReservationForm() {
  const rooms = classroomData.filter(room => room.status === 'Available');
  const options = rooms.map(room => '<option value="'+safe(room.roomCode)+'">'+safe(room.roomCode)+' · '+safe(room.building)+'</option>').join('');
  featureContent.innerHTML = '<p class="eyebrow">Section request</p><h3 class="feature-title">Request a classroom</h3><p class="feature-copy">Complete the details below. The demo checks room and instructor time conflicts.</p><form id="reservationForm"><label for="course">Course name</label><input id="course" name="course" required maxlength="80" placeholder="e.g. Web Development"><label for="instructor">Instructor name</label><input id="instructor" name="instructor" required maxlength="80" placeholder="Instructor name"><label for="roomCode">Available classroom</label><select id="roomCode" name="roomCode" required><option value="">Select a room</option>'+options+'</select><label for="date">Date</label><input id="date" name="date" type="date" required><label for="startTime">Start time</label><input id="startTime" name="startTime" type="time" required><label for="endTime">End time</label><input id="endTime" name="endTime" type="time" required><label for="department">Department</label><input id="department" name="department" required placeholder="e.g. Software Engineering"><label for="year">Year</label><select id="year" name="year" required><option value="">Select year</option>'+[1,2,3,4,5].map(y=>'<option value="'+y+'">Year '+y+'</option>').join('')+'</select><label for="semester">Semester</label><select id="semester" name="semester" required><option value="">Select semester</option><option value="1">Semester 1</option><option value="2">Semester 2</option></select><label for="section">Section</label><input id="section" name="section" required placeholder="e.g. 02"><button class="button primary-button" type="submit">Submit reservation request</button><p id="reservationMessage" class="message" aria-live="polite"></p></form>';
  const form = document.getElementById('reservationForm');
  const date = document.getElementById('date');
  const now = new Date();
  date.min = [now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const message = document.getElementById('reservationMessage');
    if (data.endTime <= data.startTime) { message.className='message error'; message.textContent='End time must be later than the start time.'; return; }
    if (!classroomData.some(room=>room.roomCode===data.roomCode && room.status==='Available')) { message.className='message error'; message.textContent='That room is not available. Refresh the room list and try again.'; return; }
    const conflict = reservationData.some(item => {
      if (item.date !== data.date) return false;
      const room = item.roomCode || item.room;
      const start = item.startTime || (item.time || '').split(' - ')[0];
      const end = item.endTime || (item.time || '').split(' - ')[1];
      return start && end && data.startTime < end && data.endTime > start && (room === data.roomCode || String(item.instructor || '').toLowerCase() === data.instructor.toLowerCase());
    });
    if (conflict) { message.className='message error'; message.textContent='This room or instructor already has a reservation during that time.'; return; }
    reservationData.push({department:data.department.trim(),year:data.year,semester:data.semester,section:data.section.trim(),date:data.date,course:data.course.trim(),instructor:data.instructor.trim(),room:data.roomCode,roomCode:data.roomCode,time:data.startTime+' - '+data.endTime,startTime:data.startTime,endTime:data.endTime});
    saveReservationData(); message.className='message success'; message.textContent='Reservation request saved in this browser.'; form.reset(); date.min=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
  });
}
function showSectionReservations() {
  featureContent.innerHTML = '<p class="eyebrow">Section schedule</p><h3 class="feature-title">View class reservations</h3><p class="feature-copy">Enter your section information to view its classroom reservations.</p><form id="searchForm"><label for="searchDepartment">Department</label><input id="searchDepartment" required placeholder="e.g. Software Engineering"><label for="searchYear">Year</label><select id="searchYear" required><option value="">Select year</option>'+[1,2,3,4,5].map(y=>'<option value="'+y+'">Year '+y+'</option>').join('')+'</select><label for="searchSemester">Semester</label><select id="searchSemester" required><option value="">Select semester</option><option value="1">Semester 1</option><option value="2">Semester 2</option></select><label for="searchSection">Section</label><input id="searchSection" required placeholder="e.g. 02"><button class="button primary-button" type="submit">Search reservations</button></form><div id="reservationResults" aria-live="polite"></div>';
  document.getElementById('searchForm').addEventListener('submit', event => {
    event.preventDefault();
    const department=document.getElementById('searchDepartment').value.trim().toLowerCase(), year=document.getElementById('searchYear').value, semester=document.getElementById('searchSemester').value, section=document.getElementById('searchSection').value.trim().toLowerCase();
    const results=reservationData.filter(item=>String(item.department||'').toLowerCase()===department && String(item.year||'')===year && String(item.semester||'')===semester && String(item.section||'').toLowerCase()===section).sort((a,b)=>String(a.date).localeCompare(String(b.date)) || String(a.startTime).localeCompare(String(b.startTime)));
    const target=document.getElementById('reservationResults');
    if (!results.length) { target.innerHTML='<p class="empty">No reservations found for this section.</p>'; return; }
    const rows=results.map(item=>'<tr><td>'+safe(item.date)+'</td><td>'+safe(item.course)+'</td><td>'+safe(item.instructor)+'</td><td>'+safe(item.roomCode||item.room)+'</td><td>'+safe(item.time||(item.startTime||'')+' - '+(item.endTime||''))+'</td></tr>').join('');
    target.innerHTML='<div class="summary"><span>'+results.length+' reservation(s) found</span></div><div class="table-wrap"><table><thead><tr><th>Date</th><th>Course</th><th>Instructor</th><th>Room</th><th>Time</th></tr></thead><tbody>'+rows+'</tbody></table></div>';
  });
}
function showDashboard() {
  const params=new URLSearchParams(window.location.search);
  currentUserId=params.get('id')||'';
  currentUserName=params.get('name')||'Class Representative';
  dashboardTitle.textContent='Class Representative Dashboard';
  dashboardWelcome.textContent='Welcome, '+currentUserName+'!';
  tasks.forEach((task,index)=>{
    const card=document.createElement('button'); card.type='button'; card.className='dashboard-card';
    card.innerHTML='<h4>'+safe(task[0])+'</h4><p>'+safe(task[1])+'</p><span>Open task →</span>';
    card.addEventListener('click',()=>openFeature([showRooms,showReservationForm,showSectionReservations][index])); dashboardOptions.appendChild(card);
  });
  backButton.addEventListener('click',()=>{featureView.hidden=true;dashboardHome.hidden=false;});
  logoutButton.addEventListener('click',()=>{window.location.href='index.html';});
}
showDashboard();
