/* How To Close — 24-Question DISC Sales Test Engine (Zero Login, Instant Results) */
(function () {
  "use strict";

  var QUESTIONS = [
    {q:"When starting something new, I usually…", o:[
      ["Get everyone excited about the idea","I"],["Research it and plan properly first","C"],
      ["Take charge and get moving","D"],["Make sure everyone is comfortable and included","S"]]},
    {q:"Other people would describe me as…", o:[
      ["Calm and dependable","S"],["Bold and direct","D"],
      ["Precise and thoughtful","C"],["Outgoing and enthusiastic","I"]]},
    {q:"When making an important decision, I rely most on…", o:[
      ["The facts and evidence","C"],["How it affects the people involved","S"],
      ["My gut feel and the energy around it","I"],["The outcome — what gets the best result fastest","D"]]},
    {q:"In a disagreement, I tend to…", o:[
      ["Address it head-on and say what I think","D"],["Keep the peace and find common ground","S"],
      ["Use humour and talk it through","I"],["Stick to the facts and stay logical","C"]]},
    {q:"My ideal workday involves…", o:[
      ["Deep focus on getting things right","C"],["Variety, people and new conversations","I"],
      ["A steady routine with a team I trust","S"],["Challenges to tackle and targets to hit","D"]]},
    {q:"My communication style is best described as…", o:[
      ["Warm and expressive","I"],["Short, sharp and to the point","D"],
      ["Patient and a good listener","S"],["Clear, detailed and accurate","C"]]},
    {q:"Under pressure, I become…", o:[
      ["More demanding and impatient","D"],["More talkative and scattered","I"],
      ["Quieter and more withdrawn","S"],["More critical and focused on detail","C"]]},
    {q:"When I set a goal, what matters most is…", o:[
      ["That it's achievable without upsetting the balance","S"],["That it's challenging and worth winning","D"],
      ["That it's exciting and I can share it with others","I"],["That it's measurable and well thought through","C"]]},
    {q:"In a meeting, I'm most likely to…", o:[
      ["Ask the detailed questions others miss","C"],["Push for a decision and next steps","D"],
      ["Lighten the mood and get people talking","I"],["Make sure everyone's voice is heard","S"]]},
    {q:"The feedback I value most is…", o:[
      ["Recognition in front of others","I"],["Honest, direct and brief","D"],
      ["Specific, evidence-based and private","C"],["Kind, supportive and reassuring","S"]]},
    {q:"When plans suddenly change, I…", o:[
      ["Adapt quickly and take control","D"],["Feel unsettled and need time to adjust","S"],
      ["Want to understand the reasons and details","C"],["Roll with it — change can be exciting","I"]]},
    {q:"My attitude to risk is…", o:[
      ["Calculated — I check the numbers first","C"],["Bold — no risk, no reward","D"],
      ["Optimistic — it'll probably work out","I"],["Cautious — I prefer the safe, proven path","S"]]},
    {q:"In a team, my natural role is…", o:[
      ["The supporter who keeps everyone steady","S"],["The motivator who lifts the energy","I"],
      ["The quality checker who spots the errors","C"],["The driver who pushes us to the result","D"]]},
    {q:"I pay the most attention to…", o:[
      ["Results and the bottom line","D"],["People's feelings and reactions","I"],
      ["Accuracy and getting the details right","C"],["Harmony and how the team is coping","S"]]},
    {q:"At a social event, you'll find me…", o:[
      ["In a deep one-on-one conversation","S"],["Working the room, meeting everyone","I"],
      ["Talking business and opportunities","D"],["Observing first, joining in when comfortable","C"]]},
    {q:"When solving a problem, I first…", o:[
      ["Analyse the data and find the root cause","C"],["Act fast and fix it as I go","D"],
      ["Talk it out with others for ideas","I"],["Consider how the solution affects everyone","S"]]},
    {q:"What frustrates me most is…", o:[
      ["Indecision and people wasting time","D"],["Being ignored or left out","I"],
      ["Conflict and sudden upheaval","S"],["Sloppiness and careless mistakes","C"]]},
    {q:"My leadership style is…", o:[
      ["Leading by example with clear standards","C"],["Inspiring people with a vision","I"],
      ["Supportive — I develop and look after my people","S"],["Decisive — I set the direction and expect pace","D"]]},
    {q:"My natural pace is…", o:[
      ["Fast — I like to keep things moving","D"],["Steady — consistent and unhurried","S"],
      ["Energetic — bursts of enthusiasm","I"],["Deliberate — I think before I act","C"]]},
    {q:"Success to me means…", o:[
      ["Being recognised and making an impact on people","I"],["Achieving goals and being in control of my future","D"],
      ["Security, stability and a life in balance","S"],["Mastery — doing things properly and well","C"]]},
    {q:"When someone is talking to me, I…", o:[
      ["Listen patiently and let them finish","S"],["Ask probing questions to understand fully","C"],
      ["Jump in with ideas and stories of my own","I"],["Cut to the point — what's the bottom line?","D"]]},
    {q:"How I plan my week…", o:[
      ["Detailed lists, systems and priorities","C"],["Around people — calls, meetings, catch-ups","I"],
      ["A consistent routine I can rely on","S"],["Targets first, everything else fits around them","D"]]},
    {q:"When someone is selling to me, I'm convinced by…", o:[
      ["A clear result and a confident close","D"],["Trust, patience and no pressure","S"],
      ["Proof, specifics and time to think","C"],["Energy, stories and social proof","I"]]},
    {q:"The strength I'm proudest of is…", o:[
      ["My loyalty and reliability","S"],["My drive to get results","D"],
      ["My attention to quality and detail","C"],["My ability to connect with anyone","I"]]}
  ];

  var PROFILES = {
    D:{name:"Dominance", title:"The Driver", color:"var(--disc-d)", hex:"#C84316",
      tagline:"Direct, decisive and results-driven",
      summary:"You are wired for results. You think fast, decide faster and would rather act and adjust than wait for perfect information. Challenges energise you, and people look to you when something needs to get done.",
      strengths:["<strong>Decisive</strong> — you make the call while others are still weighing options","<strong>Results-focused</strong> — you keep your eye on the outcome, not the activity","<strong>Confident under pressure</strong> — setbacks make you push harder, not fold","<strong>Direct communicator</strong> — people always know where they stand with you"],
      watchouts:["Impatience — you can steamroll slower, more considered people","Bluntness that lands as harsh, even when you don't mean it","Skipping detail and process in the rush to act","Taking control of conversations (and meetings) by default"],
      selling:"You sell with confidence and pace. You're comfortable asking for the sale, handling objections head-on and closing — the parts many salespeople avoid. Your risk is pitching before you've properly discovered: slow down, ask more questions, and let the customer feel heard before you drive to the close.",
      motivators:"<strong>Motivated by:</strong> winning, autonomy, challenge and visible results. <strong>Drained by:</strong> micromanagement, slow processes, indecision and being told what to do.",
      doList:["Get to the point quickly","Give options and let them choose","Focus on results and outcomes","Be confident and direct"],
      avoidList:["Rambling or over-explaining","Wasting their time with small talk first","Being vague about next steps","Taking their directness personally"],
      growth:"Your biggest lever is <strong>listening before leading</strong>. In your next sales conversation, ask three genuine discovery questions before you present anything — and let the silence do the work after you ask for the sale. You'll close just as fast, with far fewer objections."},
    I:{name:"Influence", title:"The Connector", color:"var(--disc-i)", hex:"#B45309",
      tagline:"Outgoing, enthusiastic and persuasive",
      summary:"You are wired for people. You bring energy into every room, build rapport in minutes and sell the vision before you've even opened the brochure. Relationships are your superpower.",
      strengths:["<strong>Natural rapport</strong> — people like and trust you quickly","<strong>Persuasive storyteller</strong> — you make ideas feel exciting and possible","<strong>Optimistic energy</strong> — your enthusiasm is contagious in a team","<strong>Adaptable</strong> — you read a room and adjust on the fly"],
      watchouts:["Talking more than you listen in sales conversations","Over-promising in the excitement of the moment","Losing focus on follow-up, paperwork and detail","Taking rejection personally and avoiding tough conversations"],
      selling:"You sell through connection. Customers buy your energy and belief as much as the product, and your stories and social proof do heavy lifting. Your risk is a great conversation that never becomes a decision: build structure around your charisma — qualify properly, summarise the value, and ask for the close while the energy is high.",
      motivators:"<strong>Motivated by:</strong> recognition, social connection, variety and being liked. <strong>Drained by:</strong> isolation, rigid routine, detailed paperwork and cold, formal environments.",
      doList:["Bring energy and warmth","Share stories and social proof","Recognise their ideas publicly","Keep it conversational and upbeat"],
      avoidList:["Drowning them in data and detail","Being cold, formal or dismissive","Shooting down ideas without discussion","Long stretches of solo, repetitive work"],
      growth:"Your biggest lever is <strong>structure behind the charisma</strong>. Before your next sales conversation, write down your three discovery questions and your closing question. Energy gets you in the door — structure gets the signature."},
    S:{name:"Steadiness", title:"The Supporter", color:"var(--disc-s)", hex:"#0F766E",
      tagline:"Calm, loyal and dependable",
      summary:"You are wired for trust. You're the steady hand people rely on — patient, loyal and consistent. You build deep, long-term relationships because people feel genuinely looked after by you.",
      strengths:["<strong>Deep trust-builder</strong> — customers stay with you for the long term","<strong>Patient listener</strong> — people open up to you and tell you the real problem","<strong>Consistent and reliable</strong> — you do what you said you'd do","<strong>Calm under pressure</strong> — you stabilise tense situations"],
      watchouts:["Avoiding the close because you don't want to pressure anyone","Saying yes to keep the peace, then feeling overloaded","Resisting change even when it's needed","Holding back your opinion until frustration builds"],
      selling:"You sell through trust and service. Customers feel safe with you, tell you the truth about their situation, and rarely feel 'sold to' — which makes your retention and referrals excellent. Your risk is leaving decisions open-ended: a clear, gentle close is not pressure, it's helping. Ask for the next step and set a date.",
      motivators:"<strong>Motivated by:</strong> security, appreciation, harmony and helping others succeed. <strong>Drained by:</strong> conflict, sudden change, high-pressure environments and feeling unappreciated.",
      doList:["Be patient and give them time","Explain changes step by step","Show genuine appreciation","Follow through on every promise"],
      avoidList:["Rushing them into a decision","Springing sudden changes","High-pressure tactics","Putting them on the spot publicly"],
      growth:"Your biggest lever is <strong>asking for the decision</strong>. Try this close: “Based on everything you've told me, this is the right fit. Shall we lock in a start date?” Calm, clear and kind — exactly your style, with a decision attached."},
    C:{name:"Conscientiousness", title:"The Analyst", color:"var(--disc-c)", hex:"#1D4ED8",
      tagline:"Precise, analytical and quality-focused",
      summary:"You are wired for quality. You think before you speak, check before you commit and hold yourself to a high standard. When you say something will work, people believe you — because you've done the homework.",
      strengths:["<strong>Thorough and prepared</strong> — you know your product inside out","<strong>Credible</strong> — your facts and logic build serious trust","<strong>Quality-focused</strong> — errors and shortcuts don't get past you","<strong>Objective</strong> — you stay logical when others get emotional"],
      watchouts:["Analysis paralysis — waiting for perfect information","Over-explaining detail the customer didn't ask for","Sounding critical or cold when you're just being precise","Avoiding the close until every question is answered"],
      selling:"You sell through expertise. Your preparation, comparisons and evidence convince logical buyers and dismantle vague competitor claims. Your risk is selling to the head while the heart decides: connect your facts to the customer's feelings and outcomes, tell the story behind the numbers, and be willing to close before you've covered every last detail.",
      motivators:"<strong>Motivated by:</strong> accuracy, mastery, clear expectations and doing things properly. <strong>Drained by:</strong> chaos, vague instructions, being rushed and public criticism of their work.",
      doList:["Provide facts, specifics and evidence","Give them time to analyse","Be precise and well prepared","Put agreements in writing"],
      avoidList:["Hype, exaggeration and vague claims","Rushing them for an answer","Surprises and last-minute changes","Criticising their work in front of others"],
      growth:"Your biggest lever is <strong>selling the outcome, not just the evidence</strong>. For every fact you present, add one sentence: “…which means for you…” — then ask for the decision. Logic justifies the purchase; emotion makes it."}
  };

  var BLENDS = {
    DI:"A fast-moving, people-powered driver. You lead with results and bring the room with you — decisive, charismatic and hard to slow down. Your challenge is patience: not everyone processes at your speed.",
    DS:"A determined but steady operator. You push for results without burning relationships, combining drive with loyalty. Your challenge is speaking up sooner when something isn't right.",
    DC:"A strategic, no-nonsense achiever. You want the result and you want it done properly — direct, analytical and self-reliant. Your challenge is warmth: people buy from people, not just logic.",
    ID:"An energetic persuader with a competitive streak. You win people over, then drive them to a decision. Your challenge is follow-through on the details after the excitement fades.",
    IS:"A warm, people-first connector. You build genuine relationships and make everyone feel included. Your challenge is the tough conversation — asking for the sale and handling conflict directly.",
    IC:"An engaging communicator with a thoughtful streak. You connect easily but also care about getting it right. Your challenge is deciding faster instead of gathering one more opinion.",
    SD:"A calm, quietly determined achiever. You're patient and loyal, but there's real steel underneath when something matters. Your challenge is asserting yourself earlier rather than accommodating by default.",
    SI:"A supportive, friendly team player. People trust you and enjoy working with you, and your consistency backs it up. Your challenge is urgency — creating momentum instead of waiting for it.",
    SC:"A careful, dependable professional. You're methodical, loyal and quality-driven — the person who makes sure nothing falls through the cracks. Your challenge is embracing change and visibility.",
    CD:"An analytical problem-solver with drive. You dissect the facts, then act decisively on what you find. Your challenge is flexibility when the data is incomplete.",
    CI:"A thoughtful communicator. You balance precision with people skills, explaining complex things in a way others actually enjoy. Your challenge is confidence — trusting your preparation and speaking up.",
    CS:"A precise, steady professional. You're systematic, patient and committed to doing things properly. Your challenge is pace — sometimes good and done beats perfect and pending."
  };

  var SELL_TO = {
    D:{tag:"Wants results, fast", tips:["Get to the point in the first minute","Lead with outcomes and the bottom line","Offer options and let them decide","Be confident — match their pace, don't ramble"]},
    I:{tag:"Wants to feel excited", tips:["Bring energy, stories and social proof","Sell the vision and how it will feel","Keep detail light; keep it conversational","Close while enthusiasm is high"]},
    S:{tag:"Wants trust and security", tips:["Slow down — never rush or pressure","Explain the process step by step","Reassure with support and guarantees","Follow up gently and consistently"]},
    C:{tag:"Wants proof and accuracy", tips:["Bring specifics, data and comparisons","Answer questions precisely — no hype","Give them time and material to review","Put everything in writing"]}
  };

  var ORDER = ["D", "I", "S", "C"];
  var LETTERS = ["A", "B", "C", "D"];
  var answers = new Array(QUESTIONS.length).fill(null);
  var current = 0;
  var advancing = false;
  var lastResult = null;

  var $ = function (id) { return document.getElementById(id); };

  var testCard = $("disc-test-card");
  var resultsWrap = $("disc-results-wrap");
  if (!testCard || !resultsWrap) return;

  function showToast(msg) {
    var t = $("disc-toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("is-visible");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(function () {
      t.classList.remove("is-visible");
    }, 2400);
  }

  function renderQuestion() {
    var item = QUESTIONS[current];
    var pct = Math.round((current / QUESTIONS.length) * 100);

    $("disc-q-counter").textContent = "Question " + (current + 1) + " of " + QUESTIONS.length;
    $("disc-q-pct").textContent = pct + "% complete";
    $("disc-progress-fill").style.width = pct + "%";
    var bar = $("disc-progress-bar");
    if (bar) bar.setAttribute("aria-valuenow", String(current));

    $("disc-q-text").textContent = item.q;

    var optionsBox = $("disc-options");
    optionsBox.innerHTML = "";

    item.o.forEach(function (opt, idx) {
      var selected = answers[current] === opt[1];
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "disc-option" + (selected ? " is-selected" : "");
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", String(selected));
      btn.setAttribute("data-disc-type", opt[1]);
      btn.setAttribute("aria-label", LETTERS[idx] + ": " + opt[0]);

      var badge = document.createElement("span");
      badge.className = "disc-key-badge";
      badge.setAttribute("aria-hidden", "true");
      badge.textContent = LETTERS[idx];

      var text = document.createElement("span");
      text.className = "disc-option-text";
      text.textContent = opt[0];

      btn.appendChild(badge);
      btn.appendChild(text);

      btn.addEventListener("click", function () {
        choose(opt[1], btn);
      });

      optionsBox.appendChild(btn);
    });

    var backBtn = $("disc-back-btn");
    if (backBtn) backBtn.disabled = current === 0;
  }

  function choose(type, btn) {
    if (advancing) return;
    answers[current] = type;

    var opts = $("disc-options").querySelectorAll(".disc-option");
    opts.forEach(function (o) {
      o.classList.remove("is-selected");
      o.setAttribute("aria-checked", "false");
    });
    if (btn) {
      btn.classList.add("is-selected");
      btn.setAttribute("aria-checked", "true");
    }

    advancing = true;
    setTimeout(function () {
      advancing = false;
      if (current < QUESTIONS.length - 1) {
        current++;
        renderQuestion();
      } else {
        finish();
      }
    }, 220);
  }

  function calculate() {
    var counts = { D: 0, I: 0, S: 0, C: 0 };
    answers.forEach(function (a) {
      if (a && Object.prototype.hasOwnProperty.call(counts, a)) {
        counts[a]++;
      }
    });
    var total = QUESTIONS.length;
    var pcts = {};
    ORDER.forEach(function (k) {
      pcts[k] = Math.round((counts[k] / total) * 100);
    });
    var sorted = ORDER.slice().sort(function (a, b) {
      return counts[b] - counts[a] || ORDER.indexOf(a) - ORDER.indexOf(b);
    });
    return {
      counts: counts,
      pcts: pcts,
      primary: sorted[0],
      secondary: sorted[1],
      sorted: sorted,
      total: total
    };
  }

  function stripTags(html) {
    return String(html).replace(/<[^>]+>/g, "");
  }

  function buildPlainSummary(r) {
    var p = PROFILES[r.primary];
    var s = PROFILES[r.secondary];
    var code = r.primary + r.secondary;
    var lines = [
      "HOW TO CLOSE — 24-QUESTION DISC SALES PROFILE",
      "============================================",
      "Primary Style: " + r.primary + " — " + p.name + " (" + p.title + ")",
      "Secondary Style: " + r.secondary + " — " + s.name + " (" + s.title + ")",
      "Blend Code: " + code + " · " + p.tagline,
      "",
      "SCORE BREAKDOWN:",
      ORDER.map(function (k) {
        return "- " + k + " (" + PROFILES[k].name + "): " + r.pcts[k] + "% (" + r.counts[k] + "/" + r.total + ")";
      }).join("\n"),
      "",
      "SUMMARY:",
      p.summary,
      "",
      "YOUR " + code + " BLEND:",
      BLENDS[code] || "",
      "",
      "NATURAL CLOSING STRENGTHS:",
      p.selling,
      "",
      "WATCH-OUTS:",
      p.watchouts.map(function (w) { return "- " + stripTags(w); }).join("\n"),
      "",
      "YOUR #1 FOCUS FOR 2027:",
      stripTags(p.growth),
      "",
      "Take the free test at https://howtoclose.com.au/disc-sales-test/"
    ];
    return lines.join("\n");
  }

  function finish() {
    var r = calculate();
    lastResult = r;
    var p = PROFILES[r.primary];
    var s = PROFILES[r.secondary];
    var code = r.primary + r.secondary;

    // Update progress to 100% before transition
    $("disc-q-pct").textContent = "100% complete";
    $("disc-progress-fill").style.width = "100%";

    setTimeout(function () {
      // Hero Banner
      var primaryPill = $("res-primary-pill");
      primaryPill.setAttribute("data-style", r.primary);
      primaryPill.textContent = "YOUR PRIMARY SELLING STYLE · " + r.primary + " — " + p.name.toUpperCase();

      var secondaryPill = $("res-secondary-pill");
      secondaryPill.textContent = "Secondary trait: " + r.secondary + " — " + s.name + " (" + code + ")";

      $("res-headline").textContent = p.title + " (" + code + ") — " + p.tagline;
      $("res-summary").textContent = p.summary;
      $("res-blend-text").textContent = BLENDS[code] || "";

      // Visual Score Bars
      var barsBox = $("res-bars");
      barsBox.innerHTML = "";
      ORDER.forEach(function (k) {
        var prof = PROFILES[k];
        var roleLabel = k === r.primary ? "Primary" : (k === r.secondary ? "Secondary" : "");

        var item = document.createElement("div");
        item.className = "disc-bar-item";

        var head = document.createElement("div");
        head.className = "disc-bar-head";

        var titleWrap = document.createElement("div");
        titleWrap.className = "disc-bar-title";

        var letter = document.createElement("span");
        letter.className = "disc-bar-letter";
        letter.setAttribute("data-style", k);
        letter.textContent = k;

        var name = document.createElement("span");
        name.className = "disc-bar-name";
        name.textContent = prof.name;

        titleWrap.appendChild(letter);
        titleWrap.appendChild(name);

        if (roleLabel) {
          var role = document.createElement("span");
          role.className = "disc-bar-role";
          role.textContent = roleLabel;
          titleWrap.appendChild(role);
        }

        var pctEl = document.createElement("span");
        pctEl.className = "disc-bar-pct";
        pctEl.textContent = r.pcts[k] + "% (" + r.counts[k] + "/" + r.total + ")";

        head.appendChild(titleWrap);
        head.appendChild(pctEl);

        var track = document.createElement("div");
        track.className = "disc-bar-track";

        var fill = document.createElement("div");
        fill.className = "disc-bar-fill";
        fill.setAttribute("data-style", k);
        fill.setAttribute("data-target-width", r.pcts[k] + "%");
        track.appendChild(fill);

        item.appendChild(head);
        item.appendChild(track);
        barsBox.appendChild(item);
      });

      // Card 1: Your Natural Closing Strengths
      $("res-selling").textContent = p.selling;
      var strengthsList = $("res-strengths-list");
      strengthsList.innerHTML = p.strengths.map(function (st) {
        return "<li>" + st + "</li>";
      }).join("");
      $("res-motivators").innerHTML = p.motivators;

      // Card 2: Where Deals Can Slip Away (Blind Spots)
      var watchoutsList = $("res-watchouts-list");
      watchoutsList.innerHTML = p.watchouts.map(function (w) {
        return "<li>" + w + "</li>";
      }).join("");

      // Card 3: How to Adapt to Other Buyer Styles
      var adaptGrid = $("res-adapt-grid");
      adaptGrid.innerHTML = "";
      ORDER.forEach(function (k) {
        var mini = document.createElement("div");
        mini.className = "sell-to-mini";

        var miniHead = document.createElement("div");
        miniHead.className = "sell-to-mini-head";

        var badge = document.createElement("span");
        badge.className = "disc-bar-letter";
        badge.setAttribute("data-style", k);
        badge.textContent = k;

        var title = document.createElement("span");
        title.className = "sell-to-mini-title";
        title.textContent = PROFILES[k].name + " — " + SELL_TO[k].tag;

        miniHead.appendChild(badge);
        miniHead.appendChild(title);

        var ul = document.createElement("ul");
        ul.innerHTML = SELL_TO[k].tips.map(function (tip) {
          return "<li>" + tip + "</li>";
        }).join("");

        mini.appendChild(miniHead);
        mini.appendChild(ul);
        adaptGrid.appendChild(mini);
      });

      // Card 4: Your #1 Focus for 2027
      $("res-growth").innerHTML = p.growth;
      $("res-do-list").innerHTML = p.doList.map(function (d) { return "<li>" + d + "</li>"; }).join("");
      $("res-avoid-list").innerHTML = p.avoidList.map(function (a) { return "<li>" + a + "</li>"; }).join("");

      // Swap view
      testCard.hidden = true;
      resultsWrap.hidden = false;

      // Animate bars
      requestAnimationFrame(function () {
        var fills = barsBox.querySelectorAll(".disc-bar-fill");
        fills.forEach(function (el) {
          el.style.width = el.getAttribute("data-target-width") || "0%";
        });
      });

      resultsWrap.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 300);
  }

  function retake() {
    answers = new Array(QUESTIONS.length).fill(null);
    current = 0;
    lastResult = null;
    advancing = false;
    nsResetForm();
    resultsWrap.hidden = true;
    testCard.hidden = false;
    renderQuestion();
    testCard.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // Controls
  var backBtn = $("disc-back-btn");
  if (backBtn) {
    backBtn.addEventListener("click", function () {
      if (current > 0 && !advancing) {
        current--;
        renderQuestion();
      }
    });
  }

  var retakeBtn = $("disc-retake-btn");
  if (retakeBtn) {
    retakeBtn.addEventListener("click", retake);
  }

  var copyBtn = $("disc-copy-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      if (!lastResult) return;
      var text = buildPlainSummary(lastResult);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          function () { showToast("DISC summary copied to clipboard"); },
          function () { showToast("Could not copy automatically — please try again"); }
        );
      } else {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand("copy");
          showToast("DISC summary copied to clipboard");
        } catch (err) {
          showToast("Could not copy automatically");
        }
        document.body.removeChild(ta);
      }
    });
  }

  // Keyboard shortcuts (1-4 to select, Backspace/ArrowLeft to go back)
  document.addEventListener("keydown", function (e) {
    if (testCard.hidden || advancing) return;
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;

    var num = parseInt(e.key, 10);
    if (num >= 1 && num <= 4) {
      var opts = $("disc-options").querySelectorAll(".disc-option");
      var btn = opts[num - 1];
      if (btn) {
        e.preventDefault();
        choose(btn.getAttribute("data-disc-type"), btn);
      }
    } else if ((e.key === "Backspace" || e.key === "ArrowLeft") && current > 0) {
      e.preventDefault();
      current--;
      renderQuestion();
    }
  });

  /* Optional "Take the Next Step" form (results stay ungated either way).
     Set LEAD_WEBHOOK_URL to POST leads to the CRM later. Leave blank to
     validate locally and show the confirmation state. */
  var LEAD_WEBHOOK_URL = "";

  var nsForm = $("next-step-form");
  function nsSetError(fieldId, msg) {
    var input = $(fieldId);
    var err = $(fieldId + "-error");
    if (err) err.textContent = msg || "";
    if (input) {
      if (msg) input.setAttribute("aria-invalid", "true");
      else input.removeAttribute("aria-invalid");
    }
  }
  function nsValidEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  }
  function nsValidPhone(v) {
    var digits = v.replace(/\D/g, "");
    return /^[+\d\s()-]+$/.test(v) && digits.length >= 8 && digits.length <= 15;
  }
  function nsResetForm() {
    if (!nsForm) return;
    nsForm.reset();
    ["ns-name", "ns-email", "ns-phone"].forEach(function (id) { nsSetError(id, ""); });
    var fe = $("ns-form-error");
    if (fe) fe.textContent = "";
    $("next-step-confirm").hidden = true;
    $("next-step-form-wrap").hidden = false;
  }
  function nsShowConfirm(name) {
    var r = lastResult;
    var code = r ? r.primary + r.secondary : "";
    $("ns-confirm-code").textContent = code;
    $("ns-confirm-name").textContent = name ? ", " + name.split(/\s+/)[0] : "";
    $("next-step-form-wrap").hidden = true;
    var c = $("next-step-confirm");
    c.hidden = false;
    c.focus({ preventScroll: true });
    c.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  if (nsForm) {
    ["ns-name", "ns-email", "ns-phone"].forEach(function (id) {
      $(id).addEventListener("input", function () {
        if ($(id).getAttribute("aria-invalid") === "true") nsSetError(id, "");
      });
    });
    nsForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = $("ns-name").value.trim();
      var email = $("ns-email").value.trim();
      var phone = $("ns-phone").value.trim();
      var ok = true;
      var firstBad = null;
      function bad(id, msg) { nsSetError(id, msg); ok = false; if (!firstBad) firstBad = $(id); }
      if (name.length < 2) bad("ns-name", "Please enter your full name."); else nsSetError("ns-name", "");
      if (!email) bad("ns-email", "Please enter your email address.");
      else if (!nsValidEmail(email)) bad("ns-email", "Please enter a valid email address, like name@example.com.");
      else nsSetError("ns-email", "");
      if (!phone) bad("ns-phone", "Please enter your phone number.");
      else if (!nsValidPhone(phone)) bad("ns-phone", "Please enter a valid phone number (at least 8 digits).");
      else nsSetError("ns-phone", "");
      $("ns-form-error").textContent = "";
      if (!ok) { if (firstBad) firstBad.focus(); return; }

      var r = lastResult;
      var payload = {
        name: name,
        email: email,
        phone: phone,
        source: "howtoclose-disc-test",
        profile: r ? r.primary + r.secondary : "",
        primary: r ? r.primary : "",
        secondary: r ? r.secondary : "",
        scores: r ? r.counts : null,
        percentages: r ? r.pcts : null
      };

      if (!LEAD_WEBHOOK_URL) {
        nsShowConfirm(name);
        return;
      }
      var btn = $("ns-submit");
      btn.disabled = true;
      fetch(LEAD_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      }).then(function (res) {
        btn.disabled = false;
        if (!res.ok) throw new Error("bad status");
        nsShowConfirm(name);
      }).catch(function () {
        btn.disabled = false;
        $("ns-form-error").textContent = "Sorry, your details couldn't be sent just now. Please try again, or book your 15-minute call directly.";
      });
    });
  }

  // Start immediately on Question 1 — zero login wall
  renderQuestion();
})();
