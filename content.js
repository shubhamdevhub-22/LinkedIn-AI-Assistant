class LinkedInAIAssistant {
    constructor() {
        this.popupMenu = null;
        this.resultModal = null;
        this.isProcessing = false;
        this.industryDatabase = this.initializeIndustryDatabase();
        this.init();
    }

    initializeIndustryDatabase() {
        return {
            'technology': {
                keywords: ['software', 'tech', 'developer', 'engineer', 'programming', 'data', 'ai', 'ml', 'cloud', 'saas', 'startup', 'digital', 'cyber', 'blockchain', 'fintech', 'edtech'],
                painPoints: ['technical debt', 'scalability', 'security', 'innovation', 'digital transformation'],
                trends: ['AI/ML adoption', 'cloud migration', 'remote work tools', 'cybersecurity', 'automation'],
                commonGoals: ['technical excellence', 'innovation', 'efficiency', 'user experience']
            },
            'healthcare': {
                keywords: ['health', 'medical', 'physician', 'nurse', 'hospital', 'clinical', 'patient', 'pharmaceutical', 'biotech', 'healthcare', 'medicine'],
                painPoints: ['patient care', 'regulatory compliance', 'cost management', 'digital health adoption'],
                trends: ['telemedicine', 'digital health', 'personalized medicine', 'healthcare AI', 'patient experience'],
                commonGoals: ['patient outcomes', 'care quality', 'accessibility', 'innovation']
            },
            'finance': {
                keywords: ['finance', 'banking', 'investment', 'accounting', 'financial', 'analyst', 'trader', 'portfolio', 'risk', 'capital', 'wealth'],
                painPoints: ['regulatory changes', 'digital disruption', 'risk management', 'customer expectations'],
                trends: ['fintech innovation', 'digital banking', 'cryptocurrency', 'ESG investing', 'robo-advisors'],
                commonGoals: ['portfolio growth', 'risk mitigation', 'client satisfaction', 'compliance']
            },
            'marketing': {
                keywords: ['marketing', 'brand', 'advertising', 'digital marketing', 'content', 'social media', 'campaign', 'seo', 'growth'],
                painPoints: ['attribution', 'customer acquisition', 'brand differentiation', 'ROI measurement'],
                trends: ['personalization', 'influencer marketing', 'video content', 'marketing automation', 'customer experience'],
                commonGoals: ['brand awareness', 'lead generation', 'customer engagement', 'conversion optimization']
            },
            'sales': {
                keywords: ['sales', 'business development', 'account management', 'revenue', 'quota', 'pipeline', 'crm', 'prospecting'],
                painPoints: ['lead quality', 'sales cycle length', 'competition', 'quota pressure'],
                trends: ['social selling', 'sales automation', 'predictive analytics', 'video prospecting', 'account-based selling'],
                commonGoals: ['quota achievement', 'relationship building', 'pipeline growth', 'customer retention']
            },
            'consulting': {
                keywords: ['consultant', 'consulting', 'strategy', 'advisory', 'transformation', 'implementation', 'mckinsey', 'deloitte', 'pwc'],
                painPoints: ['client expectations', 'project delivery', 'talent retention', 'market competition'],
                trends: ['digital consulting', 'sustainability consulting', 'data-driven insights', 'agile methodologies'],
                commonGoals: ['client success', 'thought leadership', 'business impact', 'expertise development']
            },
            'education': {
                keywords: ['education', 'teacher', 'professor', 'academic', 'university', 'school', 'learning', 'curriculum', 'student'],
                painPoints: ['student engagement', 'educational technology', 'funding', 'assessment methods'],
                trends: ['online learning', 'personalized education', 'educational technology', 'skill-based learning'],
                commonGoals: ['student success', 'educational innovation', 'accessibility', 'learning outcomes']
            },
            'manufacturing': {
                keywords: ['manufacturing', 'production', 'operations', 'supply chain', 'quality', 'lean', 'factory', 'industrial'],
                painPoints: ['supply chain disruption', 'automation', 'quality control', 'cost optimization'],
                trends: ['Industry 4.0', 'IoT integration', 'predictive maintenance', 'sustainability', 'automation'],
                commonGoals: ['operational efficiency', 'quality improvement', 'cost reduction', 'innovation']
            }
        };
    }

    init() {
        this.createStyles();
        this.bindEvents();
        this.addProfileAnalyzer();
        this.observePageChanges();
    }

    createStyles() {
        if (document.getElementById('linkedin-ai-styles')) return;

        const styles = document.createElement('style');
        styles.id = 'linkedin-ai-styles';
        styles.textContent = `
      .ai-popup-menu {
        position: absolute;
        z-index: 999999;
        background: linear-gradient(135deg, rgba(10, 10, 10, 0.98) 0%, rgba(25, 25, 25, 0.98) 100%);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 16px;
        padding: 12px;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.05);
        backdrop-filter: blur(20px);
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        min-width: 320px;
        animation: slideIn 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
      }

      @keyframes slideIn {
        from { opacity: 0; transform: translateY(-10px) scale(0.95); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }

      .ai-menu-header {
        color: #fff;
        font-size: 14px;
        font-weight: 600;
        margin-bottom: 12px;
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .ai-menu-header::before {
        content: '🤖';
        font-size: 16px;
      }

      .ai-menu-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
      }

      .ai-action-btn {
        background: linear-gradient(135deg, #0073b1 0%, #005885 100%);
        border: none;
        border-radius: 10px;
        padding: 12px 8px;
        color: #fff;
        font-size: 11px;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.2s ease;
        text-align: center;
        line-height: 1.3;
        position: relative;
        overflow: hidden;
      }

      .ai-action-btn::before {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
        transition: left 0.5s ease;
      }

      .ai-action-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 25px rgba(0, 115, 177, 0.4);
      }

      .ai-action-btn:hover::before {
        left: 100%;
      }

      .ai-action-btn:active {
        transform: translateY(0);
      }

      .ai-result-modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        backdrop-filter: blur(5px);
        z-index: 1000000;
        display: flex;
        align-items: center;
        justify-content: center;
        animation: fadeIn 0.3s ease;
      }

      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }

      .ai-result-content {
        background: linear-gradient(145deg, #1a1a1a 0%, #2d2d2d 100%);
        border-radius: 20px;
        padding: 32px;
        max-width: 800px;
        max-height: 80vh;
        overflow-y: auto;
        margin: 20px;
        box-shadow: 0 25px 50px rgba(0, 0, 0, 0.5);
        border: 1px solid rgba(255, 255, 255, 0.1);
        position: relative;
        animation: slideUp 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
      }

      @keyframes slideUp {
        from { opacity: 0; transform: translateY(30px) scale(0.95); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }

      .ai-result-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 24px;
        padding-bottom: 16px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      }

      .ai-result-title {
        color: #fff;
        font-size: 22px;
        font-weight: 700;
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .ai-close-btn {
        background: rgba(255, 255, 255, 0.1);
        border: none;
        border-radius: 50%;
        width: 36px;
        height: 36px;
        color: #fff;
        font-size: 18px;
        cursor: pointer;
        transition: all 0.2s ease;
      }

      .ai-close-btn:hover {
        background: rgba(255, 255, 255, 0.2);
        transform: rotate(90deg);
      }

      .ai-result-body {
        color: #e0e0e0;
        font-size: 15px;
        line-height: 1.7;
      }

      .ai-result-body h1, .ai-result-body h2, .ai-result-body h3 {
        color: #fff;
        margin-top: 24px;
        margin-bottom: 12px;
      }

      .ai-result-body h2 {
        font-size: 18px;
        border-left: 4px solid #0073b1;
        padding-left: 12px;
      }

      .ai-result-body ul, .ai-result-body ol {
        padding-left: 20px;
        margin: 12px 0;
      }

      .ai-result-body li {
        margin-bottom: 8px;
      }

      .ai-result-body code {
        background: rgba(255, 255, 255, 0.1);
        padding: 2px 6px;
        border-radius: 4px;
        font-family: 'SF Mono', Monaco, monospace;
      }

      .ai-result-body blockquote {
        border-left: 3px solid #0073b1;
        padding-left: 16px;
        margin: 16px 0;
        font-style: italic;
        color: #b0b0b0;
      }

      .ai-loading {
        display: flex;
        align-items: center;
        gap: 12px;
        color: #0073b1;
        font-weight: 500;
      }

      .ai-spinner {
        width: 20px;
        height: 20px;
        border: 2px solid rgba(0, 115, 177, 0.3);
        border-top: 2px solid #0073b1;
        border-radius: 50%;
        animation: spin 1s linear infinite;
      }

      @keyframes spin {
        to { transform: rotate(360deg); }
      }

      .ai-profile-analyzer {
        position: relative;
        display: inline-block;
        margin-left: 12px;
      }

      .ai-analyze-profile-btn {
        background: linear-gradient(135deg, #0073b1, #005885);
        color: white;
        border: none;
        padding: 8px 16px;
        border-radius: 20px;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.2s ease;
        box-shadow: 0 2px 10px rgba(0, 115, 177, 0.3);
      }

      .ai-analyze-profile-btn:hover {
        transform: translateY(-1px);
        box-shadow: 0 4px 20px rgba(0, 115, 177, 0.4);
      }

      .ai-copy-btn {
        background: rgba(255, 255, 255, 0.1);
        border: 1px solid rgba(255, 255, 255, 0.2);
        color: #fff;
        padding: 8px 16px;
        border-radius: 8px;
        font-size: 12px;
        cursor: pointer;
        margin-top: 16px;
        transition: all 0.2s ease;
      }

      .ai-copy-btn:hover {
        background: rgba(255, 255, 255, 0.2);
      }

      .ai-tone-selector {
        display: flex;
        gap: 6px;
        margin: 8px 0;
        padding: 8px;
        background: rgba(255, 255, 255, 0.05);
        border-radius: 8px;
      }

      .ai-tone-btn {
        background: transparent;
        border: 1px solid rgba(255, 255, 255, 0.2);
        color: #ccc;
        padding: 4px 8px;
        border-radius: 6px;
        font-size: 10px;
        cursor: pointer;
        transition: all 0.2s ease;
      }

      .ai-tone-btn.active {
        background: #0073b1;
        border-color: #0073b1;
        color: white;
      }

      .ai-icebreaker-options {
        display: flex;
        flex-direction: column;
        gap: 6px;
        margin: 8px 0;
        padding: 8px;
        background: rgba(255, 255, 255, 0.05);
        border-radius: 8px;
      }

      .ai-icebreaker-type {
        display: flex;
        gap: 4px;
        flex-wrap: wrap;
      }

      .ai-icebreaker-type-btn {
        background: transparent;
        border: 1px solid rgba(255, 255, 255, 0.2);
        color: #ccc;
        padding: 3px 6px;
        border-radius: 4px;
        font-size: 9px;
        cursor: pointer;
        transition: all 0.2s ease;
      }

      .ai-icebreaker-type-btn.active {
        background: #0073b1;
        border-color: #0073b1;
        color: white;
      }

      .ai-industry-badge {
        display: inline-block;
        background: linear-gradient(135deg, #28a745, #20c997);
        color: white;
        padding: 2px 8px;
        border-radius: 12px;
        font-size: 10px;
        font-weight: 600;
        margin: 2px;
      }

      .ai-confidence-indicator {
        display: flex;
        align-items: center;
        gap: 6px;
        margin-top: 8px;
        font-size: 11px;
        color: #ccc;
      }

      .ai-confidence-bar {
        width: 60px;
        height: 4px;
        background: rgba(255, 255, 255, 0.1);
        border-radius: 2px;
        overflow: hidden;
      }

      .ai-confidence-fill {
        height: 100%;
        background: linear-gradient(90deg, #ff4757, #ffa726, #66bb6a);
        border-radius: 2px;
        transition: width 0.3s ease;
      }

      .ai-message-card {
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 12px;
        padding: 16px;
        margin: 12px 0;
        position: relative;
      }

      .ai-message-header {
        display: flex;
        justify-content: between;
        align-items: center;
        margin-bottom: 8px;
      }

      .ai-message-type {
        font-size: 11px;
        font-weight: 600;
        color: #0073b1;
        text-transform: uppercase;
      }

      .ai-message-confidence {
        font-size: 10px;
        color: #28a745;
      }

      .ai-message-text {
        color: #e0e0e0;
        line-height: 1.5;
        margin-bottom: 8px;
      }

      .ai-message-tips {
        font-size: 11px;
        color: #999;
        font-style: italic;
      }
    `;
        document.head.appendChild(styles);
    }

    bindEvents() {
        let selectionTimeout;

        document.addEventListener('mouseup', (e) => {
            clearTimeout(selectionTimeout);
            selectionTimeout = setTimeout(() => {
                this.handleTextSelection(e);
            }, 100);
        });

        document.addEventListener('click', (e) => {
            if (!e.target.closest('.ai-popup-menu') && !e.target.closest('.ai-result-modal')) {
                this.closePopup();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closePopup();
                this.closeModal();
            }
        });
    }

    handleTextSelection(event) {
        const selection = window.getSelection();
        const selectedText = selection.toString().trim();

        if (selectedText.length > 10 && selection.rangeCount > 0) {
            const rect = selection.getRangeAt(0).getBoundingClientRect();
            if (rect.width && rect.height) {
                const x = rect.right + window.scrollX + 10;
                const y = rect.top + window.scrollY - 10;
                this.createPopupMenu(x, y, selectedText);
            }
        } else if (selectedText.length === 0) {
            this.closePopup();
        }
    }

    createPopupMenu(x, y, text) {
        this.closePopup();

        this.popupMenu = document.createElement('div');
        this.popupMenu.className = 'ai-popup-menu';
        this.popupMenu.style.left = `${Math.min(x, window.innerWidth - 350)}px`;
        this.popupMenu.style.top = `${Math.max(y, 10)}px`;

        const contextType = this.detectContentContext(text);
        const actions = this.getContextualActions(contextType);

        this.popupMenu.innerHTML = `
      <div class="ai-menu-header">LinkedIn AI Assistant</div>
      <div class="ai-menu-grid">
        ${actions.map(action => `
          <button class="ai-action-btn" data-action="${action.id}" data-text="${encodeURIComponent(text)}">
            ${action.emoji} ${action.label}
          </button>
        `).join('')}
      </div>
    `;

        // Add enhanced options for icebreaker
        if (actions.some(a => a.id === 'icebreaker')) {
            const icebreakerOptions = document.createElement('div');
            icebreakerOptions.className = 'ai-icebreaker-options';
            icebreakerOptions.innerHTML = `
        <div style="color: #ccc; font-size: 10px; margin-bottom: 4px;">Icebreaker Style:</div>
        <div class="ai-icebreaker-type">
          <button class="ai-icebreaker-type-btn active" data-type="professional">Professional</button>
          <button class="ai-icebreaker-type-btn" data-type="casual">Casual</button>
          <button class="ai-icebreaker-type-btn" data-type="referral">Referral</button>
          <button class="ai-icebreaker-type-btn" data-type="value">Value-First</button>
          <button class="ai-icebreaker-type-btn" data-type="question">Question</button>
        </div>
      `;
            this.popupMenu.appendChild(icebreakerOptions);

            icebreakerOptions.addEventListener('click', (e) => {
                if (e.target.classList.contains('ai-icebreaker-type-btn')) {
                    icebreakerOptions.querySelectorAll('.ai-icebreaker-type-btn').forEach(btn => btn.classList.remove('active'));
                    e.target.classList.add('active');
                }
            });
        }

        // Add tone selector for post enhancer
        if (actions.some(a => a.id === 'postEnhancer')) {
            const toneSelector = document.createElement('div');
            toneSelector.className = 'ai-tone-selector';
            toneSelector.innerHTML = `
        <button class="ai-tone-btn active" data-tone="professional">Professional</button>
        <button class="ai-tone-btn" data-tone="storyteller">Storyteller</button>
        <button class="ai-tone-btn" data-tone="expert">Expert</button>
      `;
            this.popupMenu.appendChild(toneSelector);

            toneSelector.addEventListener('click', (e) => {
                if (e.target.classList.contains('ai-tone-btn')) {
                    toneSelector.querySelectorAll('.ai-tone-btn').forEach(btn => btn.classList.remove('active'));
                    e.target.classList.add('active');
                }
            });
        }

        this.popupMenu.addEventListener('click', (e) => {
            if (e.target.classList.contains('ai-action-btn')) {
                const action = e.target.dataset.action;
                let text = decodeURIComponent(e.target.dataset.text);
                const tone = this.popupMenu.querySelector('.ai-tone-btn.active')?.dataset.tone;
                const icebreakerType = this.popupMenu.querySelector('.ai-icebreaker-type-btn.active')?.dataset.type;
                // For icebreaker, always use full profile text
                if (action === 'icebreaker') {
                    text = this.extractProfileText();
                    console.log('text33333333333333333', text)
                }
                this.handleAIAction(action, text, { tone, icebreakerType });
            }
        });

        document.body.appendChild(this.popupMenu);
    }

    detectContentContext(text) {
        const linkedin = window.location.hostname.includes('linkedin.com');
        if (!linkedin) return 'general';

        // Detect different LinkedIn contexts
        if (text.includes('years of experience') || text.includes('responsibilities') || text.includes('requirements')) {
            return 'jobPost';
        }

        if (text.includes('CEO') || text.includes('CTO') || text.includes('Director') || text.includes('Manager')) {
            return 'profile';
        }

        if (text.length > 500) {
            return 'longContent';
        }

        if (text.includes('#') || text.includes('thoughts') || text.includes('excited to share')) {
            return 'post';
        }

        return 'general';
    }

    getContextualActions(context) {
        const allActions = [
            { id: 'icebreaker', label: 'Smart Icebreaker', emoji: '🤝', contexts: ['profile', 'post', 'general'] },
            { id: 'postEnhancer', label: 'Enhance Post', emoji: '✨', contexts: ['post', 'general'] },
            { id: 'jobInsights', label: 'Job Insights', emoji: '📊', contexts: ['jobPost', 'general'] },
            { id: 'profileAnalyzer', label: 'Profile Analysis', emoji: '👤', contexts: ['profile', 'general'] },
            { id: 'commentAssist', label: 'Smart Comment', emoji: '💬', contexts: ['post', 'general'] },
            { id: 'contentDigest', label: 'Content Digest', emoji: '📝', contexts: ['longContent', 'general'] },
            { id: 'competitorAnalysis', label: 'Competitor Intel', emoji: '🔍', contexts: ['profile', 'post'] },
            { id: 'opportunityFinder', label: 'Find Opportunities', emoji: '💎', contexts: ['post', 'general'] }
        ];

        return allActions.filter(action =>
            action.contexts.includes(context) || action.contexts.includes('general')
        ).slice(0, 8);
    }

    // Enhanced industry detection
    detectIndustry(text) {
        const textLower = text.toLowerCase();
        const industryScores = {};

        // Score each industry based on keyword matches
        for (const [industry, data] of Object.entries(this.industryDatabase)) {
            let score = 0;
            data.keywords.forEach(keyword => {
                const occurrences = (textLower.match(new RegExp(keyword, 'g')) || []).length;
                score += occurrences * (keyword.length > 5 ? 2 : 1);
            });
            industryScores[industry] = score;
        }

        // Find the industry with the highest score
        const topIndustry = Object.keys(industryScores).reduce((a, b) =>
            industryScores[a] > industryScores[b] ? a : b
        );

        const confidence = Math.min(industryScores[topIndustry] * 10, 100);

        return {
            industry: confidence > 20 ? topIndustry : 'general',
            confidence: confidence,
            allScores: industryScores
        };
    }

    // Extract profile insights for personalization
    extractProfileInsights(text) {
        const insights = {
            name: this.extractName(),
            company: this.extractCompany(text),
            role: this.extractRole(text),
            experience: this.extractExperience(text),
            skills: this.extractSkills(text),
            education: this.extractEducation(text),
            achievements: this.extractAchievements(text),
            interests: this.extractInterests(text)
        };
        console.log('insights', insights)
        return insights;
    }

    extractName() {
        // Try to extract name from LinkedIn profile
        const nameSelectors = [
            '.pv-text-details__left-panel h1',
            '.t-24.t-black.t-normal',
            '.profile-detail .full-name'
        ];

        for (const selector of nameSelectors) {
            const element = document.querySelector(selector);
            if (element) {
                return element.textContent.trim().split(' ')[0]; // First name only
            }
        }
        return null;
    }

    extractCompany(text) {
        const companyPatterns = [
            /at\s+([A-Z][a-zA-Z\s&]+)(?:\s|$)/g,
            /company:\s*([A-Z][a-zA-Z\s&]+)/gi,
            /work at\s+([A-Z][a-zA-Z\s&]+)/gi
        ];

        for (const pattern of companyPatterns) {
            const match = text.match(pattern);
            if (match) {
                return match[1]?.trim();
            }
        }
        return null;
    }

    extractRole(text) {
        const roleKeywords = ['CEO', 'CTO', 'Manager', 'Director', 'Lead', 'Senior', 'Principal', 'Head of', 'VP'];
        const textLower = text.toLowerCase();

        for (const keyword of roleKeywords) {
            if (textLower.includes(keyword.toLowerCase())) {
                return keyword;
            }
        }
        return null;
    }

    extractExperience(text) {
        const expMatch = text.match(/(\d+)\+?\s*years?\s*(?:of\s*)?experience/i);
        return expMatch ? parseInt(expMatch[1]) : null;
    }

    extractSkills(text) {
        const skillKeywords = ['JavaScript', 'Python', 'React', 'AWS', 'Docker', 'Kubernetes', 'Machine Learning', 'Data Science', 'Sales', 'Marketing'];
        return skillKeywords.filter(skill =>
            text.toLowerCase().includes(skill.toLowerCase())
        ).slice(0, 5);
    }

    extractEducation(text) {
        const eduMatch = text.match(/(University|College|Institute|School)\s+of\s+([A-Z][a-zA-Z\s]+)/i);
        return eduMatch ? eduMatch[0] : null;
    }

    extractAchievements(text) {
        const achievementKeywords = ['award', 'recognition', 'published', 'speaker', 'patent', 'certification'];
        return achievementKeywords.filter(keyword =>
            text.toLowerCase().includes(keyword)
        );
    }

    extractInterests(text) {
        const interestKeywords = ['passionate about', 'interested in', 'focus on', 'specialize in'];
        for (const keyword of interestKeywords) {
            const index = text.toLowerCase().indexOf(keyword);
            if (index !== -1) {
                const afterKeyword = text.slice(index + keyword.length, index + keyword.length + 100);
                return afterKeyword.split('.')[0]?.trim();
            }
        }
        return null;
    }

    // Generate industry-specific icebreakers
    generateIndustryIcebreakers(industry, insights, icebreakerType = 'professional') {
        const industryData = this.industryDatabase[industry] || this.industryDatabase['technology'];
        const messages = [];

        const name = insights.name || '[Name]';
        const company = insights.company || '[Company]';
        const role = insights.role || '[Role]';
        const experience = insights.experience;
        const skills = insights.skills || [];
        const interests = insights.interests;

        // Base templates by type
        const templates = {
            professional: [
                {
                    text: `Hi ${name}, I came across your profile and was impressed by your work at ${company}. I'm particularly interested in your experience with ${industryData.commonGoals[0]}. Would love to connect and potentially share insights about ${industryData.trends[0]}.`,
                    tips: 'Professional tone, mentions specific interests, suggests mutual value'
                },
                {
                    text: `Hello ${name}, I noticed we both work in ${industry} and I'm fascinated by your background in ${role}. I've been following developments in ${industryData.trends[1]} and would appreciate your perspective. Happy to connect!`,
                    tips: 'Shows industry knowledge, asks for expertise, builds commonality'
                },
                {
                    text: `Hi ${name}, your experience at ${company} caught my attention, especially your focus on ${industryData.commonGoals[1]}. I'm working on similar challenges around ${industryData.painPoints[0]} and would value connecting with someone who understands the landscape.`,
                    tips: 'Identifies shared challenges, positions as peer, specific industry knowledge'
                }
            ],
            casual: [
                {
                    text: `Hey ${name}! Love what you're doing at ${company}. I'm also passionate about ${industryData.commonGoals[0]} and would be great to chat about ${industryData.trends[0]} sometime. Mind if we connect?`,
                    tips: 'Friendly tone, shows enthusiasm, casual invitation'
                },
                {
                    text: `Hi ${name}, stumbled across your profile and your work in ${industry} is really cool! I'm curious about your take on ${industryData.trends[1]} - seems like something you'd have great insights on. Would love to connect!`,
                    tips: 'Conversational, shows genuine interest, complimentary'
                },
                {
                    text: `Hey there! Saw your background at ${company} and thought it was awesome. I'm dealing with similar ${industryData.painPoints[0]} challenges and would love to hear your thoughts. Connect?`,
                    tips: 'Informal greeting, relates to their work, direct ask'
                }
            ],
            referral: [
                {
                    text: `Hi ${name}, I was referred to you by [Mutual Connection] who spoke highly of your expertise in ${industry}. I'm particularly interested in your insights on ${industryData.trends[0]} and would love to connect.`,
                    tips: 'Leverages social proof, shows specific interest, warm introduction'
                },
                {
                    text: `Hello ${name}, [Mutual Connection] mentioned you're doing incredible work at ${company} around ${industryData.commonGoals[0]}. I'd love to learn from your experience and potentially explore collaboration opportunities.`,
                    tips: 'Name-drops connection, specific about their work, suggests partnership'
                },
                {
                    text: `Hi ${name}, [Mutual Connection] recommended I reach out given our shared interest in ${industryData.trends[1]}. Your background at ${company} is exactly the perspective I've been looking for. Would you be open to connecting?`,
                    tips: 'Uses referral effectively, shows research, clear value proposition'
                }
            ],
            value: [
                {
                    text: `Hi ${name}, I came across an interesting article about ${industryData.trends[0]} that I thought you might find valuable given your work at ${company}. I'd be happy to share it if you're interested in connecting.`,
                    tips: 'Leads with value, shows thoughtfulness, soft connection request'
                },
                {
                    text: `Hello ${name}, I've been working on solutions for ${industryData.painPoints[0]} - a challenge I imagine you face at ${company} too. I'd love to share some insights and learn from your approach. Would you be open to connecting?`,
                    tips: 'Offers solution to their likely problems, reciprocal value exchange'
                },
                {
                    text: `Hi ${name}, I have some data/insights about ${industryData.trends[1]} trends that might be relevant to your work in ${role}. Happy to share if you'd find it useful - would love to connect and potentially collaborate.`,
                    tips: 'Specific value offer, role-targeted, collaboration hint'
                }
            ],
            question: [
                {
                    text: `Hi ${name}, I'm curious about your perspective on ${industryData.trends[0]} in the ${industry} space. Your experience at ${company} would provide valuable insights. Would you be open to a brief conversation?`,
                    tips: 'Opens with curiosity, validates their expertise, specific ask'
                },
                {
                    text: `Hello ${name}, I've been researching ${industryData.painPoints[0]} challenges and noticed your extensive background in this area. What do you think are the biggest opportunities for improvement? Would love to connect and hear your thoughts.`,
                    tips: 'Shows research, asks thoughtful question, positions them as expert'
                },
                {
                    text: `Hi ${name}, quick question - what's your take on how ${industryData.trends[1]} is changing the ${industry} landscape? Your role at ${company} gives you a unique vantage point I'd love to learn from.`,
                    tips: 'Direct question, acknowledges unique position, learning focused'
                }
            ]
        };

        // Get templates for the selected type
        const selectedTemplates = templates[icebreakerType] || templates['professional'];

        // Customize templates with extracted insights
        selectedTemplates.forEach((template, index) => {
            let customizedText = template.text;

            // Add specific customizations based on extracted insights
            if (skills.length > 0) {
                customizedText = customizedText.replace(industryData.commonGoals[0], skills[0]);
            }

            if (experience && experience > 5) {
                customizedText += ` Your ${experience}+ years of experience would provide valuable perspective.`;
            }

            if (interests) {
                customizedText = customizedText.replace(industryData.trends[0], interests);
            }

            messages.push({
                type: icebreakerType.charAt(0).toUpperCase() + icebreakerType.slice(1),
                text: customizedText,
                tips: template.tips,
                confidence: this.calculateMessageConfidence(insights, industryData)
            });
        });

        // Add industry-specific follow-up suggestions
        messages.push({
            type: 'Follow-up',
            text: `Follow-up message (if no response in 1 week): "Hi ${name}, I realize you're probably quite busy. I'm still interested in your thoughts on ${industryData.trends[0]} when you have a moment. No pressure!"`,
            tips: 'Polite follow-up, acknowledges busy schedule, maintains interest',
            confidence: 75
        });

        return messages;
    }

    calculateMessageConfidence(insights, industryData) {
        let confidence = 50; // Base confidence

        if (insights.name && insights.name !== '[Name]') confidence += 15;
        if (insights.company && insights.company !== '[Company]') confidence += 15;
        if (insights.role && insights.role !== '[Role]') confidence += 10;
        if (insights.skills && insights.skills.length > 0) confidence += 10;
        if (insights.experience) confidence += 5;
        if (insights.interests) confidence += 5;

        return Math.min(confidence, 95);
    }

    async handleAIAction(action, text, options = {}) {
        if (this.isProcessing) return;

        this.closePopup();
        this.isProcessing = true;

        this.showLoadingModal(action);

        // Track usage
        if (typeof chrome !== 'undefined' && chrome.runtime) {
            chrome.runtime.sendMessage({ action: 'trackUsage', feature: action });
        }

        try {
            let response;

            if (action === 'icebreaker') {
                response = await this.generateSmartIcebreakers(text, options);
            } else {
                response = await this.simulateAIResponse(action, text, options);
            }

            if (response.success) {
                this.showResultModal(action, response.result, text, response.metadata);
            } else {
                this.showErrorModal(response.error);
            }
        } catch (error) {
            this.showErrorModal(error.message);
        } finally {
            this.isProcessing = false;
        }
    }

    // Enhanced icebreaker generation
    async generateSmartIcebreakers(text, options = {}) {
        console.log('text---333333', text)
        return new Promise((resolve) => {
            setTimeout(() => {
                // Detect industry and extract insights
                const industryAnalysis = this.detectIndustry(text);
                console.log('industryAnalysis', industryAnalysis)
                const insights = this.extractProfileInsights(text);
                console.log('insights', insights)

                // Generate personalized icebreakers
                const messages = this.generateIndustryIcebreakers(
                    industryAnalysis.industry,
                    insights,
                    options.icebreakerType || 'professional'
                );
                console.log('messages', messages)
                // Format the response
                let result = `**🤖 AI-Powered Icebreakers**\n\n`;

                // Industry analysis section
                result += `**📊 Industry Analysis**\n`;
                result += `Primary Industry: ${industryAnalysis.industry.charAt(0).toUpperCase() + industryAnalysis.industry.slice(1)}\n`;
                result += `Confidence: ${Math.round(industryAnalysis.confidence)}%\n\n`;

                // Profile insights section
                result += `**👤 Profile Insights**\n`;
                if (insights.name) result += `• Name: ${insights.name}\n`;
                if (insights.company) result += `• Company: ${insights.company}\n`;
                if (insights.role) result += `• Role: ${insights.role}\n`;
                if (insights.experience) result += `• Experience: ${insights.experience}+ years\n`;
                if (insights.skills.length > 0) result += `• Key Skills: ${insights.skills.join(', ')}\n`;
                result += '\n';

                // Industry-specific context
                const industryData = this.industryDatabase[industryAnalysis.industry];
                if (industryData) {
                    result += `**🎯 Industry Context**\n`;
                    result += `• Common Pain Points: ${industryData.painPoints.slice(0, 2).join(', ')}\n`;
                    result += `• Current Trends: ${industryData.trends.slice(0, 2).join(', ')}\n`;
                    result += `• Typical Goals: ${industryData.commonGoals.slice(0, 2).join(', ')}\n\n`;
                }

                // Generated messages
                result += `**💬 Personalized Messages**\n\n`;

                messages.forEach((message, index) => {
                    result += `**${index + 1}. ${message.type} Approach** (${message.confidence}% confidence)\n\n`;
                    result += `*Message:*\n"${message.text}"\n\n`;
                    result += `*Strategy Tips:* ${message.tips}\n\n`;
                    result += `---\n\n`;
                });

                // Best practices section
                result += `**💡 Best Practices**\n`;
                result += `• Send messages on Tuesday-Thursday, 9-11 AM for best response rates\n`;
                result += `• Keep initial messages under 75 words\n`;
                result += `• Always personalize with specific details from their profile\n`;
                result += `• Include a clear but soft call-to-action\n`;
                result += `• Follow up once after 7-10 days if no response\n`;

                resolve({
                    success: true,
                    result: result,
                    metadata: {
                        industry: industryAnalysis.industry,
                        confidence: industryAnalysis.confidence,
                        insights: insights,
                        messageCount: messages.length
                    }
                });
            }, 2500);
        });
    }

    // Simulate AI response for other features (keeping existing functionality)
    async simulateAIResponse(action, text, options) {
        return new Promise((resolve) => {
            setTimeout(() => {
                const responses = {
                    postEnhancer: {
                        success: true,
                        result: `**Enhanced LinkedIn Post:**\n\n${text}\n\n**Improvements:**\n• Added engaging hook\n• Improved readability\n• Added relevant hashtags\n• Enhanced call-to-action\n\n**Tone:** ${options.tone || 'Professional'}`
                    },
                    jobInsights: {
                        success: true,
                        result: `**Job Analysis:**\n\n**Key Requirements:**\n• Technical skills needed\n• Years of experience\n• Education requirements\n\n**Match Score:** 85%\n\n**Recommendations:**\n• Highlight relevant experience\n• Mention specific skills\n• Show enthusiasm for role`
                    },
                    profileAnalyzer: {
                        success: true,
                        result: `**Profile Analysis:**\n\n**Strengths:**\n• Strong professional summary\n• Relevant experience\n• Good skill endorsements\n\n**Improvement Areas:**\n• Add more detailed descriptions\n• Include quantifiable achievements\n• Update recent activities\n\n**Overall Score:** 7.5/10`
                    },
                    commentAssist: {
                        success: true,
                        result: `**Smart Comment Suggestions:**\n\n1. "Great insights! I've had similar experiences in my role at [company]. Would love to hear your thoughts on [specific aspect]."\n\n2. "This resonates with me. In my experience, [related insight]. Thanks for sharing!"\n\n3. "Fantastic point! I'd add that [additional perspective]. Looking forward to more content like this."`
                    },
                    contentDigest: {
                        success: true,
                        result: `**Content Summary:**\n\n**Key Points:**\n• Main topic discussion\n• Important statistics mentioned\n• Action items suggested\n\n**Takeaways:**\n• Primary insight\n• Secondary observations\n• Recommended next steps\n\n**Estimated read time:** 3 minutes`
                    },
                    competitorAnalysis: {
                        success: true,
                        result: `**Competitor Intelligence:**\n\n**Company Overview:**\n• Industry position\n• Recent developments\n• Key personnel\n\n**Opportunities:**\n• Potential collaboration areas\n• Market gaps identified\n• Networking possibilities\n\n**Recommendations:**\n• Follow their content\n• Engage strategically\n• Monitor updates`
                    },
                    opportunityFinder: {
                        success: true,
                        result: `**Opportunities Identified:**\n\n**Networking:**\n• Connect with industry leaders\n• Join relevant groups\n• Attend virtual events\n\n**Business:**\n• Potential partnerships\n• Client prospects\n• Collaboration opportunities\n\n**Career:**\n• Job openings\n• Skill development areas\n• Professional growth paths`
                    }
                };

                resolve(responses[action] || { success: false, error: 'Unknown action' });
            }, 2000);
        });
    }

    showLoadingModal(action) {
        this.closeModal();

        const actionNames = {
            icebreaker: 'Analyzing profile & generating smart icebreakers',
            postEnhancer: 'Enhancing your post',
            jobInsights: 'Analyzing job requirements',
            profileAnalyzer: 'Analyzing profile',
            commentAssist: 'Generating smart comments',
            contentDigest: 'Creating content summary',
            competitorAnalysis: 'Gathering competitor intel',
            opportunityFinder: 'Finding opportunities'
        };

        this.resultModal = document.createElement('div');
        this.resultModal.className = 'ai-result-modal';
        this.resultModal.innerHTML = `
      <div class="ai-result-content">
        <div class="ai-loading">
          <div class="ai-spinner"></div>
          ${actionNames[action] || 'Processing'}...
        </div>
      </div>
    `;

        document.body.appendChild(this.resultModal);
    }

    showResultModal(action, result, originalText, metadata = null) {
        this.closeModal();

        const actionTitles = {
            icebreaker: '🤝 Smart Icebreakers',
            postEnhancer: '✨ Post Enhanced',
            jobInsights: '📊 Job Analysis',
            profileAnalyzer: '👤 Profile Analysis',
            commentAssist: '💬 Smart Comments',
            contentDigest: '📝 Content Summary',
            competitorAnalysis: '🔍 Competitor Intel',
            opportunityFinder: '💎 Opportunities Found'
        };

        this.resultModal = document.createElement('div');
        this.resultModal.className = 'ai-result-modal';

        let modalContent = `
      <div class="ai-result-content">
        <div class="ai-result-header">
          <div class="ai-result-title">${actionTitles[action] || 'AI Result'}</div>
          <button class="ai-close-btn">&times;</button>
        </div>
        <div class="ai-result-body">
    `;

        // Add metadata for icebreaker results
        if (action === 'icebreaker' && metadata) {
            modalContent += `
        <div class="ai-confidence-indicator">
          <span>Analysis Confidence:</span>
          <div class="ai-confidence-bar">
            <div class="ai-confidence-fill" style="width: ${metadata.confidence}%"></div>
          </div>
          <span>${Math.round(metadata.confidence)}%</span>
        </div>
        <div style="margin: 12px 0;">
          <span class="ai-industry-badge">${metadata.industry}</span>
          <span style="color: #999; font-size: 11px; margin-left: 8px;">${metadata.messageCount} messages generated</span>
        </div>
      `;
        }

        modalContent += `
          ${this.formatResult(result)}
          <button class="ai-copy-btn">📋 Copy All Messages</button>
        </div>
      </div>
    `;

        this.resultModal.innerHTML = modalContent;

        this.resultModal.querySelector('.ai-close-btn').addEventListener('click', () => {
            this.closeModal();
        });

        this.resultModal.querySelector('.ai-copy-btn').addEventListener('click', () => {
            // For icebreakers, extract just the message text for copying
            let textToCopy = result;
            if (action === 'icebreaker') {
                const messageRegex = /\*Message:\*\n"([^"]+)"/g;
                const messages = [];
                let match;
                while ((match = messageRegex.exec(result)) !== null) {
                    messages.push(match[1]);
                }
                textToCopy = messages.join('\n\n---\n\n');
            }

            navigator.clipboard.writeText(textToCopy).then(() => {
                const btn = this.resultModal.querySelector('.ai-copy-btn');
                btn.textContent = '✅ Copied!';
                setTimeout(() => {
                    btn.textContent = '📋 Copy All Messages';
                }, 2000);
            });
        });

        document.body.appendChild(this.resultModal);
    }

    showErrorModal(error) {
        this.closeModal();

        this.resultModal = document.createElement('div');
        this.resultModal.className = 'ai-result-modal';
        this.resultModal.innerHTML = `
      <div class="ai-result-content">
        <div class="ai-result-header">
          <div class="ai-result-title">❌ Error</div>
          <button class="ai-close-btn">&times;</button>
        </div>
        <div class="ai-result-body">
          <p>Sorry, something went wrong: ${error}</p>
          <p>Please try again later or contact support if the issue persists.</p>
        </div>
      </div>
    `;

        this.resultModal.querySelector('.ai-close-btn').addEventListener('click', () => {
            this.closeModal();
        });

        document.body.appendChild(this.resultModal);
    }

    formatResult(result) {
        // Enhanced markdown-like formatting for better display
        return result
            .replace(/\*\*\*([^*]+)\*\*\*/g, '<h1>$1</h1>')
            .replace(/\*\*([^*]+)\*\*/g, '<h2>$1</h2>')
            .replace(/\*([^*]+)\*/g, '<em>$1</em>')
            .replace(/^•\s(.+)$/gm, '<li>$1</li>')
            .replace(/^(\d+)\.\s(.+)$/gm, '<ol><li>$2</li></ol>')
            .replace(/---/g, '<hr style="border: none; height: 1px; background: rgba(255,255,255,0.1); margin: 16px 0;">')
            .replace(/\n\n/g, '</p><p>')
            .replace(/^\s*<p>/, '<p>')
            .replace(/<\/p>\s*$/, '</p>')
            .replace(/(<li>.*?<\/li>)/gs, (match) => {
                const items = match.match(/<li>(.*?)<\/li>/g);
                return '<ul>' + items.join('') + '</ul>';
            })
            .replace(/(<ol><li>.*?<\/li><\/ol>)/gs, (match) => {
                return match.replace(/<\/li><\/ol><ol><li>/g, '</li><li>');
            });
    }

    addProfileAnalyzer() {
        if (!window.location.href.includes('linkedin.com')) return;

        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                mutation.addedNodes.forEach((node) => {
                    if (node.nodeType === Node.ELEMENT_NODE) {
                        this.addProfileAnalyzeButton(node);
                    }
                });
            });
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });

        // Add to existing profiles
        setTimeout(() => {
            this.addProfileAnalyzeButton(document);
        }, 1000);
    }

    addProfileAnalyzeButton(container) {

        const editIntroSection = container.querySelector('.JSzQlRDyWURggMVaiDCVEoNENRFdQfkRzrxo');
        if (editIntroSection && !editIntroSection.querySelector('.ai-profile-analyzer')) {
            const analyzerContainer = document.createElement('div');
            analyzerContainer.className = 'ai-profile-analyzer';
            analyzerContainer.innerHTML = `
                <button class="ai-analyze-profile-btn">
                     Generate Smart connect
                </button>
            `;
            analyzerContainer.addEventListener('click', () => {
                const profileText = this.extractProfileText();
                this.handleAIAction('icebreaker', profileText, { icebreakerType: 'professional' });
            });
            editIntroSection.appendChild(analyzerContainer);
        }
    }

    extractProfileText() {
        let text = '';
        let foundSelectors = [];

        // Name
        const nameEl = document.querySelector('.text-heading-xlarge');
        if (nameEl) {
            text += nameEl.textContent.trim() + ' ';
            foundSelectors.push('.text-heading-xlarge');
        }

        // About
        const aboutEl = document.querySelector('.pv-about__summary-text');
        if (aboutEl) {
            text += aboutEl.textContent.trim() + ' ';
            foundSelectors.push('.pv-about__summary-text');
        }

        // Experience Section Title
        const expTitleEl = document.querySelector('.pvs-header__title');
        if (expTitleEl) {
            text += expTitleEl.textContent.trim() + ' ';
            foundSelectors.push('.pvs-header__title');
        }

        // Experience Items
        const expItems = document.querySelectorAll('.artdeco-list__item');
        if (expItems.length > 0) {
            foundSelectors.push('.artdeco-list__item');
            expItems.forEach(item => {
                // Job Title
                const jobTitleEl = item.querySelector('.mr1.hoverable-link-text.t-bold, .display-flex.align-items-center.mr1.t-bold');
                if (jobTitleEl) text += jobTitleEl.textContent.trim() + ' ';
                // Company Name
                const companyEl = item.querySelector('.t-14.t-normal:not(.t-black--light)');
                if (companyEl) text += companyEl.textContent.trim() + ' ';
                // Duration
                const durationEl = item.querySelector('.pvs-entity__caption-wrapper');
                if (durationEl) text += durationEl.textContent.trim() + ' ';
                // Location
                const locationEl = item.querySelector('.t-14.t-normal.t-black--light');
                if (locationEl) text += locationEl.textContent.trim() + ' ';
                // Nested experience (sub-components)
                const subLists = item.querySelectorAll('.ahbjmKLzPMWpgBlbAqSqZoeOzXZVlGSYhA ul');
                subLists.forEach(subList => {
                    const subItems = subList.querySelectorAll('li');
                    subItems.forEach(subItem => {
                        // Sub-item title/description
                        const subTitle = subItem.querySelector('.lQJHHpJgRDSWohKuBavzAjoDiJdSWWIBlhzIqeiPU, .display-flex.align-items-center');
                        if (subTitle) text += subTitle.textContent.trim() + ' ';
                    });
                });
            });
        }

        // Skills
        const skillsEl = document.querySelector('.skills-section');
        if (skillsEl) {
            text += skillsEl.textContent.trim() + ' ';
            foundSelectors.push('.skills-section');
        }

        // Education
        const eduEl = document.querySelector('.education__list');
        if (eduEl) {
            text += eduEl.textContent.trim() + ' ';
            foundSelectors.push('.education__list');
        }

        // Fallbacks
        ['.pv-profile-section__section-info', '.pv-top-card', '.artdeco-card'].forEach(selector => {
            const elements = document.querySelectorAll(selector);
            if (elements.length > 0) {
                foundSelectors.push(selector);
                elements.forEach(el => {
                    text += el.textContent.trim() + ' ';
                });
            }
        });

        if (foundSelectors.length === 0) {
            console.warn('No profile selectors found. Please update selectors for LinkedIn DOM.');
        } else {
            console.log('Profile selectors found:', foundSelectors);
        }
        return text.trim().substring(0, 3000); // Increased limit for better analysis
    }

    observePageChanges() {
        // Handle LinkedIn's SPA navigation
        let currentPath = window.location.pathname;
        console.log('currentPath: ', currentPath);

        const observer = new MutationObserver(() => {
            if (window.location.pathname !== currentPath) {
                currentPath = window.location.pathname;
                setTimeout(() => {
                    this.addProfileAnalyzeButton(document);
                }, 1000);
            }
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    closePopup() {
        if (this.popupMenu) {
            this.popupMenu.remove();
            this.popupMenu = null;
        }
    }

    closeModal() {
        if (this.resultModal) {
            this.resultModal.remove();
            this.resultModal = null;
        }
    }
}

// Initialize the LinkedIn AI Assistant
if (typeof window !== 'undefined') {
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            window.linkedinAI = new LinkedInAIAssistant();
        });
    } else {
        window.linkedinAI = new LinkedInAIAssistant();
    }
}

// Export for use in browser extensions
if (typeof module !== 'undefined' && module.exports) {
    module.exports = LinkedInAIAssistant;
}