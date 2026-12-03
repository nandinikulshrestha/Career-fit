
const ACTION_VERBS = [
  "developed", "implemented", "created", "designed",
  "managed", "led", "built", "improved", "optimized",
  "automated", "delivered", "achieved", "analyzed",
  "engineered", "launched", "maintained", "resolved",
  "integrated", "reduced", "increased"
];

const WEAK_WORDS = [
  "hardworking", "team player", "go getter",
  "worked on", "responsible for", "good communication",
  "self motivated"
];

const SECTION_PATTERNS = {
  contactInfo: /\b(email|phone|mobile|linkedin|github)\b/i,
  summary: /\b(professional summary|career objective|profile|summary|objective)\b/i,
  experience: /\b(work experience|professional experience|employment history|internship)\b/i,
  education: /\b(education|academic background|qualification)\b/i,
  skills: /\b(technical skills|skills|technologies|core competencies)\b/i,
  projects: /\b(projects|personal projects|academic projects)\b/i
};

function analyzeResume(text, fileType) {
  const normalizedText = text.toLowerCase();
  const words = text.trim().split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  const detectedSections = Object.entries(SECTION_PATTERNS)
    .filter(([, pattern]) => pattern.test(normalizedText))
    .map(([name]) => name);

  const missingEssentialSections = [
    "contactInfo",
    "education",
    "skills",
    "experience"
  ].filter(section => !detectedSections.includes(section));

  const hasEmail = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(text);
  const hasPhone = /(?:\+?\d[\d\s().-]{7,}\d)/.test(text);

  const bullets = text
    .split(/\r?\n/)
    .filter(line => /^\s*[-•*▪]\s+/.test(line));

  const quantifiedBullets = bullets.filter(line =>
    /\d+%|\$[\d,]+|\b\d+\+?\b|\b\d+x\b/i.test(line)
  );

  const actionVerbsUsed = ACTION_VERBS.filter(verb =>
    new RegExp(`\\b${verb}\\b`, "i").test(text)
  );

  const weakWordsOrBuzzwordsFound = WEAK_WORDS.filter(word =>
    normalizedText.includes(word)
  );

  // ATS compatibility score
  const formatScore = ["pdf", "docx"].includes(fileType) ? 20 : 0;
  const headingScore = Math.round(
    (detectedSections.length / 6) * 30
  );
  const contactScore = (hasEmail ? 15 : 0) + (hasPhone ? 15 : 0);
  const lengthScore = wordCount >= 200 && wordCount <= 1200 ? 20 :
    wordCount >= 100 && wordCount <= 1500 ? 12 : 5;

  const atsScore = Math.min(
    100,
    formatScore + headingScore + contactScore + lengthScore
  );

  // Content score
  const contentScore = Math.min(
    100,
    40 + detectedSections.length * 10
  );

  // Impact score
  const impactScore = Math.min(
    100,
    actionVerbsUsed.length * 8 +
    (quantifiedBullets.length * 10) +
    20
  );

  // Structure score
  const structureScore = Math.min(
    100,
    detectedSections.length * 15 +
    (wordCount >= 200 && wordCount <= 1200 ? 10 : 0)
  );

  // Skills score
  const skillsMatch = text.match(
    /\b(java|python|javascript|react|node\.?js|sql|mongodb|express|html|css|aws|git|docker)\b/gi
  ) || [];

  const uniqueSkills = [...new Set(
    skillsMatch.map(skill => skill.toLowerCase())
  )];

  const skillsScore = Math.min(100, uniqueSkills.length * 10);

  const overallScore = Math.round(
    atsScore * 0.35 +
    contentScore * 0.20 +
    impactScore * 0.15 +
    structureScore * 0.15 +
    skillsScore * 0.15
  );

  const sectionAudits = Object.entries(SECTION_PATTERNS).map(
    ([sectionName, pattern]) => {
      const isPresent = pattern.test(normalizedText);

      return {
        sectionName,
        isPresent,
        score: isPresent ? 100 : 0,
        status: isPresent ? "good" : "missing",
        findings: isPresent
          ? ["Section detected in resume"]
          : ["Section not detected"],
        recommendations: isPresent
          ? []
          : [`Consider adding a ${sectionName} section`]
      };
    }
  );

  const strengths = [];

  if (hasEmail) strengths.push("Email address detected");
  if (hasPhone) strengths.push("Phone number detected");
  if (detectedSections.length >= 4) {
    strengths.push("Good use of standard resume sections");
  }
  if (actionVerbsUsed.length >= 3) {
    strengths.push("Good use of action verbs");
  }
  if (quantifiedBullets.length > 0) {
    strengths.push("Contains measurable achievements");
  }

  const improvements = [];

  if (!hasEmail || !hasPhone) {
    improvements.push({
      priority: "critical",
      category: "ats",
      title: "Improve contact information",
      description: "Add a clearly visible email address and phone number."
    });
  }

  missingEssentialSections.forEach(section => {
    improvements.push({
      priority: "high",
      category: "ats",
      title: `Add ${section} section`,
      description: `Include a clearly labelled ${section} section.`
    });
  });

  if (quantifiedBullets.length === 0) {
    improvements.push({
      priority: "medium",
      category: "impact",
      title: "Add measurable achievements",
      description: "Use genuine numbers, percentages or measurable results."
    });
  }

  if (weakWordsOrBuzzwordsFound.length > 0) {
    improvements.push({
      priority: "medium",
      category: "grammar",
      title: "Replace weak phrases",
      description: `Review these phrases: ${weakWordsOrBuzzwordsFound.join(", ")}`
    });
  }

  if (skillsScore < 50) {
    improvements.push({
      priority: "medium",
      category: "skills",
      title: "Improve technical skills section",
      description: "Add relevant technical skills that you genuinely possess."
    });
  }

  return {
    overallScore,
    scoreBreakdown: {
      atsScore,
      contentScore,
      impactScore,
      structureScore,
      skillsScore
    },
    atsChecks: {
      isAtsFriendlyFileFormat: formatScore > 0,
      hasStandardSectionHeadings: detectedSections.length >= 4,
      isContactInfoParseable: hasEmail && hasPhone,
      hasComplexTablesOrGraphics: false,
      lengthAppropriate: wordCount >= 200 && wordCount <= 1200,
      detectedSections,
      missingEssentialSections
    },
    metrics: {
      totalWordCount: wordCount,
      bulletPointsCount: bullets.length,
      quantifiedBulletsCount: quantifiedBullets.length,
      quantifiedBulletsPercentage: bullets.length
        ? Math.round(quantifiedBullets.length / bullets.length * 100)
        : 0,
      actionVerbsUsed,
      weakWordsOrBuzzwordsFound,
      repetitionIssues: []
    },
    sectionAudits,
    improvements,
    strengths,
    summary: `Your resume received an overall score of ${overallScore}/100 and an ATS compatibility score of ${atsScore}/100.`
  };
}

module.exports = analyzeResume;
