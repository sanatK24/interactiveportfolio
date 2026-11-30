// Supabase removed — TODO: wire this callback to your chosen backend.

module.exports = async function handler(req, res) {
  try {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const code = url.searchParams.get('code');

    if (!code) {
      throw new Error('No code provided');
    }

    // Exchange code for access token
    const response = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        client_id: process.env.VITE_GITHUB_CLIENT_ID,
        client_secret: process.env.VITE_GITHUB_CLIENT_SECRET,
        code: code,
      }),
    });

    const data = await response.json();
    if (!data.access_token) {
      throw new Error('Failed to get access token');
    }

    // Get user info
    const userInfoResponse = await fetch('https://api.github.com/user', {
      headers: {
        'Authorization': `token ${data.access_token}`,
      },
    });

    const userInfo = await userInfoResponse.json();

    // Supabase backend removed. TODO: Persist GitHub token to your backend.
    console.warn('Supabase removed: GitHub callback requires backend wiring.');
    res.writeHead(302, { Location: '/login' });
    res.end();
  } catch (error) {
    console.error('GitHub callback error:', error);
    res.writeHead(302, {
      Location: '/login',
    });
    res.end();
  }
};
