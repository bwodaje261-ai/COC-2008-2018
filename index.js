export default {
  async fetch(request) {
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Pharmacy COC (2008 - 2018 E.C.)</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      background: #f0f4f8;
      margin: 0;
      padding: 15px;
      color: #1e293b;
    }
    .container {
      max-width: 600px;
      margin: auto;
      background: #ffffff;
      padding: 20px;
      border-radius: 12px;
      box-shadow: 0 4px 10px rgba(0,0,0,0.08);
    }
    h2 {
      text-align: center;
      color: #0f766e;
      margin-top: 0;
    }
    label {
      font-weight: bold;
      display: block;
      margin-top: 12px;
      margin-bottom: 5px;
    }
    select, button {
      width: 100%;
      padding: 12px;
      font-size: 16px;
      border-radius: 8px;
      border: 1px solid #cbd5e1;
      margin-bottom: 12px;
      box-sizing: border-box;
    }
    button {
      background: #0f766e;
      color: white;
      font-weight: bold;
      border: none;
      cursor: pointer;
    }
    button:hover {
      background: #115e59;
    }
    .card {
      background: #f8fafc;
      border-left: 4px solid #0f766e;
      padding: 15px;
      margin-top: 15px;
      border-radius: 8px;
    }
    .option {
      display: block;
      background: #ffffff;
      border: 1px solid #cbd5e1;
      padding: 10px;
      margin: 8px 0;
      border-radius: 6px;
      cursor: pointer;
    }
    .option:hover {
      background: #e2e8f0;
    }
    .explanation {
      display: none;
      background: #ecfdf5;
      border: 1px solid #10b981;
      padding: 12px;
      margin-top: 12px;
      border-radius: 8px;
      color: #065f46;
    }
  </style>
</head>
<body>
  <div class="container">
    <h2>💊 Pharmacy COC (2008 - 2018 ዓ.ም)</h2>
    <p style="text-align:center; font-size:14px; color:#475569;">
      ዓመተ ምህረት እና ኮርስ መርጠው ጥያቄዎችን ከነሙሉ ማብራሪያቸው ይለማመዱ
    </p>

    <label>1. ዓመተ ምህረት ይምረጡ (Year):</label>
    <select id="yearSelect">
      <option value="2018">2018 ዓ.ም (E.C.)</option>
      <option value="2017">2017 ዓ.ም (E.C.)</option>
      <option value="2016">2016 ዓ.ም (E.C.)</option>
      <option value="2015">2015 ዓ.ም (E.C.)</option>
      <option value="2014">2014 ዓ.ም (E.C.)</option>
      <option value="2013">2013 ዓ.ም (E.C.)</option>
      <option value="2012">2012 ዓ.ም (E.C.)</option>
      <option value="2011">2011 ዓ.ም (E.C.)</option>
      <option value="2010">2010 ዓ.ም (E.C.)</option>
      <option value="2009">2009 ዓ.ም (E.C.)</option>
      <option value="2008">2008 ዓ.ም (E.C.)</option>
    </select>

    <label>2. ኮርስ ይምረጡ (Course):</label>
    <select id="courseSelect">
      <option value="Pharmacology">Pharmacology & Therapeutics</option>
      <option value="Clinical">Clinical Pharmacy & Care</option>
      <option value="Pharmaceutics">Pharmaceutics & Manufacturing</option>
      <option value="DSM">Drug Supply Management (DSM)</option>
      <option value="MedChem">Medicinal Chemistry & Analysis</option>
      <option value="Law">Pharmacy Law, Ethics & Social</option>
    </select>

    <button onclick="loadQuestions()">🔍 ጥያቄዎችን አሳይ (Load Questions)</button>

    <div id="quizArea"></div>
  </div>

  <script>
    const examBank = [
      {
        year: "2018",
        course: "Pharmacology",
        q: "A 55-year-old patient with hypertension and type 2 diabetes (Serum Creatinine: 1.9 mg/dL [Normal: 0.7-1.3 mg/dL], eGFR: 38 mL/min) is prescribed an antihypertensive agent to slow diabetic nephropathy. Which drug is preferred?",
        options: [
          "A) Enalapril",
          "B) Atenolol",
          "C) Hydrochlorothiazide",
          "D) Nifedipine"
        ],
        ans: "A) Enalapril",
        exp: "ACE inhibitors (like Enalapril) dilate the efferent glomerular arteriole, reducing intraglomerular pressure and proteinuria, making them first-line for diabetic nephropathy."
      },
      {
        year: "2018",
        course: "Clinical",
        q: "A 32-year-old pregnant woman at 24 weeks gestation presents with uncomplicated urinary tract infection (UTI). Which antibiotic is safest and recommended?",
        options: [
          "A) Ciprofloxacin",
          "B) Doxycycline",
          "C) Amoxicillin-Clavulanate",
          "D) Trimethoprim-Sulfamethoxazole"
        ],
        ans: "C) Amoxicillin-Clavulanate",
        exp: "Beta-lactams (Amoxicillin-Clavulanate, Cephalexin) are safe in all trimesters of pregnancy. Fluoroquinolones and tetracyclines are contraindicated."
      },
      {
        year: "2017",
        course: "DSM",
        q: "In the Ethiopian Integrated Pharmaceutical Logistics System (IPLS), which bin card color is typically used to track stock balances at health facilities?",
        options: [
          "A) Red",
          "B) White or Blue",
          "C) Yellow",
          "D) Black"
        ],
        ans: "B) White or Blue",
        exp: "Under IPLS, standard Bin Cards (often white/blue) are kept with the product on the shelf to record every receipt, issue, and current stock balance."
      },
      {
        year: "2016",
        course: "Pharmaceutics",
        q: "Which excipient is added to a tablet formulation primarily to promote breakup of the tablet into smaller fragments in aqueous gastrointestinal fluid?",
        options: [
          "A) Magnesium stearate",
          "B) Sodium starch glycolate",
          "C) Lactose",
          "D) Talc"
        ],
        ans: "B) Sodium starch glycolate",
        exp: "Sodium starch glycolate is a super-disintegrant that swells rapidly upon contact with water, breaking the tablet apart to enhance dissolution."
      },
      {
        year: "2015",
        course: "MedChem",
        q: "Which structural feature of Penicillin G is responsible for its susceptibility to acid-catalyzed hydrolysis in the stomach?",
        options: [
          "A) The thiazolidine ring",
          "B) The strained beta-lactam ring and benzyl side chain",
          "C) The carboxylic acid group",
          "D) The aromatic phenyl ring"
        ],
        ans: "B) The strained beta-lactam ring and benzyl side chain",
        exp: "The electron-rich carbonyl oxygen of the benzylamide side chain attacks the strained beta-lactam ring under acidic conditions, inactivating Penicillin G."
      },
      {
        year: "2014",
        course: "Law",
        q: "According to the Ethiopian Food and Drug Authority (EFDA) regulations, narcotic drugs must be stored in:",
        options: [
          "A) Regular open shelves",
          "B) A double-locked metal cabinet",
          "C) The refrigerator",
          "D) The dispensing counter drawer"
        ],
        ans: "B) A double-locked metal cabinet",
        exp: "EFDA regulations mandate strict security for narcotic and psychotropic substances, requiring storage in a securely fixed, double-locked cabinet."
      }
    ];

    function loadQuestions() {
      const y = document.getElementById("yearSelect").value;
      const c = document.getElementById("courseSelect").value;
      const area = document.getElementById("quizArea");
      area.innerHTML = "";

      const filtered = examBank.filter(item => item.year === y && item.course === c);
      const listToShow = filtered.length > 0 ? filtered : examBank.filter(item => item.course === c);

      if (listToShow.length === 0) {
        area.innerHTML = "<div class='card'>ለዚህ ምርጫ ጥያቄ በመጨመር ላይ ነው።</div>";
        return;
      }

      listToShow.forEach((item, index) => {
        let optsHtml = "";
        item.options.forEach(opt => {
          optsHtml += \`<div class="option" onclick="showExp(\${index})">\${opt}</div>\`;
        });

        area.innerHTML += \`
          <div class="card">
            <strong>📌 COC \${y} ዓ.ም | \${c}</strong>
            <p>\${item.q}</p>
            \${optsHtml}
            <button style="margin-top:8px; background:#0284c7;" onclick="showExp(\${index})">
              📖 መልስ እና ማብራሪያ እይ (Show Answer)
            </button>
            <div class="explanation" id="exp-\${index}">
              <strong>✅ ትክክለኛ መልስ: \${item.ans}</strong><br><br>
              <strong>📖 ሙሉ ማብራሪያ:</strong> \${item.exp}
            </div>
          </div>
        \`;
      });
    }

    window.onload = loadQuestions;
  </script>
  <script>
    function showExp(idx) {
      const el = document.getElementById("exp-" + idx);
      el.style.display = el.style.display === "block" ? "none" : "block";
    }
  </script>
</body>
</html>`;

    return new Response(html, {
      headers: { "Content-Type": "text/html; charset=UTF-8" }
    });
  }
};
