const http = require('http');
const https = require('https');
const url = require('url');
const fs = require('fs');
const path = require('path');

const PORT = 8080;
const N8N_BASE = 'https://flows.stage.trimble-ai.com/agentic/workflows/v1/webhook-test/51977188-fc75-4e43-a7fc-174d14de7dc6';

// MIME types for serving static files
const mimeTypes = {
    '.html': 'text/html',
    '.js': 'text/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpg',
    '.gif': 'image/gif',
    '.ico': 'image/x-icon',
    '.svg': 'image/svg+xml'
};

function serveFile(res, filePath) {
    const extname = path.extname(filePath).toLowerCase();
    const contentType = mimeTypes[extname] || 'application/octet-stream';
    
    fs.readFile(filePath, (error, content) => {
        if (error) {
            if (error.code == 'ENOENT') {
                res.writeHead(404);
                res.end('File not found');
            } else {
                res.writeHead(500);
                res.end('Server error: ' + error.code);
            }
        } else {
            res.writeHead(200, { 
                'Content-Type': contentType,
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
                'Access-Control-Allow-Headers': 'Content-Type'
            });
            res.end(content, 'utf-8');
        }
    });
}

function proxyToN8N(req, res, endpoint, postData) {
    const options = {
        hostname: 'flows.stage.trimble-ai.com',
        port: 443,
        path: `/agentic/workflows/v1/webhook-test/51977188-fc75-4e43-a7fc-174d14de7dc6/${endpoint}`,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Content-Length': Buffer.byteLength(postData)
        }
    };

    const proxyReq = https.request(options, (proxyRes) => {
        let data = '';
        
        proxyRes.on('data', (chunk) => {
            data += chunk;
        });
        
        proxyRes.on('end', () => {
            res.writeHead(proxyRes.statusCode, {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
                'Access-Control-Allow-Headers': 'Content-Type'
            });
            res.end(data);
        });
    });

    proxyReq.on('error', (error) => {
        console.error('Proxy request error:', error);
        res.writeHead(500, {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*'
        });
        res.end(JSON.stringify({ error: 'Proxy error: ' + error.message }));
    });

    proxyReq.write(postData);
    proxyReq.end();
}

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;

    // Handle CORS preflight
    if (req.method === 'OPTIONS') {
        res.writeHead(200, {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type'
        });
        res.end();
        return;
    }

    // Handle API proxy requests
    if (pathname.startsWith('/api/')) {
        const endpoint = pathname.replace('/api/', '');
        
        if (req.method === 'POST') {
            let postData = '';
            req.on('data', chunk => {
                postData += chunk.toString();
            });
            req.on('end', () => {
                console.log(`Proxying to n8n: ${endpoint}`);
                console.log('Request data:', postData);
                proxyToN8N(req, res, endpoint, postData);
            });
        } else {
            res.writeHead(405, {
                'Access-Control-Allow-Origin': '*'
            });
            res.end('Method not allowed');
        }
        return;
    }

    // Serve static files
    let filePath = '.' + pathname;
    if (filePath === './') {
        filePath = './index.html';
    }

    // Handle favicon.ico
    if (pathname === '/favicon.ico') {
        res.writeHead(204);
        res.end();
        return;
    }

    serveFile(res, filePath);
});

server.listen(PORT, () => {
    console.log(`🚀 n8n Chat Demo Proxy Server running at http://localhost:${PORT}`);
    console.log(`📡 Proxying API calls to n8n webhook`);
    console.log(`🌐 Open http://localhost:${PORT} in your browser`);
    console.log(`🛑 Press Ctrl+C to stop`);
});


