
(function(){
"use strict";
var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- mobile menu ---------- */
var burger = document.getElementById("burger");
var mmenu = document.getElementById("mmenu");
if (burger && mmenu) {
  function setMenu(open){
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    mmenu.classList.toggle("open", open);
    mmenu.setAttribute("aria-hidden", open ? "false" : "true");
    document.body.style.overflow = open ? "hidden" : "";
  }
  burger.addEventListener("click", function(){
    setMenu(burger.getAttribute("aria-expanded") !== "true");
  });
  mmenu.querySelectorAll("a").forEach(function(a){
    a.addEventListener("click", function(){ setMenu(false); });
  });
  document.addEventListener("keydown", function(e){
    if (e.key === "Escape" && mmenu.classList.contains("open")) setMenu(false);
  });
}

/* ---------- reveal on scroll ---------- */
(function reveal(){
  var els = document.querySelectorAll("[data-reveal]");
  if (prefersReduced || !("IntersectionObserver" in window)){
    els.forEach(function(el){ el.classList.add("in"); });
    return;
  }
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if (e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, {threshold: 0.1, rootMargin: "0px 0px -4% 0px"});
  els.forEach(function(el){ io.observe(el); });
})();

/* ---------- count-up stats ---------- */
(function countUps(){
  var els = document.querySelectorAll(".count");
  function countUp(el){
    if (el.dataset.done) return;
    el.dataset.done = "1";
    var target = parseFloat(el.getAttribute("data-target"));
    var fmt = el.getAttribute("data-format") || "int";
    function fmtVal(v){
      if (fmt === "dec") return v.toFixed(1);
      return Math.round(v).toLocaleString("en-US");
    }
    if (prefersReduced){ el.textContent = fmtVal(target); return; }
    var dur = 1400, t0 = null;
    el.textContent = fmtVal(0);
    function frame(t){
      if (!t0) t0 = t;
      var k = Math.min(1, (t - t0) / dur);
      var e = 1 - Math.pow(1 - k, 3);
      el.textContent = fmtVal(target * e);
      if (k < 1) requestAnimationFrame(frame);
      else el.textContent = fmtVal(target);
    }
    requestAnimationFrame(frame);
  }
  if (prefersReduced || !("IntersectionObserver" in window)){
    els.forEach(countUp); return;
  }
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if (e.isIntersecting){ countUp(e.target); io.unobserve(e.target); }
    });
  }, {threshold: 0.4});
  els.forEach(function(el){ io.observe(el); });
})();

