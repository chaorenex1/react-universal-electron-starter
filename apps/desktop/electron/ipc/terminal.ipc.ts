/** 终端/CLI IPC */
import { ipcMain } from 'electron';

import { terminalService } from '../services/terminal.service';
import { IPC_CHANNELS } from '../shared/channels';
import { terminalSpawnSchema } from '../shared/schemas';

export function registerTerminalIpc(): void {
  ipcMain.handle(IPC_CHANNELS.TERMINAL_SPAWN, async (_e, raw: unknown) => {
    const { cmd, args } = terminalSpawnSchema.parse(raw);
    return terminalService.runOnce(cmd, args);
  });
}
