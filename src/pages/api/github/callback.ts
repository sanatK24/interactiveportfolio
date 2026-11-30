declare const process: any;

export default async function handler(req: any, res: any) {
  try {
    const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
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
    // Log the GitHub user info for debugging; backend wiring is required to persist tokens.
    console.log('GitHub user info (callback):', userInfo);

    // Supabase backend removed. TODO: Replace with your chosen backend.
    // Placeholder behavior: redirect to login with an informative message.
    console.warn('Supabase removed: GitHub callback needs backend wiring.');
    res.writeHead(302, { Location: '/login' });
    res.end();
  } catch (error) {
    console.error('GitHub callback error:', error);
    res.writeHead(302, {
      Location: '/login',
    });
    res.end();
  }
}
