const API_KEY = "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";
const BASE_URL = "https://openrouter.ai/api/v1/chat/completions";

// AI Prompt Templates
const PROMPTS = {
  postEnhancer: (text, tone = 'professional') => `
    As a LinkedIn content strategist, enhance this post to maximize engagement:
    
    Original Post: "${text}"
    
    Tone: ${tone}
    
    Provide:
    1. **Enhanced Post**: Rewrite with better hook, formatting, and flow
    2. **Engagement Tips**: 3 specific suggestions for better performance
    3. **Hashtags**: 5-7 relevant trending hashtags
    4. **Best Time**: Optimal posting time for this content type
    
    Format your response clearly with these sections.
  `,
  
  icebreaker: (profileText) => `
    Based on this LinkedIn profile/post content, create personalized networking messages:
    
    Content: "${profileText}"
    
    Generate:
    1. **Connection Request Message** (under 200 chars)
    2. **Follow-up DM** (conversational, value-focused)
    3. **Talking Points** (3 shared interests/topics)
    4. **Collaboration Ideas** (2 potential ways to work together)
    
    Make it authentic and value-driven, not salesy.
  `,
  
  jobInsights: (jobPost) => `
    Analyze this job posting with recruiter-level insights:
    
    Job Post: "${jobPost}"
    
    Provide:
    1. **Must-Have Skills** (with % importance 1-100)
    2. **Nice-to-Have Skills** (with % importance 1-100) 
    3. **Hidden Requirements** (reading between the lines)
    4. **Salary Range** (realistic estimate with reasoning)
    5. **Company Culture Clues** (what the language reveals)
    6. **Application Strategy** (how to stand out)
    7. **Resume Keywords** (top 10 ATS-friendly terms to include)
    
    Be specific and actionable.
  `,
  
  profileAnalyzer: (profileContent) => `
    Analyze this LinkedIn profile like a top recruiter:
    
    Profile: "${profileContent}"
    
    Provide:
    1. **Recruiter's First Impression** (honest assessment)
    2. **Profile Strength Score** (1-100 with breakdown)
    3. **Missing Elements** (what's hurting visibility)
    4. **Keyword Gap Analysis** (missing industry terms)
    5. **Optimization Priority** (top 3 changes to make)
    6. **Competitive Positioning** (how to stand out)
    
    Be brutally honest and constructive.
  `,
  
  commentAssist: (postContent) => `
    Generate thoughtful LinkedIn comments for this post:
    
    Post: "${postContent}"
    
    Create 3 different comment styles:
    1. **Insightful**: Add valuable industry perspective
    2. **Question-based**: Ask thought-provoking follow-up
    3. **Experience-sharing**: Relate with personal/professional example
    
    Each comment should be 50-100 words, authentic, and drive engagement.
  `,
  
  contentDigest: (longContent) => `
    Transform this content into LinkedIn-ready insights:
    
    Content: "${longContent}"
    
    Provide:
    1. **Executive Summary** (3-4 key takeaways)
    2. **Action Items** (specific next steps)
    3. **LinkedIn Post Draft** (engaging version with hook)
    4. **Discussion Points** (3 questions to spark engagement)
    5. **Industry Implications** (broader context/trends)
    
    Make it shareable and valuable to professional networks.
  `,
  
  competitorAnalysis: (competitorContent) => `
    Analyze this competitor's LinkedIn strategy:
    
    Content: "${competitorContent}"
    
    Identify:
    1. **Content Themes** (main topics they focus on)
    2. **Posting Patterns** (frequency, timing insights)
    3. **Engagement Strategy** (what works for them)
    4. **Tone & Voice** (their brand personality)
    5. **Growth Tactics** (how they build following)
    6. **Differentiation Opportunities** (gaps you can fill)
    
    Provide strategic recommendations to outperform them.
  `,
  
  opportunityFinder: (postContent) => `
    Scan this LinkedIn content for hidden business opportunities:
    
    Content: "${postContent}"
    
    Identify:
    1. **Direct Opportunities** (explicit mentions of needs/hiring)
    2. **Implicit Signals** (pain points, challenges mentioned)
    3. **Networking Angles** (ways to add value)
    4. **Partnership Potential** (collaboration possibilities)
    5. **Follow-up Strategy** (how to reach out professionally)
    
    Draft a professional follow-up message template.
  `
};

