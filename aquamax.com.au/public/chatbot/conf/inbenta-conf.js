/*
|--------------------------------------------------
|                 Main Configuration
|---------------------------------------------------
|
| Main configuration of the Inbenta application.
|
*/

// Inbenta routes - Relative paths where the CSS and JS are hosted
var inbChatbotPaths = {
  css: '/chatbot/assets/css/inbenta-core.css',
  js: '/chatbot/assets/js/inbenta-core.js'
}

// Inbenta application configuration
var inbChatbotApp = {
  sdkIntegration: {
    version: '1.30.0',
    integrity: 'sha384-+crAfSfdTbIdyp/UjqMbkkeKsE7i2uwWMN5oDR7te4IiP7cC1jjrGDMNwZDFebtG'
  },
  sdkAuth: { // rheem_rhonda
    inbentaKey: 'BYidr2YddeGpv0wx9Zmh1lqpKgzF1MWjAFUf/th5SjQ=',
    domainKey: 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJwcm9qZWN0IjoicmhlZW1fcmhvbmRhX2NoYXRib3RfZW4iLCJkb21haW5fa2V5X2lkIjoiQllqWTBnSU5hY2dNS1VHVDUzZUJwZzo6In0.aXCxlIIJVLGUoVFuEPv7IzLWB0lg5SCKmiKZqCTWqXR5lNRgG5KlxBtiG-HFczZgaHqceK7w7WvIs-C9O4vsoA'
  },
  sdkConfig: {
    lang: 'en',
    // Chatbot application specific ID
    chatbotId: 'rheem_rhonda_chatbot_en',
    // Environments => "production" / "preproduction" / "production"
    environment: "production",
    // Display loading animation
    showLoader: true,
    // Display character counter
    inputCharacterCounter: true,
    // Default limit for character counter
    inputCharacterCounterMax: 256,
    // Set limit for error retries to 3 (Default is 6)
    forms: {
      errorRetries: 3,
      allowUserToAbandonForm: true
    },
    // Add close button by default
    closeButton: {
      visible: true
    },
    labels:{
	    en:{
		    'interface-title' : 'Rheem Support',
	    }
    },
    html: {
      'conversation-window-header-buttons':
          '<div class="header__actions">' +
              '<div id="inbentaSwithAvatarButton"></div>' + // This div will show the avatar switch button
              '<hide-conversation-window-button id="inbentaMinimizeButton" />' + // This ID needs to be added to the minimize chatbot button
              '<reset-session-button />' + // Reset session button
          '</div>'
    },
    launcher: {
      title: 'Have you got hot water? Rhonda\'s here to help.'
    },
    tracking: {
      userInfo: {
        initialURL: window.location.href
      }
    },
	avatar: {
      name: 'Rhonda - The Chatbot'
    },
    avatarConf: {
      defaultVisible: false, // show/hide avatar on chatbot start
      buttonId: 'inbentaSwithAvatarButton' // html ID of the show/hide-avatar header button (must coincide with the one set on sdkConfig -> html)
    }
  },
  // Inbenta Hyperchat Adapter configuration <https://developers.inbenta.io/>
  hyperchat: {
    appId: 'Hyfis8ybz', // rheem
    region: 'us',
    room: function() {
      return '1';
    }, // Default room
    source: 3,
    importBotHistory: true,
    transcript: {
      download: true
    },
    fileUploadsActive: false,
    escalationContentTitle: 'ChatWithLiveAgentContactForm',
    noAgentsAvailable: {
      action: 'intentMatch',
      value: 'NoAgentsAvailable'
    },
    rejectedEscalation: {
      action: 'intentMatch',
      value: 'RejectedEscalation'
    }
  },
  // Inbenta application custom configuration
  appConfig: {
    workingTimeConf: {
      agents_working_slots: {
        Sunday: [], // closed
        Monday: ['09:00-17:00'],
        Tuesday: ['09:00-17:00'],
        Wednesday: ['09:00-17:00'],
        Thursday: ['09:00-17:00'],
        Friday: ['09:00-17:00'],
        Saturday: [] // closed
      },
      timezone: 'Australia/Sydney',
      contact_escalation: 'Sorry, we are closed now. Our working hours are:<br />'
    }
  }
}

/*
|--------------------------------------------------
|                   Starting SDK
|---------------------------------------------------
|
| >> WARNING!
|
| Load & trigger JS & CSS core. Please, be carefull if
| you want to modify this section.
|
*/

// Attach configuration to the window
window.inbChatbotAppSdk = inbChatbotApp;

// Create CSS core file
var inbScriptCSS = document.createElement('link');
inbScriptCSS.rel = 'stylesheet';
inbScriptCSS.type = 'text/css';
inbScriptCSS.href = inbChatbotPaths.css;
document.head.appendChild(inbScriptCSS);

// Create JS core file
var inbScriptJS = document.createElement('script');
inbScriptJS.src = inbChatbotPaths.js;
document.head.appendChild(inbScriptJS);
