// auth-guard.js — Universal Platform Security & Crash Gateway
(function() {
    var AUTH_KEY = 'pathologia_access_granted';
    var TS_KEY = 'pathologia_access_ts';
    var PASS = '888888';
    var ACCESS_TTL_MS = 45 * 24 * 60 * 60 * 1000;
    
    var path = window.location.pathname.toLowerCase();
    // Do not guard crash.html or access.html
    if (path.indexOf('crash.html') !== -1 || path.indexOf('access.html') !== -1) {
        return;
    }

    try {
        var token = localStorage.getItem(AUTH_KEY);
        var ts = parseInt(localStorage.getItem(TS_KEY) || '0', 10);
        var isExpired = !ts || (Date.now() - ts > ACCESS_TTL_MS);
        if (token !== PASS || isExpired) {
            var expiredSuffix = '';
            if (isExpired && token === PASS) {
                localStorage.removeItem(AUTH_KEY);
                localStorage.removeItem(TS_KEY);
                expiredSuffix = '?expired=1';
            }
            // Prevent flash of protected content
            if (document.documentElement) {
                document.documentElement.style.display = 'none';
            }
            var prefix = '';
            if (path.indexOf('larnaka') !== -1) {
                prefix = '../';
            }
            window.location.replace(prefix + 'crash.html' + expiredSuffix);
        }
    } catch (e) {
        window.location.replace('crash.html');
    }
})();
