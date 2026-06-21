/**
 * Native Google Analytics 4 (GA4) / Google Tag Manager (GTM) event tracker.
 * Dispatches standard dataLayer pushes and alerts the application visualizer.
 */

// Callback to update the on-screen visualizer for testing/demonstration
let onEventLoggedCallback = null;

export const registerAnalyticsCallback = (callback) => {
  onEventLoggedCallback = callback;
};

const logEvent = (eventName, params = {}) => {
  // Ensure the GTM/GA4 dataLayer exists
  window.dataLayer = window.dataLayer || [];
  
  const eventPayload = {
    event: eventName,
    ...params,
    timestamp: new Date().toISOString()
  };

  // Push to GTM dataLayer
  window.dataLayer.push(eventPayload);
  
  // Console logging for debugging
  console.log(`[GA4/GTM Event]: ${eventName}`, eventPayload);

  // Notify UI visualizer
  if (onEventLoggedCallback) {
    onEventLoggedCallback({ eventName, params });
  }
};

/**
 * Tracks page view / navigation transitions.
 * @param {string} pagePath - The URL path of the section/page.
 * @param {string} pageTitle - The section title.
 */
export const trackPageView = (pagePath, pageTitle) => {
  logEvent('page_view_custom', {
    page_path: pagePath,
    page_title: pageTitle
  });
};

/**
 * Tracks scroll depth thresholds.
 * @param {number} depth - The percentage scroll depth reached (e.g. 50, 90).
 */
export const trackScrollDepth = (depth) => {
  logEvent('scroll_depth', {
    percent_scrolled: depth
  });
};

/**
 * Tracks user engagement with the 3D Spline scene.
 * @param {string} interactionType - 'hover' or 'click'.
 */
export const trackSplineInteraction = (interactionType) => {
  logEvent('spline_interaction', {
    interaction_type: interactionType
  });
};

/**
 * Tracks project interactions inside the Works list.
 * @param {string} projectName - The clicked project title.
 * @param {string} discipline - Project discipline.
 */
export const trackProjectClick = (projectName, discipline) => {
  logEvent('project_click', {
    project_name: projectName,
    project_discipline: discipline
  });
};

/**
 * Tracks outbound links (email, social networks).
 * @param {string} linkUrl - The clicked URL.
 * @param {string} linkType - E.g. 'Email', 'LinkedIn', 'X', 'Read.cv'.
 */
export const trackOutboundLink = (linkUrl, linkType) => {
  logEvent('outbound_link_click', {
    destination_url: linkUrl,
    link_type: linkType
  });
};
