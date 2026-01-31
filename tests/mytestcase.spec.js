//ITPM Assignment 01 - Positive and negative functional test cases

import { test, expect } from "@playwright/test";

const testCases = [
  {
    id: "Pos_Fun_001",
    input: "mokoo vennee ithin?",
    expectedOutput: "මොකෝ  වෙන්නේ ඉතින්?",
  },
  {
    id: "Pos_Fun_002",
    input: "suBha dhavasak!",
    expectedOutput: "සුභ දවසක්!",
  },
  {
    id: "Pos_Fun_003",
    input: "mata yanna oonee.",
    expectedOutput: "මට යන්න ඕනේ.",
  },
  {
    id: "Pos_Fun_004",
    input: "mata adha enna venne naehae, mama gedhara yanavaa",
    expectedOutput: "මට අද එන්න වෙන්නෙ නැහැ, මම ගෙදර යනවා",
  },
  {
    id: "Pos_Fun_005",
    input: "hari,mama ennam.",
    expectedOutput: "හරි,මම එන්නම්.",
  },
  {
    id: "Pos_Fun_006",
    input: "omee tikee hodhatama mahansi,dhanee laGa indhaa",
    expectedOutput: "මේ ටිකේ හොදටම මහන්සි,දනේ ලඟ ඉන්දා",
  },
  {
    id: "Pos_Fun_007",
    input: "meeka hariyata vaeda karanavadha?",
    expectedOutput: "මේක හරියට වැඩ කරනවද?",
  },
  {
    id: "Pos_Fun_008",
    input: "vahaama enna.",
    expectedOutput: "වහාම එන්න.",
  },
  {
    id: "Pos_Fun_009",
    input: "mama ehema karanavaa.",
    expectedOutput: "මම එහෙම කරනවා.",
  },
  {
    id: "Pos_Fun_010",
    input: "mama karannee naehae.",
    expectedOutput: "මම කරන්නේ නැහැ.",
  },
  {
    id: "Pos_Fun_011",
    input: "karuNaakara mata evanna.",
    expectedOutput: "කරුණාකර මට එවන්න.",
  },
  {
    id: "Pos_Fun_012",
    input: "mata udhav karanna puluvandha?",
    expectedOutput: "මට උදව් කරන්න පුලුවන්ද?",
  },
  {
    id: "Pos_Fun_013",
    input: "eeyi,ooka ganin.",
    expectedOutput: "ඒයි,ඕක ගනින්.",
  },
  {
    id: "Pos_Fun_014",
    input: "mata baya hithenavaa.",
    expectedOutput: "මට බය හිතෙනවා.",
  },
  {
    id: "Pos_Fun_015",
    input: "hariyata vaeda gihin enna.",
    expectedOutput: "හරියට වැඩ ගිහින් එන්න.",
  },
  {
    id: "Pos_Fun_016",
    input: "mata bath kanna oonee.",
    expectedOutput: "මට බත් කන්න ඕනේ.",
  },
  {
    id: "Pos_Fun_017",
    input: "mama iiyee panthi giyaa.",
    expectedOutput: "මම ඊයේ පන්ති ගියා.",
  },
  {
    id: "Pos_Fun_018",
    input: "mama heta yanavaa.",
    expectedOutput: "මම හෙට යනවා.",
  },
  {
    id: "Pos_Fun_019",
    input: "api eliyata yamu.",
    expectedOutput: "අපි එලියට යමු.",
  },
  {
    id: "Pos_Fun_020",
    input: "api koovil yamuu.",
    expectedOutput: "අපි කෝවිල් යමූ.",
  },
  {
    id: "Pos_Fun_021",
    input: "Zoom meeting ekak thiyennee.",
    expectedOutput: "Zoom meeting එකක් තියෙන්නේ.",
  },
  {
    id: "Pos_Fun_022",
    input: "meeka dhenna!",
    expectedOutput: "මේක දෙන්න!",
  },
  {
    id: "Pos_Fun_023",
    input: "mata Rs. 10000 dhenna.",
    expectedOutput: "මට Rs. 10000 දෙන්න.",
  },
  {
    id: "Pos_Fun_024",
    input: "Rs 2000, December 31 amathakayi.",
    expectedOutput: "Rs 2000, December 31 අමතකයි.",
  },
  {
    id: "Neg_Fun_001",
    input: "mamagedhara yanavaa",
    expectedOutput: "මම ගෙදර යනවා",
  },
  {
    id: "Neg_Fun_002",
    input: "Thx broo",
    expectedOutput: "(Should remain unchanged or incorrectly transliterated)",
  },
  {
    id: "Neg_Fun_003",
    input: "daSGHJm",
    expectedOutput: "(Should produce no meaningful output)",
  },
  {
    id: "Neg_Fun_004",
    input: "I am campus yanavaa and mata bath oonee",
    expectedOutput: "මම campus යනවා සහ මට බත් ඕනේ",
  },
  {
    id: "Neg_Fun_005",
    input: "mama gedhara enavaa @@@",
    expectedOutput: "(Should remain unchanged or cause error)",
  },
  {
    id: "Neg_Fun_006",
    input: "mam geder yanwa",
    expectedOutput: "(incorrect or no output)",
  },
  {
    id: "Neg_Fun_007",
    input: "MaMa YaNaVaA",
    expectedOutput: "(May produce inconsistent output)",
  },
  {
    id: "Neg_Fun_008",
    input: "Email ekak evanna",
    expectedOutput: "(Abbreviation may not be recognized)",
  },
  {
    id: "Neg_Fun_009",
    input: "oya enne??!!",
    expectedOutput: "(May break formatting or produce odd output",
  },
  {
    id: "Neg_Fun_010",
    input: "mamagedharayanavaamataoonee",
    expectedOutput: "(Should fail to segment or translate)",
  },
  {
    id: "Pos_UI_001",
    input: "mama gedhara yanavaa",
    expectedOutput: "(Output updates character-by-character during backspacing)",
  },
];

for (const tc of testCases) {
  test(tc.id, async ({ page }) => {
    await page.goto("https://www.swifttranslator.com/");
    const inputBox = page.locator(
      'textarea[placeholder="Input Your Singlish Text Here."]',
    );
    const outputBox = page
      .locator('div:has(> div.panel-title:has-text("Sinhala")) div.w-full.h-80')
      .first();
    await inputBox.fill(tc.input);
    //In here check expected output exactly matches the output
    await expect(outputBox).toContainText(tc.expectedOutput, {
      timeout: 15000,
    });
  });
}