/* ---------- review micro-forms: validate + confirm in place ---------- */
(function reviewForms(){
  var forms = document.querySelectorAll(".audit-form");
  if (!forms.length) return;

  function cleanHost(raw){
    var s = (raw || "").trim().toLowerCase();
    s = s.replace(/^https?:\/\//, "").replace(/^www\./, "");
    s = s.split("/")[0].split("?")[0].split("#")[0];
    s = s.replace(/:\d+$/, "").replace(/\.+$/, "");
    return s;
  }
  function isValidHost(s){
    if (!s || /\s/.test(s)) return false;
    if (!/^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/.test(s)) return false;
    var tld = s.slice(s.lastIndexOf(".") + 1);
    return /^[a-z]{2,}$/.test(tld);
  }

  forms.forEach(function(form){
    var input = form.querySelector("input[name='website']");
    var box = form.closest(".audit-box, .final-box");
    var note = box ? box.querySelector(".form-note") : null;
    if (!input || !note) return;
    var original = note.innerHTML;
    note.setAttribute("tabindex", "-1");
    note.setAttribute("aria-live", "polite");

    var reset = document.createElement("button");
    reset.type = "button";
    reset.textContent = "Use a different website";
    reset.style.cssText = "display:none;margin-top:10px;background:none;border:0;border-bottom:1px solid currentColor;padding:0;font:600 11px/1.6 'IBM Plex Mono',monospace;letter-spacing:.08em;color:#274e3c;cursor:pointer";
    note.parentNode.insertBefore(reset, note.nextSibling);

    reset.addEventListener("click", function(){
      form.style.display = "";
      reset.style.display = "none";
      note.style.color = "";
      note.innerHTML = original;
      input.removeAttribute("aria-invalid");
      input.value = "";
      if (emailForm && emailForm.parentNode) emailForm.parentNode.removeChild(emailForm);
      emailForm = null;
      input.focus();
    });

    input.addEventListener("input", function(){
      if (input.getAttribute("aria-invalid") === "true"){
        input.removeAttribute("aria-invalid");
        note.style.color = "";
        note.innerHTML = original;
      }
    });

    function esc(s){
      return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
    }

    function showEmailStep(site){
      emailForm = document.createElement("form");
      emailForm.className = "audit-form";
      emailForm.setAttribute("novalidate", "");
      emailForm.innerHTML =
        '<input type="email" name="email" inputmode="email" autocomplete="email" placeholder="you@yourbusiness.com" aria-label="Your email address" />' +
        '<button class="btn btn-accent" type="submit">Send my review</button>';
      note.parentNode.insertBefore(emailForm, reset);
      var emInput = emailForm.querySelector("input[name='email']");
      var btn = emailForm.querySelector("button");
      emInput.focus();
      emailForm.addEventListener("submit", function(ev){
        ev.preventDefault();
        var em = emInput.value.trim().toLowerCase();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)){
          note.style.color = "#bc3a08";
          note.innerHTML = "<b>That doesn&rsquo;t look like an email address.</b> We need it to send your PDF.";
          emInput.focus();
          emInput.select();
          return;
        }
        note.style.color = "";
        btn.disabled = true;
        btn.textContent = "Scoring your site\u2026";
        fetch("/api/growth-review", {
          method: "POST",
          headers: {"content-type": "application/json"},
          body: JSON.stringify({website: site, email: em})
        }).then(function(r){
          return r.json().then(function(j){ return {status: r.status, body: j}; });
        }).then(function(res){
          if (res.status === 200 && res.body && res.body.ok){
            emailForm.style.display = "none";
            note.innerHTML = "<b>&#10003; Done — your review is on its way to " + esc(em) + ".</b> Your scored PDF lands within the hour. <b>We reply within one business day.</b>";
            reset.style.display = "inline-block";
          } else {
            btn.disabled = false;
            btn.textContent = "Send my review";
            note.style.color = "#bc3a08";
            note.innerHTML = "<b>Something didn&rsquo;t work.</b> " + esc((res.body && res.body.error) || "Please try again in a minute.");
          }
          note.focus();
        }).catch(function(){
          btn.disabled = false;
          btn.textContent = "Send my review";
          note.style.color = "#bc3a08";
          note.innerHTML = "<b>Something didn&rsquo;t work.</b> Check your connection and try again.";
          note.focus();
        });
      });
    }

    var emailForm = null;

    form.addEventListener("submit", function(e){
      e.preventDefault();
      var site = cleanHost(input.value);
      if (!isValidHost(site)){
        input.setAttribute("aria-invalid", "true");
        note.style.color = "#bc3a08";
        note.innerHTML = "<b>That doesn&rsquo;t look like a website address.</b> Try yourbusiness.com &mdash; then we&rsquo;ll take it from there.";
        input.focus();
        input.select();
        return;
      }
      input.removeAttribute("aria-invalid");
      form.style.display = "none";
      note.style.color = "";
      if (input.getAttribute("aria-invalid") === "true"){
        input.removeAttribute("aria-invalid");
        note.style.color = "";
        note.innerHTML = original;
      }
    });

    form.addEventListener("submit", function(e){
      e.preventDefault();
      var site = cleanHost(input.value);
      if (!isValidHost(site)){
        input.setAttribute("aria-invalid", "true");
        note.style.color = "#bc3a08";
        note.innerHTML = "<b>That doesn&rsquo;t look like a website address.</b> Try yourbusiness.com &mdash; then we&rsquo;ll take it from there.";
        input.focus();
        input.select();
        return;
      }
      input.removeAttribute("aria-invalid");
      form.style.display = "none";
      note.style.color = "";
      note.innerHTML = "<b>&#10003; Got it: " + esc(site) + ".</b> Where should we send your scored PDF?";
      showEmailStep(site);
      note.focus();
    });
  });
})();

/* ---------- safety net: never leave content hidden ---------- */
setTimeout(function(){
  document.querySelectorAll("[data-reveal]:not(.in)").forEach(function(el){ el.classList.add("in"); });
  document.querySelectorAll(".count").forEach(function(el){
    if (!el.dataset.done){
      el.dataset.done = "1";
      var target = parseFloat(el.getAttribute("data-target"));
      var fmt = el.getAttribute("data-format") || "int";
      el.textContent = fmt === "dec" ? target.toFixed(1) : Math.round(target).toLocaleString("en-US");
    }
  });
  if (window.__fillChannels) window.__fillChannels();
}, 6000);
})();



