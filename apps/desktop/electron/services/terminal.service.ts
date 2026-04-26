/** 子进程/CLI 调用 service */
import { spawn } from 'node:child_process';
import { EventEmitter } from 'node:events';

import { BrowserWindow } from 'electron';

import { IPC_CHANNELS } from '../shared/channels';

class TerminalService extends EventEmitter {
  /** 启动一次性命令并返回最终 stdout */
  async runOnce(cmd: string, args: string[] = []): Promise<string> {
    return new Promise((resolve, reject) => {
      let out = '';
      const child = spawn(cmd, args, { shell: true });
      child.stdout?.on('data', (chunk: Buffer) => {
        const text = chunk.toString();
        out += text;
        this.broadcast(text);
      });
      child.stderr?.on('data', (chunk: Buffer) => {
        const text = chunk.toString();
        out += text;
        this.broadcast(text);
      });
      child.on('error', reject);
      child.on('close', (code) => {
        if (code === 0) resolve(out);
        else reject(new Error(`exit ${code}`));
      });
    });
  }

  private broadcast(data: string): void {
    for (const win of BrowserWindow.getAllWindows()) {
      win.webContents.send(IPC_CHANNELS.TERMINAL_DATA, data);
    }
  }
}

export const terminalService = new TerminalService();
