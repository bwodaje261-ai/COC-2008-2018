export default {
  async fetch(request) {
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Pharmacy COC (2008 - 2018 ዓ.ም)</title>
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
    select, .load-btn {
      width: 100%;
      padding: 12px;
      font-size: 15px;
      border-radius: 8px;
      border: 1px solid #cbd5e1;
      margin-bottom: 12px;
      box-sizing: border-box;
      background: #ffffff;
    }
    .load-btn {
      background: #0f766e;
      color: white;
      font-weight: bold;
      border: none;
      cursor: pointer;
    }
    .card {
      background: #f8fafc;
      border-left: 4px solid #0f766e;
      padding: 15px;
      margin-top: 15px;
      border-radius: 8px;
    }
    .badge {
      display: inline-block;
      background: #ccfbf1;
      color: #0f766e;
      padding: 4px 8px;
      border-radius: 5px;
      font-size: 13px;
      font-weight: bold;
      margin-bottom: 8px;
    }
    .option-btn {
      display: block;
      width: 100%;
      text-align: left;
      background: #ffffff;
      border: 1.5px solid #cbd5e1;
      padding: 11px;
      margin: 8px 0;
      border-radius: 8px;
      font-size: 15px;
      cursor: pointer;
      color: #1e293b;
    }
    .option-btn:hover:not(:disabled) {
      background: #e2e8f0;
    }
    .option-btn:disabled {
      cursor: default;
    }
    .correct-opt {
      background: #dcfce7 !important;
      border-color: #16a34a !important;
      color: #14532d !important;
      font-weight: bold;
    }
    .wrong-opt {
      background: #fee2e2 !important;
      border-color: #dc2626 !important;
      color: #7f1d1d !important;
    }
    .explanation {
      display: none;
      background: #f0fdf4;
      border: 1px solid #86efac;
      padding: 14px;
      margin-top: 12px;
      border-radius: 8px;
      color: #1e293b;
      line-height: 1.6;
      font-size: 14px;
    }
    .status-msg {
      font-weight: bold;
      font-size: 15px;
      margin-bottom: 10px;
      padding-bottom: 8px;
      border-bottom: 1px solid #cbd5e1;
    }
  </style>
</head>
<body>
  <div class="container">
    <h2>💊 Pharmacy COC (2008 - 2018 ዓ.ም)</h2>
    <p style="text-align:center; font-size:14px; color:#475569;">
      ወር፣ ዓመተ ምህረት እና ኮርስ መርጠው መልስዎን ይሞክሩ
    </p>

    <label>1. ዓመተ ምህረት እና ወር ይምረጡ (Year & Month):</label>
    <select id="sessionSelect">
      <optgroup label="📅 2018 ዓ.ም (3 ዙር)">
        <option value="2018_Sene">ሰኔ 2018 ዓ.ም (ዙር 3)</option>
        <option value="2018_Yekatit">የካቲት 2018 ዓ.ም (ዙር 2)</option>
        <option value="2018_Tikimt">ጥቅምት 2018 ዓ.ም (ዙር 1)</option>
      </optgroup>
      <optgroup label="📅 2017 ዓ.ም (3 ዙር)">
        <option value="2017_Sene">ሰኔ 2017 ዓ.ም (ዙር 3)</option>
        <option value="2017_Yekatit">የካቲት 2017 ዓ.ም (ዙር 2)</option>
        <option value="2017_Tikimt">ጥቅምት 2017 ዓ.ም (ዙር 1)</option>
      </optgroup>
      <optgroup label="📅 2016 ዓ.ም (3 ዙር)">
        <option value="2016_Sene">ሰኔ 2016 ዓ.ም (ዙር 3)</option>
        <option value="2016_Yekatit">የካቲት 2016 ዓ.ም (ዙር 2)</option>
        <option value="2016_Tikimt">ጥቅምት 2016 ዓ.ም (ዙር 1)</option>
      </optgroup>
      <optgroup label="📅 2015 ዓ.ም (3 ዙር)">
        <option value="2015_Sene">ሰኔ 2015 ዓ.ም (ዙር 3)</option>
        <option value="2015_Yekatit">የካቲት 2015 ዓ.ም (ዙር 2)</option>
        <option value="2015_Tikimt">ጥቅምት 2015 ዓ.ም (ዙር 1)</option>
      </optgroup>
      <optgroup label="📅 2014 ዓ.ም (3 ዙር)">
        <option value="2014_Sene">ሰኔ 2014 ዓ.ም (ዙር 3)</option>
        <option value="2014_Yekatit">የካቲት 2014 ዓ.ም (ዙር 2)</option>
        <option value="2014_Tikimt">ጥቅምት 2014 ዓ.ም (ዙር 1)</option>
      </optgroup>
      <optgroup label="📅 2013 ዓ.ም (3 ዙር)">
        <option value="2013_Sene">ሰኔ 2013 ዓ.ም (ዙር 3)</option>
        <option value="2013_Yekatit">የካቲት 2013 ዓ.ም (ዙር 2)</option>
        <option value="2013_Tikimt">ጥቅምት 2013 ዓ.ም (ዙር 1)</option>
      </optgroup>
      <optgroup label="📅 2012 ዓ.ም (3 ዙር)">
        <option value="2012_Sene">ሰኔ 2012 ዓ.ም (ዙር 3)</option>
        <option value="2012_Yekatit">የካቲት 2012 ዓ.ም (ዙር 2)</option>
        <option value="2012_Tikimt">ጥቅምት 2012 ዓ.ም (ዙር 1)</option>
      </optgroup>
      <optgroup label="📅 2011 ዓ.ም (3 ዙር)">
        <option value="2011_Sene">ሰኔ 2011 ዓ.ም (ዙር 3)</option>
        <option value="2011_Yekatit">የካቲት 2011 ዓ.ም (ዙር 2)</option>
        <option value="2011_Tikimt">ጥቅምት 2011 ዓ.ም (ዙር 1)</option>
      </optgroup>
      <optgroup label="📅 2010 ዓ.ም (3 ዙር)">
        <option value="2010_Sene">ሰኔ 2010 ዓ.ም (ዙር 3)</option>
        <option value="2010_Yekatit">የካቲት 2010 ዓ.ም (ዙር 2)</option>
        <option value="2010_Tikimt">ጥቅምት 2010 ዓ.ም (ዙር 1)</option>
      </optgroup>
      <optgroup label="📅 2009 ዓ.ም (3 ዙር)">
        <option value="2009_Sene">ሰኔ 2009 ዓ.ም (ዙር 3)</option>
        <option value="2009_Yekatit">የካቲት 2009 ዓ.ም (ዙር 2)</option>
        <option value="2009_Tikimt">ጥቅምት 2009 ዓ.ም (ዙር 1)</option>
      </optgroup>
      <optgroup label="📅 2008 ዓ.ም (3 ዙር)">
        <option value="2008_Sene">ሰኔ 2008 ዓ.ም (ዙር 3)</option>
        <option value="2008_Yekatit">የካቲት 2008 ዓ.ም (ዙር 2)</option>
        <option value="2008_Tikimt">ጥቅምት 2008 ዓ.ም (ዙር 1)</option>
      </optgroup>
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

    <button class="load-btn" onclick="loadQuestions()">🔍 ጥያቄዎችን አሳይ (Load Exam)</button>

    <div id="quizArea"></div>
  </div>

  <script>
    const examBank = [
      {
        session: "2018_Sene",
        course: "Pharmacology",
        q: "A 55-year-old male with hypertension and type 2 diabetes (Serum Creatinine: 1.9 mg/dL [Normal: 0.7-1.3 mg/dL], eGFR: 38 mL/min) needs an antihypertensive agent to slow diabetic nephropathy. Which drug is first-line?",
        options: [
          "A) Enalapril",
          "B) Atenolol",
          "C) Hydrochlorothiazide",
          "D) Nifedipine"
        ],
        correctIndex: 0,
        allExplanations: [
          "✅ <b>A) Enalapril (Correct):</b> ACE inhibitors dilate the efferent glomerular arteriole, decreasing intraglomerular pressure and proteinuria, making them first-line to slow diabetic nephropathy.",
          "❌ <b>B) Atenolol (Incorrect):</b> Beta-blockers do not provide specific renoprotection in diabetes and can mask hypoglycemia symptoms.",
          "❌ <b>C) Hydrochlorothiazide (Incorrect):</b> Thiazide diuretics lose effectiveness when eGFR falls below 30–40 mL/min and do not reduce proteinuria.",
          "❌ <b>D) Nifedipine (Incorrect):</b> Dihydropyridine calcium channel blockers dilate the afferent arteriole, which may worsen glomerular hyperfiltration if used without an ACE inhibitor."
        ]
      },
      {
        session: "2018_Yekatit",
        course: "Clinical",
        q: "A 28-year-old pregnant woman at 22 weeks gestation presents with uncomplicated urinary tract infection (UTI). Which antibiotic is safest?",
        options: [
          "A) Ciprofloxacin",
          "B) Doxycycline",
          "C) Amoxicillin-Clavulanate",
          "D) Trimethoprim-Sulfamethoxazole"
        ],
        correctIndex: 2,
        allExplanations: [
          "❌ <b>A) Ciprofloxacin (Incorrect):</b> Fluoroquinolones are avoided in pregnancy due to potential cartilage and joint toxicity in the developing fetus.",
          "❌ <b>B) Doxycycline (Incorrect):</b> Tetracyclines cross the placenta and cause permanent fetal tooth discoloration and inhibition of bone growth.",
          "✅ <b>C) Amoxicillin-Clavulanate (Correct):</b> Beta-lactam antibiotics are safe throughout all trimesters of pregnancy for treating uncomplicated UTIs.",
          "❌ <b>D) Trimethoprim-Sulfamethoxazole (Incorrect):</b> Avoided in the 1st trimester (folate antagonism/neural tube defects) and near term (risk of neonatal kernicterus)."
        ]
      },
      {
        session: "2018_Tikimt",
        course: "DSM",
        q: "In the Ethiopian Integrated Pharmaceutical Logistics System (IPLS), which document is kept directly with the medicine on the shelf to track stock balances?",
        options: [
          "A) Stock Record Card",
          "B) Bin Card",
          "C) IFRR Form",
          "D) Model 19"
        ],
        correctIndex: 1,
        allExplanations: [
          "❌ <b>A) Stock Record Card (Incorrect):</b> Kept in the store manager's office/desk rather than physically on the shelf with the product.",
          "✅ <b>B) Bin Card (Correct):</b> Kept directly on the shelf next to each pharmaceutical item to record every receipt, issue, loss/adjustment, and current balance.",
          "❌ <b>C) IFRR Form (Incorrect):</b> Internal Facility Report and Resupply form is used by dispensing units to report consumption and request stock from the store.",
          "❌ <b>D) Model 19 (Incorrect):</b> A government financial receiving voucher used when items are officially received into the institution."
        ]
      },
      {
        session: "2017_Sene",