(function(){
"use strict";
var overlay=document.getElementById("calcOverlay");
var modal=overlay.querySelector(".calc-modal");
var closeBtn=document.getElementById("calcClose");
var title=document.getElementById("calcTitle");
var tabs=overlay.querySelectorAll(".calc-tabs button");
var panes={roas:document.getElementById("pane-roas"),budget:document.getElementById("pane-budget"),grader:document.getElementById("pane-grader")};
var names={roas:"ROAS Calculator",budget:"Ad-Budget Calculator",grader:"Google Profile Grader"};
var lastFocus=null;
function fmt(n){return "$"+Math.round(n).toLocaleString("en-US");}
function openPane(which){
  tabs.forEach(function(t){var on=t.dataset.pane===which;t.classList.toggle("on",on);t.setAttribute("aria-selected",on?"true":"false");});
  Object.keys(panes).forEach(function(k){panes[k].hidden=(k!==which);});
  title.textContent=names[which];
}
function openCalc(which){
  lastFocus=document.activeElement;
  openPane(which||"roas");
  overlay.hidden=false;
  document.body.style.overflow="hidden";
  closeBtn.focus();
}
function closeCalc(){
  overlay.hidden=true;
  document.body.style.overflow="";
  if(lastFocus&&lastFocus.focus)lastFocus.focus();
}
closeBtn.addEventListener("click",closeCalc);
overlay.addEventListener("click",function(e){if(e.target===overlay)closeCalc();});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!overlay.hidden)closeCalc();});
tabs.forEach(function(t){t.addEventListener("click",function(){openPane(t.dataset.pane);});});
document.querySelectorAll("a.tool").forEach(function(card,idx){
  card.addEventListener("click",function(e){
    e.preventDefault();
    openCalc(idx===1?"budget":(idx===2?"grader":"roas"));
  });
});
function num(id){var v=parseFloat(document.getElementById(id).value);return (isFinite(v)&&v>=0)?v:NaN;}
document.getElementById("roasGo").addEventListener("click",function(){
  var spend=num("roasSpend"),rev=num("roasRev"),out=document.getElementById("roasOut");
  if(isNaN(spend)||isNaN(rev)||spend<=0){out.innerHTML="<b>Enter both numbers</b> — spend above zero, revenue as it is.";return;}
  var roas=rev/spend;
  var verdict=roas>=5?"Strong — this is worth scaling.":(roas>=3?"Solid — there's room to push it higher.":"Leaking — this is exactly what we'd fix first.");
  out.innerHTML="<div class='big'>"+roas.toFixed(1)+"&times; ROAS</div>"
    +"<div>One point of ROAS is worth <b>"+fmt(spend)+"/mo</b> to you.</div>"
    +"<div class='verdict'>"+verdict+"</div>";
});
document.getElementById("budGo").addEventListener("click",function(){
  var job=num("budJob"),close=num("budClose"),leads=num("budLeads"),out=document.getElementById("budOut");
  if(isNaN(job)||isNaN(close)||isNaN(leads)||job<=0||close<=0||close>100||leads<=0){out.innerHTML="<b>Fill all three fields</b> with numbers above zero (close rate 1&ndash;100).";return;}
  var customers=leads*close/100, revenue=customers*job, budget=revenue/5;
  out.innerHTML="<div>"+leads+" leads &times; "+close+"% close rate = <b>"+customers.toFixed(1)+" customers</b></div>"
    +"<div>"+customers.toFixed(1)+" customers &times; "+fmt(job)+" = <b>"+fmt(revenue)+" revenue</b></div>"
    +"<div class='big' style='margin-top:10px'>"+fmt(budget)+"/mo</div>"
    +"<div class='verdict'>Suggested ad budget at a 5&times; ROAS target. Ad spend stays in accounts you own.</div>";
});
var checks=document.getElementById("graderChecks").querySelectorAll("input[type=checkbox]");
function grade(){
  var out=document.getElementById("graderOut"),total=checks.length,done=0,missed=[];
  checks.forEach(function(c){if(c.checked)done++;else missed.push(c.value);});
  var score=Math.round(done/total*100);
  var g=score>=85?"A":(score>=70?"B":(score>=50?"C":"D"));
  var html="<div class='calc-score'>"+score+" / 100 — Grade "+g+"</div>";
  if(missed.length){html+="<div class='verdict'><b>Fix first:</b> "+missed.slice(0,3).join("; ")+".</div>";}
  else{html+="<div class='verdict'>Profile's in great shape — now it's about reviews and posts.</div>";}
  out.innerHTML=html;
}
checks.forEach(function(c){c.addEventListener("change",grade);});
/* back to top */
var toTop=document.getElementById("toTop");
if(toTop){
  var reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function ttToggle(){toTop.classList.toggle("show",window.scrollY>600);}
  window.addEventListener("scroll",ttToggle,{passive:true});
  ttToggle();
  toTop.addEventListener("click",function(){window.scrollTo({top:0,behavior:reduceMotion?"auto":"smooth"});});
}
})();
