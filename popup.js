// LinkedIn AI Assistant - Popup Interface
class PopupManager {
  constructor() {
    this.loadingOverlay = document.getElementById('loading-overlay');
    this.init();
  }

  async init() {
    this.bindEvents();
    await this.loadStats();
    this.checkLinkedInTab();
    this.initializeFeatureCards();
  }

  bindEvents() {
    // Action buttons
    document.getElementById('open-linkedin').addEventListener('click', this.openLinkedIn);
    document.getElementById('settings').addEventListener('click', this.openSettings);
    
    // Footer links
    document.getElementById('help').addEventListener('click', this.openHelp);
    document.getElementById('feedback').addEventListener('click', this.openFeedback);
    document.getElementById('about').addEventListener('click', this.openAbout);

    // Feature cards
    document.querySelectorAll('.feature-card').forEach(card => {
      card.addEventListener('click', (e) => {
        const feature = e.currentTarget.dataset.feature;
        this.showFeatureInfo(feature);
      });
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'L') {
        this.openLinkedIn();
      }
    });
  }

  async loadStats() {
    try {
      const result = await new Promise(resolve => {
        chrome.storage.local.get(['usageStats', 'installDate'], resolve);
      });

      const stats = result.usageStats || {};
      const installDate = result.installDate || Date.now();
      
      // Calculate total uses
      const totalUses = Object.values(stats).reduce((sum, count) => sum + count, 0);
      
      // Calculate this week's uses (simplified)
      const thisWeek = Math.floor(totalUses * 0.3); // Rough estimate
      
      // Calculate time saved (estimate 2-5 minutes per use)
      const timeSavedMinutes = totalUses * 3.5;
      const timeSavedHours = Math.floor(timeSavedMinutes / 60);
      
      // Update UI
      document.getElementById('total-uses').textContent = totalUses.toLocaleString();
      document.getElementById('this-week').textContent = thisWeek.toLocaleString();
      document.getElementById('saved-time').textContent = `${timeSavedHours}h`;
      
      // Update feature usage indicators
      this.updateFeatureUsage(stats);
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  }

  updateFeatureUsage(stats) {
    Object.entries(stats).forEach(([feature, count]) => {
      const card = document.querySelector(`.feature-card[data-feature="${feature}"]`);
      if (card && count > 0) {
        card.style.borderColor = 'rgba(0, 115, 177, 0.3)';
        card.querySelector('.feature-desc').textContent += ` (${count} uses)`;
      }
    });
  }

  async checkLinkedInTab() {
    try {
      const tabs = await new Promise(resolve => {
        chrome.tabs.query({ url: '*://linkedin.com/*' }, resolve);
      });
      
      const linkedinTabs = tabs.concat(
        await new Promise(resolve => {
          chrome.tabs.query({ url: '*://*.linkedin.com/*' }, resolve);
        })
      );

      const statusText = document.getElementById('status-text');
      const openLinkedInBtn = document.getElementById('open-linkedin');
      
      if (linkedinTabs.length > 0) {
        statusText.textContent = 'LinkedIn Active';
        openLinkedInBtn.textContent = 'Switch to LinkedIn';
      } else {
        statusText.textContent = 'AI Ready';
        openLinkedInBtn.textContent = 'Open LinkedIn';
      }
    } catch (error) {
      console.error('Error checking LinkedIn tabs:', error);
    }
  }

  initializeFeatureCards() {
    const features = {
      postEnhancer: {
        description: 'Transform your LinkedIn posts with AI-powered suggestions for better engagement, optimal formatting, and trending hashtags.',
        tips: ['Use different tones for various audiences', 'Include call-to-action suggestions', 'Get optimal posting time recommendations']
      },
      icebreaker: {
        description: 'Generate personalized conversation starters based on profiles, posts, and shared connections for effective networking.',
        tips: ['Mention mutual connections when available', 'Reference recent posts or achievements', 'Suggest collaboration opportunities']
      },
      jobInsights: {
        description: 'Deep analysis of job postings revealing hidden requirements, salary insights, and application strategies.',
        tips: ['Identify must-have vs nice-to-have skills', 'Get ATS-friendly keywords', 'Understand company culture clues']
      },
      profileAnalyzer: {
        description: 'Professional profile audit with recruiter-level insights and optimization recommendations.',
        tips: ['Compare with top 1% profiles', 'Identify missing keywords', 'Get industry-specific suggestions']
      },
      commentAssist: {
        description: 'Craft thoughtful, engaging comments that add value and increase your professional visibility.',
        tips: ['Ask insightful follow-up questions', 'Share relevant experiences', 'Avoid generic responses']
      },
      opportunityFinder: {
        description: 'Scan content for hidden business opportunities, partnerships, and networking possibilities.',
        tips: ['Identify implicit pain points', 'Spot collaboration signals', 'Find partnership opportunities']
      }
    };

    // Add hover effects with detailed info
    document.querySelectorAll('.feature-card').forEach(card => {
      const feature = card.dataset.feature;
      const info = features[feature];
      
      if (info) {
        card.setAttribute('title', info.description);
      }
    });
  }

  showFeatureInfo(feature) {
    const featureNames = {
      postEnhancer: 'Post Enhancement',
      icebreaker: 'Networking Icebreakers', 
      jobInsights: 'Job Analysis',
      profileAnalyzer: 'Profile Optimization',
      commentAssist: 'Smart Comments',
      opportunityFinder: 'Opportunity Detection'
    };

    const descriptions = {
      postEnhancer: 'Select any text in your LinkedIn post and choose "Enhance Post" to get AI-powered improvements including better hooks, formatting, hashtags, and engagement tips.',
      icebreaker: 'Highlight someone\'s profile information or recent post, then select "Icebreaker" to generate personalized conversation starters and networking messages.',
      jobInsights: 'Select job posting text and choose "Job Insights" to get detailed analysis of requirements, salary estimates, and application strategies.',
      profileAnalyzer: 'Use the "AI Profile Analysis" button on any LinkedIn profile (including your own) to get comprehensive optimization recommendations.',
      commentAssist: 'Highlight any LinkedIn post and select "Smart Comment" to generate thoughtful, engaging responses that add real value.',
      opportunityFinder: 'Select text from posts or conversations and choose "Find Opportunities" to identify hidden business possibilities and networking angles.'
    };

    // Create and show info modal
    this.showInfoModal(featureNames[feature], descriptions[feature]);
  }

  showInfoModal(title, description) {
    const modal = document.createElement('div');
    modal.className = 'info-modal';
    modal.innerHTML = `
      <div class="info-modal-content">
        <div class="info-modal-header">
          <h3>${title}</h3>
          <button class="info-close-btn">×</button>
        </div>
        <div class="info-modal-body">
          <p>${description}</p>
          <div class="info-modal-actions">
            <button class="info-action-btn primary">Try Now</button>
            <button class="info-action-btn secondary">Learn More</button>
          </div>
        </div>
      </div>
    `;

    // Add styles
    const style = document.createElement('style');
    style.textContent = `
      .info-modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.2s ease;
      }
      
      .info-modal-content {
        background: linear-gradient(145deg, #1a1a1a, #2d2d2d);
        border-radius: 16px;
        padding: 24px;
        max-width: 320px;
        border: 1px solid rgba(255, 255, 255, 0.1);
        animation: slideUp 0.3s ease;
      }
      
      .info-modal-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 16px;
      }
      
      .info-modal-header h3 {
        color: #fff;
        font-size: 18px;
        margin: 0;
      }
      
      .info-close-btn {
        background: none;
        border: none;
        color: #aaa;
        font-size: 20px;
        cursor: pointer;
        padding: 0;
        width: 24px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      
      .info-modal-body p {
        color: #e0e0e0;
        font-size: 14px;
        line-height: 1.5;
        margin-bottom: 20px;
      }
      
      .info-modal-actions {
        display: flex;
        gap: 12px;
      }
      
      .info-action-btn {
        flex: 1;
        padding: 8px 16px;
        border: none;
        border-radius: 8px;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.2s ease;
      }
      
      .info-action-btn.primary {
        background: linear-gradient(135deg, #0073b1, #005885);
        color: white;
      }
      
      .info-action-btn.secondary {
        background: rgba(255, 255, 255, 0.1);
        color: #fff;
      }
      
      .info-action-btn:hover {
        transform: translateY(-1px);
      }
      
      @keyframes slideUp {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
      }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(modal);

    // Event listeners
    modal.querySelector('.info-close-btn').onclick = () => {
      modal.remove();
      style.remove();
    };
    
    modal.onclick = (e) => {
      if (e.target === modal) {
        modal.remove();
        style.remove();
      }
    };

    modal.querySelector('.info-action-btn.primary').onclick = () => {
      this.openLinkedIn();
      modal.remove();
      style.remove();
    };

    modal.querySelector('.info-action-btn.secondary').onclick = () => {
      this.openHelp();
      modal.remove();
      style.remove();
    };
  }

  async openLinkedIn() {
    try {
      // Check if LinkedIn is already open
      const tabs = await new Promise(resolve => {
        chrome.tabs.query({ url: '*://*.linkedin.com/*' }, resolve);
      });

      if (tabs.length > 0) {
        // Switch to existing LinkedIn tab
        await new Promise(resolve => {
          chrome.tabs.update(tabs[0].id, { active: true }, resolve);
        });
        
        await new Promise(resolve => {
          chrome.windows.update(tabs[0].windowId, { focused: true }, resolve);
        });
      } else {
        // Open new LinkedIn tab
        await new Promise(resolve => {
          chrome.tabs.create({ url: 'https://linkedin.com' }, resolve);
        });
      }
      
      // Close popup
      window.close();
    } catch (error) {
      console.error('Error opening LinkedIn:', error);
    }
  }

  openSettings() {
    // Create settings modal
    const modal = document.createElement('div');
    modal.className = 'settings-modal';
    modal.innerHTML = `
      <div class="settings-content">
        <div class="settings-header">
          <h3>⚙️ Settings</h3>
          <button class="settings-close">×</button>
        </div>
        <div class="settings-body">
          <div class="setting-item">
            <label>
              <input type="checkbox" id="auto-suggest" checked> 
              Auto-suggest actions based on content
            </label>
          </div>
          <div class="setting-item">
            <label>
              <input type="checkbox" id="track-usage" checked> 
              Track usage statistics (anonymous)
            </label>
          </div>
          <div class="setting-item">
            <label>
              Quick Actions Shortcut:
              <select id="shortcut-key">
                <option value="ctrl+shift+a">Ctrl+Shift+A</option>
                <option value="ctrl+alt+l">Ctrl+Alt+L</option>
                <option value="alt+shift+a">Alt+Shift+A</option>
              </select>
            </label>
          </div>
          <div class="setting-item">
            <button class="reset-btn">Reset All Data</button>
            <button class="export-btn">Export Usage Data</button>
          </div>
        </div>
      </div>
    `;

    this.showModal(modal, 'settings');
  }

  openHelp() {
    chrome.tabs.create({ 
      url: 'https://github.com/your-repo/linkedin-ai-assistant#readme' 
    });
  }

  openFeedback() {
    chrome.tabs.create({ 
      url: 'mailto:feedback@your-extension.com?subject=LinkedIn AI Assistant Feedback' 
    });
  }

  openAbout() {
    const modal = document.createElement('div');
    modal.innerHTML = `
      <div class="about-content">
        <h2>🤖 LinkedIn AI Assistant Pro</h2>
        <p>Version 2.0.0</p>
        <p>Your intelligent LinkedIn companion powered by advanced AI.</p>
        <div class="about-features">
          <h4>Features:</h4>
          <ul>
            <li>✨ Post Enhancement & Optimization</li>
            <li>🤝 Intelligent Networking Assistance</li>
            <li>📊 Deep Job Market Insights</li>
            <li>👤 Professional Profile Analysis</li>
            <li>💬 Smart Comment Generation</li>
            <li>💎 Hidden Opportunity Detection</li>
          </ul>
        </div>
        <div class="about-footer">
          <p>Created with ❤️ for professional growth</p>
          <div class="about-links">
            <a href="#" class="about-link">Privacy Policy</a>
            <a href="#" class="about-link">Terms of Service</a>
            <a href="#" class="about-link">GitHub</a>
          </div>
        </div>
      </div>
    `;
    
    this.showModal(modal, 'about');
  }

  showModal(modal, type) {
    const overlay = document.createElement('div');
    overlay.className = `${type}-overlay`;
    overlay.appendChild(modal);
    
    // Add modal styles
    const style = document.createElement('style');
    style.textContent = this.getModalStyles(type);
    document.head.appendChild(style);
    
    document.body.appendChild(overlay);
    
    // Close handlers
    const closeBtn = modal.querySelector(`.${type}-close, .info-close-btn`);
    if (closeBtn) {
      closeBtn.onclick = () => {
        overlay.remove();
        style.remove();
      };
    }
    
    overlay.onclick = (e) => {
      if (e.target === overlay) {
        overlay.remove();
        style.remove();
      }
    };
  }

  getModalStyles(type) {
    return `
      .${type}-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.2s ease;
      }
      
      .${type}-content, .about-content {
        background: linear-gradient(145deg, #1a1a1a, #2d2d2d);
        border-radius: 16px;
        padding: 24px;
        max-width: 400px;
        max-height: 80vh;
        overflow-y: auto;
        border: 1px solid rgba(255, 255, 255, 0.1);
        color: #fff;
        animation: slideUp 0.3s ease;
      }
      
      .${type}-header, .about-content h2 {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 20px;
        padding-bottom: 12px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      }
      
      .setting-item {
        margin-bottom: 16px;
        padding: 12px;
        background: rgba(255, 255, 255, 0.05);
        border-radius: 8px;
      }
      
      .setting-item label {
        color: #e0e0e0;
        font-size: 14px;
        display: flex;
        align-items: center;
        gap: 8px;
      }
      
      .setting-item input, .setting-item select {
        background: rgba(255, 255, 255, 0.1);
        border: 1px solid rgba(255, 255, 255, 0.2);
        color: #fff;
        border-radius: 4px;
        padding: 4px 8px;
      }
      
      .reset-btn, .export-btn {
        background: rgba(255, 255, 255, 0.1);
        border: 1px solid rgba(255, 255, 255, 0.2);
        color: #fff;
        padding: 6px 12px;
        border-radius: 6px;
        font-size: 12px;
        cursor: pointer;
        margin-right: 8px;
        transition: all 0.2s ease;
      }
      
      .reset-btn:hover, .export-btn:hover {
        background: rgba(255, 255, 255, 0.2);
      }
    `;
  }

  showLoading(message = 'Loading...') {
    this.loadingOverlay.style.display = 'flex';
    this.loadingOverlay.querySelector('.loading-content div').textContent = message;
  }

  hideLoading() {
    this.loadingOverlay.style.display = 'none';
  }
}

// Initialize popup manager when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  new PopupManager();
});