// Enhanced API call with retry logic and error handling
async function callAI(prompt, retries = 2) {
  for (let i = 0; i <= retries; i++) {
    try {
      const response = await fetch(BASE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${API_KEY}`,
          "HTTP-Referer": "https://linkedin.com",
          "X-Title": "LinkedIn AI Assistant"
        },
        body: JSON.stringify({
          model: "deepseek/deepseek-r1",
          messages: [{
            role: "system",
            content: "You are a LinkedIn expert AI assistant. Provide detailed, actionable insights formatted clearly with markdown headers and bullet points."
          }, {
            role: "user",
            content: prompt
          }],
          temperature: 0.7,
          max_tokens: 2000,
          top_p: 0.9
        })
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      return data.choices?.[0]?.message?.content || "Sorry, I couldn't generate a response. Please try again.";
      
    } catch (error) {
      console.error(`API call attempt ${i + 1} failed:`, error);
      if (i === retries) {
        return `Error: ${error.message}. Please check your connection and try again.`;
      }
      await new Promise(resolve => setTimeout(resolve, 1000 * (i + 1))); // Exponential backoff
    }
  }
}

// Message handler for different AI actions
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  const { action, text, options } = message;

  switch (action) {
    case 'postEnhancer':
      callAI(PROMPTS.postEnhancer(text, options?.tone || 'professional'))
        .then(result => sendResponse({ success: true, result }))
        .catch(error => sendResponse({ success: false, error: error.message }));
      break;

    case 'icebreaker':
      callAI(PROMPTS.icebreaker(text))
        .then(result => sendResponse({ success: true, result }))
        .catch(error => sendResponse({ success: false, error: error.message }));
      break;

    case 'jobInsights':
      callAI(PROMPTS.jobInsights(text))
        .then(result => sendResponse({ success: true, result }))
        .catch(error => sendResponse({ success: false, error: error.message }));
      break;

    case 'profileAnalyzer':
      callAI(PROMPTS.profileAnalyzer(text))
        .then(result => sendResponse({ success: true, result }))
        .catch(error => sendResponse({ success: false, error: error.message }));
      break;

    case 'commentAssist':
      callAI(PROMPTS.commentAssist(text))
        .then(result => sendResponse({ success: true, result }))
        .catch(error => sendResponse({ success: false, error: error.message }));
      break;

    case 'contentDigest':
      callAI(PROMPTS.contentDigest(text))
        .then(result => sendResponse({ success: true, result }))
        .catch(error => sendResponse({ success: false, error: error.message }));
      break;

    case 'competitorAnalysis':
      callAI(PROMPTS.competitorAnalysis(text))
        .then(result => sendResponse({ success: true, result }))
        .catch(error => sendResponse({ success: false, error: error.message }));
      break;

    case 'opportunityFinder':
      callAI(PROMPTS.opportunityFinder(text))
        .then(result => sendResponse({ success: true, result }))
        .catch(error => sendResponse({ success: false, error: error.message }));
      break;

    default:
      sendResponse({ success: false, error: 'Unknown action type' });
  }

  return true; // Keep message channel open for async response
});

// Analytics and usage tracking (privacy-focused)
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({
    installDate: Date.now(),
    usageStats: {
      postEnhancer: 0,
      icebreaker: 0,
      jobInsights: 0,
      profileAnalyzer: 0,
      commentAssist: 0,
      contentDigest: 0,
      competitorAnalysis: 0,
      opportunityFinder: 0
    }
  });
});

// Track feature usage
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'trackUsage') {
    chrome.storage.local.get(['usageStats'], (result) => {
      const stats = result.usageStats || {};
      stats[message.feature] = (stats[message.feature] || 0) + 1;
      chrome.storage.local.set({ usageStats: stats });
    });
  }
});