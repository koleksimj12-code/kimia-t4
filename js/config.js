// OPTIONAL settings. The app works fully without them (progress then stays on each device).
// Step-by-step guide: docs/CLOUD-SETUP.md  (free Firebase login + sync, free GoatCounter visit counts)
window.KIMIA_CONFIG = {
  // Paste your Firebase web-app config here to switch on login + sync. Leave apiKey empty to keep it off.
  firebase: {
    apiKey: '',
    authDomain: '',
    projectId: '',
    appId: ''
  },
  // Your GoatCounter site code (e.g. 'kimiat4' for kimiat4.goatcounter.com). Leave empty to keep visit counts off.
  goatcounter: '',
  // Where students can report a wrong question / bug (GitHub "Issues" page of your repo).
  reportUrl: 'https://github.com/koleksimj12-code/kimia-t4/issues'
};
