
export default {
  async fetch(request, env) {
    if (request.method === "POST") {
      try {
        const update = await request.json();

        // 1. /start ሲባል -> ዓመተ ምህረት ያስመርጣል
        if (update.message && update.message.text) {
          const chatId = update.message.chat.id;
          const text = update.message.text;

          if (text === "/start") {
            await sendYearMenu(env.BOT_TOKEN, chatId);
          }
        }

        // 2. በተን (Button) ሲነካ
        if (update.callback_query) {
          const callbackQuery = update.callback_query;
          const chatId = callbackQuery.message.chat.id;
          const data = callbackQuery.data;

          // ደረጃ 1፡ ዓመተ ምህረት ሲመረጥ -> ኮርስ ያስመርጣል
          if (data.startsWith("year_")) {
            const selectedYear = data.split("_")[1];
            await sendCourseMenu(
              env.BOT_TOKEN,
              chatId,
              selectedYear
            );
          }

          // ደረጃ 2፡ ኮርስ ሲመረጥ -> ጥያቄና ማብራሪያ ያመጣል
          else if (data.startsWith("exam_")) {
            const parts = data.split("_");
            const year = parts[1];
            const course = parts[2];

            await sendTelegramMessage(
              env.BOT_TOKEN,
              chatId,
              `⏳ የ **${year} ዓ.ም** የ **${course}** ጥያቄ እየተዘጋጀ ነው...`
            );

            const questionContent = await generateExamQuestion(
              env.GEMINI_API_KEY,
              year,
              course
            );

            const nextKeyboard = {
              inline_keyboard: [
                [
                  {
                    text: "➡️ ቀጣይ ጥያቄ (Next)",
                    callback_data: `exam_${year}_${course}`
                  }
                ],
                [
                  {
                    text: "📚 ሌላ ኮርስ ምረጥ",
                    callback_data: `year_${year}`
                  }
                ],
                [
                  {
                    text: "📅 ዓመተ ምህረት ቀይር",
                    callback_data: "back_to_years"
                  }
                ]
              ]
            };

            await sendTelegramMessage(
              env.BOT_TOKEN,
              chatId,
              questionContent,
              nextKeyboard
            );
          }

          // ወደ ዓመተ ምህረት መመለሻ
          else if (data === "back_to_years") {
            await sendYearMenu(env.BOT_TOKEN, chatId);
          }

          // የቴሌግራም በተን ምላሽ (ትክክለኛው ሙሉ ሊንክ)
          const cbUrl =
            "https://telegram.org" +
            env.BOT_TOKEN +
            "/answerCallbackQuery";

          await fetch(cbUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              callback_query_id: callbackQuery.id
            })
          });
        }

        return new Response("OK", { status: 200 });
      } catch (err) {
        return new Response("Error: " + err.message, {
          status: 500
        });
      }
    }
    return new Response("Pharmacy COC Bot Active!", {
      status: 200
    });
  }
};

// የዓመተ ምህረት መምረጫ (2008 - 2018)
async function sendYearMenu(token, chatId) {
  const text =
    "👋 እንኳን ወደ **Pharmacy COC & Exit Exam " +
    "(2008 - 2018 ዓ.ም)** ቦት በደህና መጡ!\n\n" +
    "📌 **ደረጃ 1፦** መለማመድ የሚፈልጉትን **ዓመተ ምህረት** ይምረጡ፦";

  const keyboard = {
    inline_keyboard: [
      [
        { text: "📅 2018 ዓ.ም", callback_data: "year_2018" },
        { text: "📅 2017 ዓ.ም", callback_data: "year_2017" }
      ],
      [
        { text: "📅 2016 ዓ.ም", callback_data: "year_2016" },
        { text: "📅 2015 ዓ.ም", callback_data: "year_2015" }
      ],
      [
        { text: "📅 2014 ዓ.ም", callback_data: "year_2014" },
        { text: "📅 2013 ዓ.ም", callback_data: "year_2013" }
      ],
      [
        { text: "📅 2012 ዓ.ም", callback_data: "year_2012" },
        { text: "📅 2011 ዓ.ም", callback_data: "year_2011" }
      ],
      [
        { text: "📅 2010 ዓ.ም", callback_data: "year_2010" },
        { text: "📅 2009 ዓ.ም", callback_data: "year_2009" }
      ],
      [{ text: "📅 2008 ዓ.ም", callback_data: "year_2008" }]
    ]
  };
  await sendTelegramMessage(token, chatId, text, keyboard);
}

