import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { spawn } from 'child_process';
import dotenv from 'dotenv';

dotenv.config();

async function startServer() {
  const app = express();
  app.use(express.json());

  const PORT = Number(process.env.PORT) || 3000;

  // Python execution bridge endpoint
  app.post('/api/python-engine', async (req, res) => {
    try {
      const inputPayload = req.body;
      const pythonScriptPath = path.resolve(__dirname, 'python_backend/engine.py');
      
      const pyProcess = spawn('python3', [pythonScriptPath]);
      let outputData = '';
      let errorData = '';

      pyProcess.stdout.on('data', (data) => {
        outputData += data.toString();
      });

      pyProcess.stderr.on('data', (data) => {
        errorData += data.toString();
      });

      pyProcess.on('close', (code) => {
        if (code !== 0) {
          return res.status(500).json({ error: errorData || 'Python execution failed' });
        }
        try {
          const parsed = JSON.parse(outputData.trim());
          return res.json(parsed);
        } catch {
          return res.json({ rawOutput: outputData.trim() });
        }
      });

      pyProcess.stdin.write(JSON.stringify(inputPayload));
      pyProcess.stdin.end();
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : String(err);
      res.status(500).json({ error: errorMessage });
    }
  });

  // Vite middleware for development
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });

  app.use(vite.middlewares);

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SoundWave Full-Stack Server running on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
