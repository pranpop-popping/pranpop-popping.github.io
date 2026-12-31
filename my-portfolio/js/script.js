(function(){
  var stage=document.getElementById('stage');
  var burger=document.getElementById('burger');
  var menu=document.getElementById('menu');
  var panelWrap=document.getElementById('panelWrap');
  var panelContent=document.getElementById('panelContent');
  var panelClose=document.getElementById('panelClose');

  var panels={
    about: `
      <p class="panel-kicker">Profile · Education · Experience</p>
      <h2 class="panel-title" id="panelTitle">Curious about what technology can make possible.</h2>
      <p class="panel-copy">I'm Pranchal Sahu, a second-year Computer Science and Engineering student specializing in Data Science at Kalinga Institute of Industrial Technology (KIIT), Bhubaneswar. I'm interested in robotic process automation and agentic AI. Through hands-on bootcamps and workshops, I've explored how AI agents, automations and human approval steps can work together to solve practical problems in areas such as healthcare and invoice processing. I also bring strengths in communication, event management, social media management, video editing and photography.</p>
      <div class="panel-grid">
        <article class="panel-card"><h3>Education</h3><p>B.Tech in Computer Science Engineering · Data Science specialization<br> Kalinga Institute of Industrial Technology (KIIT), Bhubaneswar, Odisha<br>Expected graduation: 2029</p></article>
        <article class="panel-card"><h3>Experience</h3><p><strong>Student Ambassador — CampusCrew</strong><br>Representing CampusCrew as a student ambassador.</p></article>
        <article class="panel-card"><h3>Languages</h3><p>English and Hindi.</p></article>
        <article class="panel-card"><h3>Interests</h3><p>Agentic AI, robotic process automation, practical AI workflows, data analytics and collaborative technology projects.</p></article>
      </div>
      <p class="panel-kicker" style="margin-top:30px">Certifications & workshops</p>
      <div class="panel-grid">
        <article class="panel-card"><h3>Maestrova Bootcamp</h3><p>Certificate of Completion · USC-KIIT · November 2026</p></article>
        <article class="panel-card"><h3>Automatrix 3.0 Maestro Workshop</h3><p>Certificate of Participation · USC KIIT · October 2026</p></article>
        <article class="panel-card"><h3>Gemini Certified Student</h3><p>University and K12 certifications · Google for Education · December 2026</p></article>
        <article class="panel-card"><h3>Google AI Educator Series for India</h3><p>Certificate of Attendance · Google for Education · December 2026</p></article>
        <article class="panel-card"><h3>TCS iON Career Edge — Young Professional</h3><p>Tata Consultancy Services · December 2026</p></article>
        <article class="panel-card"><h3>NIVION Git & GitHub Workshop</h3><p>Certificate of Participation · TIT Excellence Bhopal, powered by Unstop · December 2026</p></article>
      </div>`,
    skills: `
      <p class="panel-kicker">Technical toolkit</p>
      <h2 class="panel-title" id="panelTitle">Tools I use and areas I explore.</h2>
      <p class="panel-copy">My toolkit spans programming, automation platforms, AI integrations and deployment tools. These are the technologies and areas listed in my current resume.</p>
      <div class="panel-grid">
        <article class="panel-card"><h3>Programming languages</h3><p>C · Java · Python · SQL</p></article>
        <article class="panel-card"><h3>Automation & RPA</h3><p>UiPath Studio · Maestro (BPMN) · AI Agents · Apps · Data Fabric · Context Grounding</p></article>
        <article class="panel-card"><h3>AI & integrations</h3><p>Google Gemini API · Google AI Studio</p></article>
        <article class="panel-card"><h3>Tools & deployment</h3><p>Git · GitHub · VS Code · Vercel · Netlify</p></article>
        <article class="panel-card"><h3>Additional skills</h3><p>Data analytics with Power BI · Prompt engineering</p></article>
      </div>`,
    projects: `
      <p class="panel-kicker">Selected projects</p>
      <h2 class="panel-title" id="panelTitle">Automation built around real workflows.</h2>
      <p class="panel-copy">A selection of bootcamp and project-challenge work, plus a data analytics project. The descriptions below reflect the work documented in my resume.</p>
      <div class="panel-grid">
        <article class="panel-card"><h3>Invoice Processing Flow</h3><p><strong>Prompt to Project Bootcamp</strong><br>UiPath Maestro · AI Agents · Data Fabric · Gmail<br><br>Gmail-triggered invoice workflow that prepares extracted data for purchase-order lookup in Data Fabric. A Discrepancy Investigation Agent reports mismatches and recommends escalation. Escalated cases go through a human Approve/Reject form, and an agent drafts HTML email replies.</p></article>
        <article class="panel-card"><h3>Patient Assistance System</h3><p><strong>Maestrova Bootcamp</strong><br>UiPath Maestro · AI Agents · Apps · RPA<br><br>Healthcare support workflow combining Query Assistance and Severity Analysis agents with context grounding, an Email Generation Agent, an RPA email workflow and a Doctor Approval app. Orchestrated using BPMN in UiPath Maestro.</p></article>
        <article class="panel-card"><h3>Customer Complaint Prioritization System</h3><p><strong>Maestrova Bootcamp</strong><br>UiPath Studio · Maestro · AI Agents<br><br>Complaint assessment solution combining context-grounded AI agents with an Action App, RPA automation and Maestro orchestration.</p></article>
        <article class="panel-card"><h3>Purchase Request & Approval</h3><p><strong>UiPath Student Community Project Challenge · In progress</strong><br>UiPath Maestro Flow<br><br>Approval automation designed to validate request fields and vendor details, check budget tiers, auto-approve standard requests or pause for reviewer approval, and record the status in a register.</p></article>
        <article class="panel-card"><h3>Sales Dashboard</h3><p><strong>Data Analytics</strong><br>Power BI<br><br>Dashboard project analysing sales orders, profit, product categories and customer data.</p></article>
      </div>`,
    contact: `
      <p class="panel-kicker">Contact</p>
      <h2 class="panel-title" id="panelTitle">Let's connect and build something useful.</h2>
      <p class="panel-copy">I'm interested in connecting with people working on agentic AI, automation, data and collaborative technology projects. Reach me through the channels below.</p>
      <div class="panel-grid">
        <article class="panel-card"><h3>Email</h3><p>sahupranchal@gmail.com</p><a class="panel-link" href="mailto:sahupranchal@gmail.com">Send an email</a><button type="button" class="panel-link" data-copy="sahupranchal@gmail.com">Copy email</button></article>
        <article class="panel-card"><h3>GitHub</h3><p>github.com/pranpop-popping</p><a class="panel-link" href="https://github.com/pranpop-popping" target="_blank" rel="noopener noreferrer">View GitHub</a></article>
        <article class="panel-card"><h3>LinkedIn</h3><p>linkedin.com/in/pranchal-sahu-782b36365</p><a class="panel-link" href="https://www.linkedin.com/in/pranchal-sahu-782b36365" target="_blank" rel="noopener noreferrer">Connect on LinkedIn</a></article>
        <article class="panel-card"><h3>Location</h3><p>Bhubaneswar, Odisha, India</p></article>
      </div>
      <a class="panel-link" href="assets/resume.pdf" download>Download my resume</a>`
  };

  function setMenu(open){
    stage.classList.toggle('is-open',open);
    burger.setAttribute('aria-expanded',open?'true':'false');
    burger.setAttribute('aria-label',open?'Close menu':'Open menu');
    menu.setAttribute('aria-hidden',open?'false':'true');
  }
  var lastFocus=null;
  function openPanel(name){
    if(!panels[name]) return;
    var a=document.activeElement;
    if(!panelWrap.classList.contains('is-visible')) lastFocus=menu.contains(a)?burger:a;
    setMenu(false);
    panelContent.innerHTML=panels[name];
    panelWrap.classList.add('is-visible');
    panelWrap.setAttribute('aria-hidden','false');
    document.body.classList.add('panel-open');
    panelWrap.scrollTop=0;
    panelClose.parentNode.scrollTop=0;
    panelClose.focus();
  }
  function closePanel(){
    if(location.hash) history.replaceState(null,'',location.pathname+location.search);
    hidePanel();
  }
  function hidePanel(){
    if(!panelWrap.classList.contains('is-visible')) return;
    panelWrap.classList.remove('is-visible');
    panelWrap.setAttribute('aria-hidden','true');
    document.body.classList.remove('panel-open');
    if(lastFocus) lastFocus.focus();
  }

  burger.addEventListener('click',function(){setMenu(!stage.classList.contains('is-open'));});
  document.addEventListener('click',function(e){
    var trigger=e.target.closest('[data-panel]');
    if(trigger){e.preventDefault();var name=trigger.getAttribute('data-panel');
      if(location.hash==='#'+name) openPanel(name); else location.hash=name;}
    if(e.target.closest('.brand')){e.preventDefault();setMenu(false);closePanel();}
    var copy=e.target.closest('[data-copy]');
    if(copy){
      var done=function(t){copy.textContent=t;};
      if(navigator.clipboard) navigator.clipboard.writeText(copy.getAttribute('data-copy')).then(function(){done('Email copied');},function(){done('Copy failed');});
      else done('Copy failed');
    }
  });
  panelClose.addEventListener('click',closePanel);
  panelWrap.addEventListener('click',function(e){if(e.target===panelWrap)closePanel();});
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape'){closePanel();setMenu(false);}
    if(e.key==='Tab'&&panelWrap.classList.contains('is-visible')){
      var f=panelWrap.querySelectorAll('a[href],button'),first=f[0],last=f[f.length-1];
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
      else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
    }
  });
  menu.addEventListener('click',function(e){if(e.target.closest('a'))setMenu(false);});
  window.addEventListener('resize',function(){if(innerWidth/innerHeight>1.1)setMenu(false);});
  function route(){
    var name=location.hash.slice(1);
    if(panels.hasOwnProperty(name)) openPanel(name); else hidePanel();
  }
  window.addEventListener('hashchange',route);
  route();
  var v=document.querySelector('.plate-video');
  if(v){var p=v.play&&v.play();if(p&&p.catch)p.catch(function(){});}
})();