// የኮርስ መምረጫ
async function sendCourseMenu(token, chatId, selectedYear) {
  const text =
    `✅ የተመረጠው ዓመት፦ **${selectedYear} ዓ.ም**\n\n` +
    "📌 **ደረጃ 2፦** አሁን ደግሞ **ኮርስ (Course)** ይምረጡ፦";

  const keyboard = {
    inline_keyboard: [
      [
        {
          text: "💊 Pharmacology",
          callback_data: `exam_${selectedYear}_Pharmacology`
        }
      ],
      [
        {
          text: "🏥 Clinical Pharmacy",
          callback_data: `exam_${selectedYear}_ClinicalPharmacy`
        }
      ],
      [
        {
          text: "🧪 Pharmaceutics",
          callback_data: `exam_${selectedYear}_Pharmaceutics`
        }
      ],
      [
        {
          text: "📦 Drug Supply (DSM)",
          callback_data: `exam_${selectedYear}_DSM`
        }
      ],
      [
        {
          text: "🔬 Med Chemistry",
          callback_data: `exam_${selectedYear}_MedChem`
        }
      ],
      [
        {
          text: "⚖️ Pharmacy Law & Ethics",
          callback_data: `exam_${selectedYear}_PharmacyLaw`
        }
      ],
      [
        {
          text: "🔙 ወደ ዓመተ ምህረት ተመለስ",
          callback_data: "back_to_years"
        }
      ]
    ]
  };
  await sendTelegramMessage(token, chatId, text, keyboard);
}

// ወደ ቴሌግራም መልዕክት መላኪያ (ትክክለኛው ሙሉ ሊንክ)
async function sendTelegramMessage(
  token,
  chatId,
  text,
  replyMarkup = null
) {
  const payload = {
    chat_id: chatId,
    text: text,
    parse_mode: "Markdown"
  };
  if (replyMarkup) {
    payload.reply_markup = replyMarkup;
  }

  const tgUrl =
    "https://telegram.org" + token + "/sendMessage";

  await fetch(tgUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
}

// ከ Gemini AI ጥያቄ እና ማብራሪያ ማምጫ (ትክክለኛው ሙሉ ሊንክ)
async function generateExamQuestion(apiKey, year, course) {
  const prompt =
    "You are an Ethiopian Pharmacy COC and National Exit " +
    "Exam expert. Generate 1 high-yield multiple-choice " +
    "question (with clinical case scenario and standard lab " +
    "reference ranges where appropriate) based on the " +
    `${year} E.C. Ethiopian Pharmacy COC / Exit Exam ` +
    `blueprint for the course: ${course}.\n\n` +
    "Format strictly as:\n" +
    `📌 **Year:** ${year} E.C. | **Course:** ${course}\n\n` +
    "**Question:**\n[Question in English]\n\n" +
    "A) [Option A]\n" +
    "B) [Option B]\n" +
    "C) [Option C]\n" +
    "D) [Option D]\n\n" +
    "---\n" +
    "✅ **Correct Answer:** [Letter & Answer]\n\n" +
    "📖 **Detailed Explanation:**\n" +
    "[Thorough explanation in English]";

  const geminiUrl =
    "https://googleapis.com" +
    "models/gemini-2.5-flash:generateContent?key=" +
    apiKey;

  const response = await fetch(geminiUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }]
    })
  });

  const data = await response.json();
  if (data.candidates && data.candidates[0].content) {
    return data.candidates[0].content.parts[0].text;
  } else {
    return (
      "⚠️ ይቅርታ፣ ጥያቄውን ማምጣት አልተቻለም። " +
      "እባክዎ GEMINI_API_KEY ትክክል መሆኑን ያረጋግጡ።"
    );
  }
}
